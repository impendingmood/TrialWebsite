<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Route extends Model
{
    protected $fillable = [
        'user_id',
        'from_location',
        'to_location',
        'from_latitude',
        'from_longitude',
        'to_latitude',
        'to_longitude',
        'distance_km',
        'duration_seconds',
    ];
}


