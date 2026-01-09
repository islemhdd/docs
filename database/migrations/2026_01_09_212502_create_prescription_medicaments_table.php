<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('prescription_medicaments', function (Blueprint $table) {
            $table->bigInteger('id_prescription')->unsigned();
            $table->bigInteger('id_medicament')->unsigned();
            $table->string('dosage', 100);
            $table->string('frequence', 100);
            $table->string('duree', 100);
            
            $table->primary(['id_prescription', 'id_medicament']);
            $table->foreign('id_prescription')->references('id_prescription')->on('prescriptions')->onDelete('cascade');
            $table->foreign('id_medicament')->references('id_medicament')->on('medicaments');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('prescription_medicaments');
    }
};
