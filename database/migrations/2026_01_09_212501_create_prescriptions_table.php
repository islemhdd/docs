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
        Schema::create('prescriptions', function (Blueprint $table) {
            $table->id('id_prescription');
            $table->bigInteger('id_consultation')->unsigned();
            $table->dateTime('date_prescription')->useCurrent();
            $table->text('recommandations_generales')->nullable();
            
            $table->foreign('id_consultation')->references('id_consultation')->on('consultations')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('prescriptions');
    }
};
