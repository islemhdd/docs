# Exemples de Requêtes SQL et Eloquent

## Requêtes Utiles pour le Dashboard

### 1. Statistique: Patients par Sexe

**SQL**:
```sql
SELECT sexe, COUNT(*) as nombre 
FROM patients 
GROUP BY sexe;
```

**Eloquent**:
```php
$patientsByGender = Patient::selectRaw('sexe, COUNT(*) as nombre')
    ->groupBy('sexe')
    ->get();
```

**Résultat**: 
```
H | 25
F | 18
```

---

### 2. Statistique: Patients par Tranche d'Âge

**SQL**:
```sql
SELECT 
    CASE 
        WHEN TIMESTAMPDIFF(YEAR, date_naissance, CURDATE()) < 18 THEN '0-18'
        WHEN TIMESTAMPDIFF(YEAR, date_naissance, CURDATE()) < 36 THEN '19-35'
        WHEN TIMESTAMPDIFF(YEAR, date_naissance, CURDATE()) < 51 THEN '36-50'
        ELSE '51+'
    END as tranche_age,
    COUNT(*) as nombre
FROM patients
GROUP BY tranche_age;
```

**Eloquent** (avec raw):
```php
use Illuminate\Support\Facades\DB;

$patientsByAge = DB::table('patients')
    ->selectRaw("
        CASE 
            WHEN TIMESTAMPDIFF(YEAR, date_naissance, CURDATE()) < 18 THEN '0-18'
            WHEN TIMESTAMPDIFF(YEAR, date_naissance, CURDATE()) < 36 THEN '19-35'
            WHEN TIMESTAMPDIFF(YEAR, date_naissance, CURDATE()) < 51 THEN '36-50'
            ELSE '51+'
        END as tranche_age,
        COUNT(*) as nombre
    ")
    ->groupBy('tranche_age')
    ->get();
```

---

### 3. Statistique: Consultations par Mois

**SQL**:
```sql
SELECT 
    DATE_FORMAT(date_consultation, '%Y-%m') as mois,
    COUNT(*) as nombre
FROM consultations
GROUP BY DATE_FORMAT(date_consultation, '%Y-%m')
ORDER BY mois DESC;
```

**Eloquent**:
```php
$consultationsByMonth = Consultation::selectRaw(
        "DATE_FORMAT(date_consultation, '%Y-%m') as mois, COUNT(*) as nombre"
    )
    ->groupBy('mois')
    ->orderBy('mois', 'desc')
    ->get();
```

---

## Requêtes pour le Dossier Patient

### 4. Récupérer un Patient avec Historique Complet

**Eloquent**:
```php
$patient = Patient::with([
    'consultations' => function ($q) {
        $q->with(['medecin', 'symptomes', 'maladies', 'prescriptions']);
        $q->orderBy('date_consultation', 'desc');
    }
])->findOrFail($id_patient);
```

### 5. Historique des Symptômes Uniques d'un Patient

**SQL**:
```sql
SELECT DISTINCT s.id_symptome, s.libelle
FROM symptomes s
JOIN consultation_symptomes cs ON s.id_symptome = cs.id_symptome
JOIN consultations c ON cs.id_consultation = c.id_consultation
WHERE c.id_patient = ?
ORDER BY s.libelle;
```

**Eloquent**:
```php
$patient = Patient::findOrFail($id_patient);
$symptoms = $patient->consultations()
    ->with('symptomes')
    ->get()
    ->pluck('symptomes')
    ->collapse()
    ->unique('id_symptome')
    ->sortBy('libelle');
```

### 6. Historique des Maladies avec Indicateur Chronique

**Eloquent**:
```php
$maladies = $patient->consultations()
    ->with(['maladies' => function ($q) {
        $q->withPivot('est_chronique');
    }])
    ->get()
    ->pluck('maladies')
    ->collapse()
    ->unique('id_maladie')
    ->sortBy('nom_maladie');
```

