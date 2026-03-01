<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Support\Str;

class TicketType extends Model
{
    use HasFactory, SoftDeletes;

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'event_id',
        'name',
        'description',
        'price',
        'currency',
        'quota',
        'sold',
        'max_per_order',
        'sale_start_at',
        'sale_end_at',
        'is_active',
    ];

    protected $casts = [
        'price'         => 'decimal:2',
        'sale_start_at' => 'datetime',
        'sale_end_at'   => 'datetime',
        'is_active'     => 'boolean',
    ];

    protected static function booted(): void
    {
        static::creating(function (self $ticketType) {
            $ticketType->id ??= (string) Str::uuid();
        });
    }

    /** ================= RELATIONS ================= */

    public function event()
    {
        return $this->belongsTo(Event::class);
    }

    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }
}
