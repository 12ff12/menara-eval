<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Note extends Model
{
    protected $fillable = [
        'test_id',
        'room_id',
        'employee_matricule',
        'score',
        'is_passed',
        'date'
    ];

    public function test()
    {
        return $this->belongsTo(Test::class);
    }

    public function employee()
    {
        return $this->belongsTo(Employee::class);
    }
}
