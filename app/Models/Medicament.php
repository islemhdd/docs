<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Medicament extends Model
{
    protected $primaryKey = 'id_medicament';
    protected $table = 'medicaments';
    public $timestamps = false;

    protected $fillable = [
        'nom_medicament',
        'description',
    ];

    public function prescriptions()
    {
        return $this->belongsToMany(Prescription::class, 'prescription_medicaments', 'id_medicament', 'id_prescription')
            ->withPivot('dosage', 'frequence', 'duree');
    }
}
