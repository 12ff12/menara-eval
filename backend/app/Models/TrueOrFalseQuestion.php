<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TrueOrFalseQuestion extends Model
{
    protected $table="true_false_questions";
    protected $fillable = [
        'test_id',
        'question',
        'correct_answer'
    ];

    public function test()
    {
        return $this->belongsTo(Test::class);
    }
}
