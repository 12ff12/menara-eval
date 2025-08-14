<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class Employee extends Model
{
  use HasApiTokens;
  protected $primaryKey = 'matricule';
  public $incrementing = false;
  protected $keyType = 'string';
    protected $fillable = [
        'matricule',
        'name',
        'email',
        'department',
        'position'
    ];

    public function classrooms()
    {
        return $this->hasManyThrough(
            Classroom::class,
            Member::class,
            'employee_matricule',
            'id',
            'matricule',
            'room_id'
        );
    }
    public function getAllClassrooms()
    {
        return $this->classrooms()->get();
    }
}

