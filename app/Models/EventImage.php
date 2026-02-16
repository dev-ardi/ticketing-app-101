<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class EventImage extends Model
{
    use HasFactory;

    protected $fillable = [
        'event_id',
        'path',
        'alt_text',
        'sort_order',
    ];

    public function event()
    {
        return $this->belongsTo(Event::class);
    }
}
