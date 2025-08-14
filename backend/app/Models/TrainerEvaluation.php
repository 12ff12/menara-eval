<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TrainerEvaluation extends Model
{
    protected $fillable = [
        'trainer_id',
        'evaluator_id',
        'score',
        'comments',
        'date'
    ];

    public function trainer()
    {
        return $this->belongsTo(Formateur::class, 'trainer_id');
    }

    public function evaluator()
    {
        return $this->belongsTo(Member::class, 'evaluator_id');
    }
}
