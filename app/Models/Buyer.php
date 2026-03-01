<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Support\Str;

class Buyer extends Model
{
    use HasFactory, SoftDeletes;

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'name',
        'email',
        'phone',
    ];

    protected static function booted(): void
    {
        static::creating(function (self $buyer) {
            $buyer->id ??= (string) Str::uuid();
        });
    }

    /** ================= RELATIONS ================= */

    public function orders()
    {
        return $this->hasMany(Order::class);
    }
}
