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
        Schema::create('consultation_maladies', function (Blueprint $table) {
            $table->bigInteger('id_consultation')->unsigned();
            $table->bigInteger('id_maladie')->unsigned();
            $table->boolean('est_chronique')->default(false);
            
            $table->primary(['id_consultation', 'id_maladie']);
            $table->foreign('id_consultation')->references('id_consultation')->on('consultations')->onDelete('cascade');
            $table->foreign('id_maladie')->references('id_maladie')->on('maladies');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('consultation_maladies');
    }
};