---

## Requêtes pour Consultation

### 7. Créer une Consultation avec Symptômes et Maladies

**Eloquent**:
```php
$consultation = Consultation::create([
    'id_patient' => $request->id_patient,
    'id_medecin' => auth()->id(),
    'observations_generales' => $request->observations,
]);

// Attacher les symptômes
$consultation->symptomes()->attach(
    $request->symptomes,
    ['commentaire' => $request->commentaires ?? null]
);

// Attacher les maladies
$consultation->maladies()->attach(
    $request->maladies,
    ['est_chronique' => $request->est_chronique ?? false]
);
```

---

## Requêtes pour Prescription

### 8. Créer une Prescription avec Médicaments

**Eloquent**:
```php
$prescription = Prescription::create([
    'id_consultation' => $consultation->id_consultation,
    'recommandations_generales' => $request->recommandations,
]);

// Attacher les médicaments avec détails
foreach ($request->medicaments as $med) {
    $prescription->medicaments()->attach(
        $med['id_medicament'],
        [
            'dosage' => $med['dosage'],
            'frequence' => $med['frequence'],
            'duree' => $med['duree'],
        ]
    );
}
```

### 9. Récupérer une Prescription Complète pour Impression

**Eloquent**:
```php
$prescription = Prescription::with([
    'consultation' => function ($q) {
        $q->with(['patient', 'medecin']);
    },
    'medicaments' => function ($q) {
        $q->withPivot('dosage', 'frequence', 'duree');
    }
])->findOrFail($id_prescription);
```

### 10. Historique de Toutes les Prescriptions d'un Patient

**SQL**:
```sql
SELECT 
    p.id_prescription,
    p.date_prescription,
    COUNT(pm.id_medicament) as nombre_medicaments,
    c.date_consultation
FROM prescriptions p
JOIN consultations c ON p.id_consultation = c.id_consultation
LEFT JOIN prescription_medicaments pm ON p.id_prescription = pm.id_prescription
WHERE c.id_patient = ?
GROUP BY p.id_prescription
ORDER BY p.date_prescription DESC;
```

**Eloquent**:
```php
$prescriptions = Prescription::select(
        'prescriptions.*',
        DB::raw('COUNT(prescription_medicaments.id_medicament) as nombre_medicaments')
    )
    ->join('consultations', 'prescriptions.id_consultation', '=', 'consultations.id_consultation')
    ->leftJoin('prescription_medicaments', 'prescriptions.id_prescription', '=', 'prescription_medicaments.id_prescription')
    ->where('consultations.id_patient', $id_patient)
    ->groupBy('prescriptions.id_prescription')
    ->orderBy('prescriptions.date_prescription', 'desc')
    ->with('medicaments')
    ->get();
```

---

## Requêtes de Recherche

### 11. Rechercher un Patient par Nom/Prénom/Téléphone

**Eloquent**:
```php
$query = $request->input('q');

$patients = Patient::where('nom', 'LIKE', "%$query%")
    ->orWhere('prenom', 'LIKE', "%$query%")
    ->orWhere('telephone', 'LIKE', "%$query%")
    ->limit(10)
    ->get();
```

### 12. Vérifier si un Patient Existe Déjà (éviter duplications)

**Eloquent**:
```php
$exists = Patient::where('nom', $request->nom)
    ->where('prenom', $request->prenom)
    ->where('date_naissance', $request->date_naissance)
    ->exists();

if ($exists) {
    return redirect()->back()->with('error', 'Ce patient existe déjà!');
}
```

---

## Requêtes de Statistiques Avancées

### 13. Nombre de Consultations par Médecin (ce mois)

**SQL**:
```sql
SELECT 
    m.id_medecin,
    CONCAT(m.prenom, ' ', m.nom) as medecin,
    COUNT(c.id_consultation) as nombre_consultations
FROM medecins m
LEFT JOIN consultations c ON m.id_medecin = c.id_medecin
WHERE MONTH(c.date_consultation) = MONTH(CURDATE())
  AND YEAR(c.date_consultation) = YEAR(CURDATE())
GROUP BY m.id_medecin
ORDER BY nombre_consultations DESC;
```

