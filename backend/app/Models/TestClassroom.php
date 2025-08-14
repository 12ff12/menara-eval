<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TestClassroom extends Model
{
    protected $table = 'test_classroom';

    protected $fillable = [
        'test_id',
        'room_id',
    ];

    public function test()
    {
        return $this->belongsTo(Test::class);
    }

    public function classroom()
    {
        return $this->belongsTo(Classroom::class, 'room_id');
    }
}
