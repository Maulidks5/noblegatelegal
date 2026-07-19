<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AdminUser extends Model
{
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'is_active',
    ];

    protected $hidden = [
        'password',
        'session_version',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'password' => 'hashed',
        'session_version' => 'integer',
    ];
}
