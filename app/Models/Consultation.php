<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Consultation extends Model
{
    protected $primaryKey = 'id_consultation';
    protected $table = 'consultations';
    public $timestamps = false;

    protected $fillable = [
        'id_patient',
        'id_medecin',
        'date_consultation',
        'observations_generales',
    ];

    protected $casts = [
        'date_consultation' => 'date',
    ];

    public function patient()
    {
        return $this->belongsTo(Patient::class, 'id_patient');
    }

    public function medecin()
    {
        return $this->belongsTo(\App\Models\User::class, 'id_medecin');
    }

    public function symptomes()
    {
        return $this->belongsToMany(Symptome::class, 'consultation_symptomes', 'id_consultation', 'id_symptome')
            ->withPivot('commentaire');
    }

    public function maladies()
    {
        return $this->belongsToMany(Maladie::class, 'consultation_maladies', 'id_consultation', 'id_maladie')
            ->withPivot('est_chronique');
    }

    public function prescriptions()
    {
        return $this->hasMany(Prescription::class, 'id_consultation');
    }
}