### 14. Symptômes les Plus Fréquents

**SQL**:
```sql
SELECT 
    s.id_symptome,
    s.libelle,
    COUNT(cs.id_consultation) as frequence
FROM symptomes s
LEFT JOIN consultation_symptomes cs ON s.id_symptome = cs.id_symptome
GROUP BY s.id_symptome
ORDER BY frequence DESC
LIMIT 10;
```

### 15. Médicaments Prescris le Plus Souvent

**SQL**:
```sql
SELECT 
    m.id_medicament,
    m.nom_medicament,
    COUNT(pm.id_prescription) as nombre_prescriptions
FROM medicaments m
LEFT JOIN prescription_medicaments pm ON m.id_medicament = pm.id_medicament
GROUP BY m.id_medicament
ORDER BY nombre_prescriptions DESC
LIMIT 10;
```

---

## Exemples dans un Controller

### DashboardController

```php
<?php

namespace App\Http\Controllers;

use App\Models\Patient;
use App\Models\Consultation;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index()
    {
        // Stats par sexe
        $patientsByGender = Patient::selectRaw('sexe, COUNT(*) as nombre')
            ->groupBy('sexe')
            ->get();

        // Stats par âge
        $patientsByAge = DB::table('patients')
            ->selectRaw("
                CASE 
                    WHEN TIMESTAMPDIFF(YEAR, date_naissance, CURDATE()) < 18 THEN '0-18'
                    WHEN TIMESTAMPDIFF(YEAR, date_naissance, CURDATE()) < 36 THEN '19-35'
                    WHEN TIMESTAMPDIFF(YEAR, date_naissance, CURDATE()) < 51 THEN '36-50'
                    ELSE '51+'
                END as tranche_age,
                COUNT(*) as nombre
            ")
            ->groupBy('tranche_age')
            ->get();

        // Stats consultations par mois
        $consultationsByMonth = Consultation::selectRaw(
                "DATE_FORMAT(date_consultation, '%Y-%m') as mois, COUNT(*) as nombre"
            )
            ->groupBy('mois')
            ->orderBy('mois', 'desc')
            ->get();

        return view('dashboard.index', [
            'patientsByGender' => $patientsByGender,
            'patientsByAge' => $patientsByAge,
            'consultationsByMonth' => $consultationsByMonth,
        ]);
    }

    public function search(Request $request)
    {
        $query = $request->input('q');

        $patients = Patient::where('nom', 'LIKE', "%$query%")
            ->orWhere('prenom', 'LIKE', "%$query%")
            ->orWhere('telephone', 'LIKE', "%$query%")
            ->limit(10)
            ->get();

        return view('dashboard.search', ['patients' => $patients]);
    }
}
```

---

## Notes de Performance

### Indexes Recommandés
```sql
-- Clés étrangères
CREATE INDEX idx_consultation_patient ON consultations(id_patient);
CREATE INDEX idx_consultation_medecin ON consultations(id_medecin);
CREATE INDEX idx_prescription_consultation ON prescriptions(id_consultation);

-- Recherche patient
CREATE INDEX idx_patient_nom ON patients(nom);
CREATE INDEX idx_patient_telephone ON patients(telephone);

-- Dates
CREATE INDEX idx_consultation_date ON consultations(date_consultation);
CREATE INDEX idx_prescription_date ON prescriptions(date_prescription);
```

### Optimisation des Requêtes
- ✅ Toujours utiliser `with()` pour charger les relations (evite N+1 queries)
- ✅ Limiter les résultats avec `limit()` pour les recherches
- ✅ Utiliser `selectRaw()` pour aggrégations
- ✅ Indexer les colonnes utilisées dans WHERE/JOIN

