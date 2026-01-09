<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Medecin extends Model
{
    protected $primaryKey = 'id_medecin';
    protected $table = 'medecins';
    public $timestamps = false;

    protected $fillable = [
        'nom',
        'prenom',
        'email',
        'mot_de_passe',
    ];

    public function consultations()
    {
        return $this->hasMany(Consultation::class, 'id_medecin');
    }
}
