<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Maladie extends Model
{
    protected $primaryKey = 'id_maladie';
    protected $table = 'maladies';
    public $timestamps = false;

    protected $fillable = [
        'nom_maladie',
        'description',
    ];

    public function consultations()
    {
        return $this->belongsToMany(Consultation::class, 'consultation_maladies', 'id_maladie', 'id_consultation')
            ->withPivot('est_chronique');
    }
}
