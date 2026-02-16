<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class TicketType extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'event_id',
        'name',
        'description',
        'price',
        'currency',
        'quota',
        'sale_start_at',
        'sale_end_at',
        'is_active',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'sale_start_at' => 'datetime',
        'sale_end_at'   => 'datetime',
        'is_active'     => 'boolean',
    ];

    public function event()
    {
        return $this->belongsTo(Event::class);
    }
}
