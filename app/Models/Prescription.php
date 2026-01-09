<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Prescription extends Model
{
    protected $primaryKey = 'id_prescription';
    protected $table = 'prescriptions';
    public $timestamps = false;

    protected $fillable = [
        'id_consultation',
        'recommandations_generales',
    ];

    protected $casts = [
        'date_prescription' => 'datetime',
    ];

    public function consultation()
    {
        return $this->belongsTo(Consultation::class, 'id_consultation');
    }

    public function medicaments()
    {
        return $this->belongsToMany(Medicament::class, 'prescription_medicaments', 'id_prescription', 'id_medicament')
            ->withPivot('dosage', 'frequence', 'duree');
    }
}
