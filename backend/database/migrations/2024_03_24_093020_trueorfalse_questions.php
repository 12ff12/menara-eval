<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('true_false_questions', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('test_id');
            $table->foreign('test_id')->references('id')->on('tests')->onDelete('cascade');
            
            $table->text('question_text');
            $table->boolean('is_true'); // Stores if it's true or false
            $table->integer('points'); // Score of this question
            
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('true_false_questions');
    }
};


