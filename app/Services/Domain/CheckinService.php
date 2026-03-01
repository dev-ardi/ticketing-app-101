<?php

namespace App\Services\Domain;

use App\Models\Ticket;
use App\Models\CheckinLog;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class CheckinService
{
    /**
     * Scan ticket by QR hash or ticket code
     *
     * @param string $identifier ticket_code or qr_hash
     * @param string $scannerId user_id (gate staff)
     * @param string|null $deviceId
     *
     * @return array{
     *   result: string,
     *   ticket: ?Ticket,
     *   message: string
     * }
     */
    public function scan(
        string $identifier,
        string $scannerId,
        ?string $deviceId = null
    ): array {
        return DB::transaction(function () use ($identifier, $scannerId, $deviceId) {

            /** 1️⃣ Lock ticket row */
            $ticket = Ticket::where(function ($q) use ($identifier) {
                $q->where('ticket_code', $identifier)
                    ->orWhere('qr_hash', $identifier);
            })
                ->lockForUpdate()
                ->first();

            if (! $ticket) {
                $this->log(null, $scannerId, $deviceId, 'invalid');
                return $this->response('invalid', null, 'Tiket tidak ditemukan.');
            }

            /** 2️⃣ Check status */
            if ($ticket->status === 'used') {
                $this->log($ticket->id, $scannerId, $deviceId, 'already_used');
                return $this->response('already_used', $ticket, 'Tiket sudah digunakan.');
            }

            if ($ticket->status !== 'unused') {
                $this->log($ticket->id, $scannerId, $deviceId, 'invalid');
                return $this->response('invalid', $ticket, 'Tiket tidak valid.');
            }

            /** 3️⃣ Mark as used (atomic) */
            $ticket->update([
                'status' => 'used',
                'checkin_at' => now(),
            ]);

            /** 4️⃣ Log success */
            $this->log($ticket->id, $scannerId, $deviceId, 'valid');

            return $this->response('valid', $ticket, 'Check-in berhasil.');
        });
    }

    /**
     * Create check-in log
     */
    private function log(
        ?string $ticketId,
        string $scannerId,
        ?string $deviceId,
        string $result
    ): void {
        CheckinLog::create([
            'ticket_id' => $ticketId,
            'scanned_by' => $scannerId,
            'device_id' => $deviceId,
            'result' => $result,
            'scanned_at' => now(),
        ]);
    }

    /**
     * Normalize scan response
     */
    private function response(
        string $result,
        ?Ticket $ticket,
        string $message
    ): array {
        return [
            'result' => $result,
            'ticket' => $ticket,
            'message' => $message,
        ];
    }
}
