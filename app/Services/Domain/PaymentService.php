<?php

namespace App\Services\Domain;

use App\Models\Order;
use App\Models\Payment;
use App\Models\PaymentLog;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class PaymentService
{
    public function createPayment(
        Order $order,
        string $provider,
        float $amount,
        ?string $method = null
    ): Payment {
        return Payment::create([
            'order_id' => $order->id,
            'provider' => $provider,
            'method' => $method,
            'amount' => $amount,
            'status' => 'pending',
        ]);
    }

    /**
     * Handle payment gateway callback (idempotent)
     *
     * @param Payment $payment
     * @param string $event
     * @param array $payload
     */
    public function handleCallback(
        Payment $payment,
        string $event,
        array $payload
    ): Payment {
        return DB::transaction(function () use ($payment, $event, $payload) {

            PaymentLog::create([
                'payment_id' => $payment->id,
                'event' => $event,
                'payload' => $payload,
            ]);

            if ($payment->status === 'success') {
                return $payment;
            }
            $newStatus = $this->resolveStatus($payload);

            $payment->update([
                'status' => $newStatus,
                'reference_id' => $payload['reference_id'] ?? $payment->reference_id,
                'paid_at' => $newStatus === 'success' ? now() : null,
            ]);

            /** 3️⃣ If success → mark order as paid */
            if ($newStatus === 'success') {
                app(OrderService::class)->markAsPaid($payment->order);
            }

            return $payment;
        });
    }

    /**
     * Translate gateway payload to internal status
     */
    private function resolveStatus(array $payload): string
    {
        $status = strtolower($payload['status'] ?? '');

        return match ($status) {
            'success', 'settlement', 'paid' => 'success',
            'pending' => 'pending',
            'expire', 'expired', 'cancel', 'failed' => 'failed',
            default => throw new RuntimeException('Unknown payment status'),
        };
    }
}
