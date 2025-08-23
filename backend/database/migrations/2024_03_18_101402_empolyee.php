<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('employees', function (Blueprint $table) {
            $table->string('matricule', 255)->collation('utf8mb4_unicode_ci')->primary(); // Unique employee ID
            $table->string('civilite'); // Title (Mr, Mrs, etc.)
            $table->string('prenom'); // First name
            $table->string('nom'); // Last name
            $table->string('fonction'); // Job position
            $table->date('dt_naissance')->nullable(); // Date of birth
            $table->date('dt_entree')->nullable(); // Date of joining
            $table->date('deb_anciennete')->nullable(); // Seniority start date
            $table->string('validateur_1')->nullable(); // First validator
            $table->string('validateur_2')->nullable(); // Second validator
            $table->string('region')->nullable(); // Employee region
            $table->string('societe')->nullable(); // Company name
            $table->string('site')->nullable(); // Work site
            $table->string('direction')->nullable(); // Department direction
            $table->string('service')->nullable(); // Service or division
            $table->string('gsm')->nullable(); // Phone number
            $table->string('email')->unique(); // Unique email
            $table->text('adresse')->nullable(); // Address
            $table->enum('role', ['employe', 'admin'])->default('employe');

            $table->timestamps(); // Adds created_at and updated_at
        });
    }

    public function down()
    {
        Schema::dropIfExists('employees');
    }
};

