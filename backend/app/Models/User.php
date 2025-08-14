<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class User extends Model
{
    use Hasapitoken;
    protected $table ="user";
    protected $fillable = [
        'email',
        'password',
       
    ];
}

