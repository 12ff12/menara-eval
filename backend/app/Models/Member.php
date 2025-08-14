<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Member extends Model
{
    protected $fillable = [
        'employee_matricule',
        'room_id'
    ];

    public function classroom()
    {
        return $this->belongsTo(Classroom::class, 'room_id');
    }

    public function employee()
    {
        return $this->belongsTo(Employee::class, 'employee_matricule', 'matricule');
    }
}
