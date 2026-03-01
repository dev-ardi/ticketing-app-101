<?php

namespace App\Services\Domain;

use App\Models\Buyer;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\TicketType;
use App\Models\Ticket;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Carbon\Carbon;
use RuntimeException;

class OrderService
{
    /**
     * Create new order and reserve quota
     *
     * @param array{
     *   buyer: array{name:string,email:string,phone?:string},
     *   event_id: string,
     *   items: array<array{ticket_type_id:string,quantity:int}>
     * } $payload
     */
    public function create(array $payload): Order
    {
        return DB::transaction(function () use ($payload) {

            /** 1️⃣ Buyer */
            $buyer = Buyer::firstOrCreate(
                ['email' => $payload['buyer']['email']],
                [
                    'name'  => $payload['buyer']['name'],
                    'phone' => $payload['buyer']['phone'] ?? null,
                ]
            );

            /** 2️⃣ Create order shell */
            $order = Order::create([
                'buyer_id' => $buyer->id,
                'event_id' => $payload['event_id'],
                'order_number' => $this->generateOrderNumber(),
                'status' => 'pending',
                'expired_at' => now()->addMinutes(15),
                'subtotal' => 0,
                'discount_amount' => 0,
                'total_amount' => 0,
            ]);

            $subtotal = 0;

            /** 3️⃣ Process items with LOCK */
            foreach ($payload['items'] as $item) {
                /** @var TicketType $ticketType */
                $ticketType = TicketType::where('id', $item['ticket_type_id'])
                    ->lockForUpdate()
                    ->firstOrFail();

                // validate active & sale window
                if (! $ticketType->is_active) {
                    throw new RuntimeException('Ticket tidak aktif.');
                }

                if (
                    $ticketType->sale_start_at && now()->lt($ticketType->sale_start_at) ||
                    $ticketType->sale_end_at && now()->gt($ticketType->sale_end_at)
                ) {
                    throw new RuntimeException('Penjualan tiket sudah ditutup.');
                }

                if ($item['quantity'] > $ticketType->max_per_order) {
                    throw new RuntimeException('Melebihi batas pembelian tiket.');
                }

                $available = $ticketType->quota - $ticketType->sold;

                if ($available < $item['quantity']) {
                    throw new RuntimeException('Kuota tiket tidak mencukupi.');
                }

                // reserve quota
                $ticketType->increment('sold', $item['quantity']);

                $lineSubtotal = $ticketType->price * $item['quantity'];

                OrderItem::create([
                    'order_id' => $order->id,
                    'ticket_type_id' => $ticketType->id,
                    'ticket_name' => $ticketType->name,
                    'price' => $ticketType->price,
                    'quantity' => $item['quantity'],
                    'subtotal' => $lineSubtotal,
                ]);

                $subtotal += $lineSubtotal;
            }

            /** 4️⃣ Update totals */
            $order->update([
                'subtotal' => $subtotal,
                'total_amount' => $subtotal,
            ]);

            return $order;
        });
    }

    /**
     * Mark order as paid & generate tickets
     */
    public function markAsPaid(Order $order): Order
    {
        if ($order->status !== 'pending') {
            return $order;
        }

        return DB::transaction(function () use ($order) {

            $order->update([
                'status' => 'paid',
                'paid_at' => now(),
            ]);

            /** Generate tickets */
            foreach ($order->items as $item) {
                for ($i = 0; $i < $item->quantity; $i++) {
                    Ticket::create([
                        'order_item_id' => $item->id,
                        'event_id' => $order->event_id,
                        'ticket_code' => $this->generateTicketCode(),
                        'qr_hash' => Str::uuid(),
                        'status' => 'unused',
                    ]);
                }
            }

            return $order;
        });
    }

    /**
     * Expire unpaid order and release quota
     */
    public function expire(Order $order): void
    {
        if ($order->status !== 'pending') {
            return;
        }

        DB::transaction(function () use ($order) {
            foreach ($order->items as $item) {
                TicketType::where('id', $item->ticket_type_id)
                    ->lockForUpdate()
                    ->decrement('sold', $item->quantity);
            }

            $order->update([
                'status' => 'expired',
            ]);
        });
    }

    /**
     * Generate unique order number
     */
    private function generateOrderNumber(): string
    {
        return 'ORD-' . now()->format('Ymd') . '-' . strtoupper(Str::random(6));
    }

    /**
     * Generate ticket code
     */
    private function generateTicketCode(): string
    {
        return 'TCK-' . strtoupper(Str::random(10));
    }
}
