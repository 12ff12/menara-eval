<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Note extends Model
{
    protected $fillable = [
        'test_id',
        'member_id',
        'score',
        'date'
    ];

    public function test()
    {
        return $this->belongsTo(Test::class);
    }

    public function member()
    {
        return $this->belongsTo(Member::class);
    }
}
