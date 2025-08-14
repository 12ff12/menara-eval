<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('evaluate_trainer', function (Blueprint $table) {
            $table->id();
            $table->string('employee_matricule');
            $table->foreign('employee_matricule')->references('matricule')->on('employees')->onDelete('cascade');

            $table->string('trainer_matricule');
            $table->foreign('trainer_matricule')->references('matricule')->on('formateurs')->onDelete('cascade');
            $table->string('classroom_id');
            $table->foreign('classroom_id')->references('id')->on('classrooms')->onDelete('cascade');

            $table->json('answers'); // Stores responses as JSON        
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('evaluate_trainer');
    }
};

