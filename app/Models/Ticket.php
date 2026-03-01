<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Support\Str;

class Ticket extends Model
{
    use HasFactory, SoftDeletes;

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'order_item_id',
        'event_id',
        'ticket_code',
        'qr_hash',
        'attendee_name',
        'attendee_email',
        'status',
        'checkin_at',
    ];

    protected $casts = [
        'checkin_at' => 'datetime',
    ];

    protected static function booted(): void
    {
        static::creating(function (self $ticket) {
            $ticket->id ??= (string) Str::uuid();
        });
    }

    /** ================= RELATIONS ================= */

    public function orderItem()
    {
        return $this->belongsTo(OrderItem::class);
    }

    public function event()
    {
        return $this->belongsTo(Event::class);
    }

    public function checkinLogs()
    {
        return $this->hasMany(CheckinLog::class);
    }

    /** ================= HELPERS ================= */

    public function isUsed(): bool
    {
        return $this->status === 'used';
    }

    public function markAsUsed(): void
    {
        $this->update([
            'status'     => 'used',
            'checkin_at' => now(),
        ]);
    }
}
