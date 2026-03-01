<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Support\Str;

class Order extends Model
{
    use HasFactory, SoftDeletes;

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'buyer_id',
        'event_id',
        'order_number',
        'subtotal',
        'discount_amount',
        'total_amount',
        'status',
        'expired_at',
        'paid_at',
    ];

    protected $casts = [
        'subtotal'        => 'decimal:2',
        'discount_amount' => 'decimal:2',
        'total_amount'   => 'decimal:2',
        'expired_at'     => 'datetime',
        'paid_at'        => 'datetime',
    ];

    protected static function booted(): void
    {
        static::creating(function (self $order) {
            $order->id ??= (string) Str::uuid();
        });
    }

    /** ================= RELATIONS ================= */

    public function buyer()
    {
        return $this->belongsTo(Buyer::class);
    }

    public function event()
    {
        return $this->belongsTo(Event::class);
    }

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    /** ================= HELPERS ================= */

    public function isPaid(): bool
    {
        return $this->status === 'paid';
    }

    public function isPending(): bool
    {
        return $this->status === 'pending';
    }
}
