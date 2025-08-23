<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('qcm_questions', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('test_id');
            $table->foreign('test_id')->references('id')->on('tests')->onDelete('cascade');
            
            $table->text('question_text');
            $table->string('choice_1');
            $table->string('choice_2');
            $table->string('choice_3');
            $table->integer('correct_choice'); // 1, 2, or 3
            
            $table->integer('points');
            
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('qcm_questions');
    }
};


