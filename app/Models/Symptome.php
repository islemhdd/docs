<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Symptome extends Model
{
    protected $primaryKey = 'id_symptome';
    protected $table = 'symptomes';
    public $timestamps = false;

    protected $fillable = [
        'libelle',
    ];

    public function consultations()
    {
        return $this->belongsToMany(Consultation::class, 'consultation_symptomes', 'id_symptome', 'id_consultation')
            ->withPivot('commentaire');
    }
}
