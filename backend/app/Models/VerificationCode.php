<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VerificationCode extends Model
{
    protected $fillable = [
        'user_matricule',
        'code',
        'expires_at',
    ];
    //
}
