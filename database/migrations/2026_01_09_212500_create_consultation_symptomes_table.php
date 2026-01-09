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
        Schema::create('consultation_symptomes', function (Blueprint $table) {
            $table->bigInteger('id_consultation')->unsigned();
            $table->bigInteger('id_symptome')->unsigned();
            $table->text('commentaire')->nullable();
            
            $table->primary(['id_consultation', 'id_symptome']);
            $table->foreign('id_consultation')->references('id_consultation')->on('consultations')->onDelete('cascade');
            $table->foreign('id_symptome')->references('id_symptome')->on('symptomes');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('consultation_symptomes');
    }
};
