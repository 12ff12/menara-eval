<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Classroom extends Model
{
    protected $fillable = [
        'name',
        'capacity',
        'location'
    ];

    public function formateur()
    {
        return $this->belongsTo(Formateur::class);
    }

    public function members()
    {
        return $this->hasMany(Member::class);
    }

    public function tests()
    {
        return $this->hasMany(Test::class);
    }
}
