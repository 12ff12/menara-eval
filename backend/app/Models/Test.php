<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Test extends Model
{
    protected $fillable = [
        'title',
        'description',
        'duration',
        'formateur_id'
    ];

    public function formateur()
    {
        return $this->belongsTo(Formateur::class);
    }

    public function classroom()
    {
        return $this->belongsTo(Classroom::class);
    }

    public function trueOrFalseQuestions()
    {
        return $this->hasMany(TrueOrFalseQuestion::class);
    }

    public function qcmQuestions()
    {
        return $this->hasMany(QcmQuestion::class);
    }

    public function notes()
    {
        return $this->hasMany(Note::class);
    }
}
