<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TrainerEvaluation extends Model
{
    protected $table = 'evaluate_trainer';
    
    protected $fillable = [
        'employee_matricule',
        'trainer_matricule',
        'classroom_id',
        'answers'
    ];

    protected $casts = [
        'answers' => 'array'
    ];

    public function employee()
    {
        return $this->belongsTo(Employee::class, 'employee_matricule', 'matricule');
    }

    public function trainer()
    {
        return $this->belongsTo(Formateur::class, 'trainer_matricule', 'matricule');
    }

    public function classroom()
    {
        return $this->belongsTo(Classroom::class);
    }
}
