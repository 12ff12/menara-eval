<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Formateur extends Model
{
    protected $primaryKey = 'matricule';
    public $incrementing = false;
    protected $keyType = 'string';
    protected $fillable = [
        'name',
        'email',
        'phone',
        'speciality'
    ];

    public function classrooms()
    {
        return $this->hasMany(Classroom::class);
    }

    public function tests()
    {
        return $this->hasMany(Test::class);
    }
}
