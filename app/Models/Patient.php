<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Patient extends Model
{
    protected $primaryKey = 'id_patient';
    protected $table = 'patients';
    public $timestamps = false;

    protected $fillable = [
        'nom',
        'prenom',
        'date_naissance',
        'sexe',
        'telephone',
    ];

    protected $casts = [
        'date_naissance' => 'date',
    ];

    public function consultations()
    {
        return $this->hasMany(Consultation::class, 'id_patient');
    }
}
