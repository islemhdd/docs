# Guide d'Implémentation - Controllers et Routes

## 1. Architecture des Controllers

### AuthController
- `login()` - Affiche formulaire de connexion
- `authenticate()` - Traite la soumission de connexion
- `logout()` - Déconnecte l'utilisateur

### DashboardController
- `index()` - Affiche le dashboard avec statistiques et barre de recherche
- `search()` - Recherche de patients

### PatientController
- `create()` - Affiche formulaire de création patient
- `store()` - Enregistre nouveau patient
- `show()` - Affiche dossier patient (Page 5)

### ConsultationController
- `create()` - Affiche formulaire nouvelle consultation (Page 6)
- `store()` - Enregistre consultation

### PrescriptionController
- `create()` - Affiche formulaire ordonnance (Page 7)
- `store()` - Enregistre prescription
- `print()` - Génère PDF de l'ordonnance
- `history()` - Affiche historique des prescriptions (Page 4)
- `show()` - Affiche détails une prescription

### StatisticsController
- `patientByGender()` - Stats par sexe
- `patientByAge()` - Stats par tranche d'âge
- `consultationsByMonth()` - Stats consultations par mois

---

## 2. Routes (web.php)

### Routes Publiques
```php
Route::get('/login', [AuthController::class, 'login'])->name('login');
Route::post('/login', [AuthController::class, 'authenticate']);
```

### Routes Authentifiées
```php
Route::middleware('auth')->group(function () {
    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/search', [DashboardController::class, 'search'])->name('search');
    
    // Patients
    Route::get('/patients/create', [PatientController::class, 'create'])->name('patients.create');
    Route::post('/patients', [PatientController::class, 'store'])->name('patients.store');
    Route::get('/patients/{id_patient}', [PatientController::class, 'show'])->name('patients.show');
    
    // Consultations
    Route::get('/consultations/create/{id_patient}', [ConsultationController::class, 'create'])->name('consultations.create');
    Route::post('/consultations', [ConsultationController::class, 'store'])->name('consultations.store');
    
    // Prescriptions
    Route::get('/prescriptions/create/{id_consultation}', [PrescriptionController::class, 'create'])->name('prescriptions.create');
    Route::post('/prescriptions', [PrescriptionController::class, 'store'])->name('prescriptions.store');
    Route::get('/prescriptions/{id_prescription}/print', [PrescriptionController::class, 'print'])->name('prescriptions.print');
    Route::get('/prescriptions/history/{id_patient}', [PrescriptionController::class, 'history'])->name('prescriptions.history');
    Route::get('/prescriptions/{id_prescription}', [PrescriptionController::class, 'show'])->name('prescriptions.show');
    
    // Statistics API (pour graphiques)
    Route::get('/api/statistics/gender', [StatisticsController::class, 'patientByGender']);
    Route::get('/api/statistics/age', [StatisticsController::class, 'patientByAge']);
    Route::get('/api/statistics/consultations-month', [StatisticsController::class, 'consultationsByMonth']);
    
    // Logout
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
});
```

---

## 3. Views (Blade Templates)

### login.blade.php
```blade
<!-- Formulaire de connexion -->
@extends('layouts.app')

@section('content')
    <div class="login-container">
        <h1>Connexion Médecin</h1>
        <form action="{{ route('login') }}" method="POST">
            @csrf
            <input type="email" name="email" placeholder="Email" required>
            <input type="password" name="password" placeholder="Mot de passe" required>
            <button type="submit">Se connecter</button>
        </form>
    </div>
@endsection
```

### dashboard.blade.php (Page 2)
```blade
@extends('layouts.app')

@section('content')
    <div class="dashboard">
        <h1>Tableau de bord</h1>
        
        <!-- Statistiques -->
        <div class="statistics">
            <div class="stat-card">
                <h3>Patients par sexe</h3>
                <canvas id="genderChart"></canvas>
            </div>
            <div class="stat-card">
                <h3>Patients par âge</h3>
                <canvas id="ageChart"></canvas>
            </div>
            <div class="stat-card">
                <h3>Consultations par mois</h3>
                <canvas id="consultationChart"></canvas>
            </div>
        </div>
        
        <!-- Barre de recherche -->
        <div class="search-section">
            <h2>Rechercher un patient</h2>
            <form action="{{ route('search') }}" method="GET">
                <input type="text" name="q" placeholder="Nom, prénom ou téléphone">
                <button type="submit">Rechercher</button>
                <a href="{{ route('patients.create') }}" class="btn-new">+ Nouveau patient</a>
            </form>
        </div>
        
        <!-- Résultats -->
        @if(isset($patients))
            <div class="search-results">
                @foreach($patients as $patient)
                    <a href="{{ route('patients.show', $patient->id_patient) }}">
                        {{ $patient->nom }} {{ $patient->prenom }}
                    </a>
                @endforeach
            </div>
        @endif
    </div>
    
    <script>
        // Charger graphiques statistiques
        fetch('/api/statistics/gender')
            .then(r => r.json())
            .then(data => renderGenderChart(data));
    </script>
@endsection
```

### patients/create.blade.php (Page 3)
```blade
@extends('layouts.app')

@section('content')
    <div class="form-container">
        <h1>Créer un nouveau patient</h1>
        
        <form action="{{ route('patients.store') }}" method="POST">
            @csrf
            
            <div class="form-group">
                <label>Nom *</label>
                <input type="text" name="nom" required>
            </div>
            
            <div class="form-group">
                <label>Prénom *</label>
                <input type="text" name="prenom" required>
            </div>
            
            <div class="form-group">
                <label>Date de naissance *</label>
                <input type="date" name="date_naissance" required>
            </div>
            
            <div class="form-group">
                <label>Sexe *</label>
                <select name="sexe" required>
                    <option value="H">Homme</option>
                    <option value="F">Femme</option>
                </select>
            </div>
            
            <div class="form-group">
                <label>Téléphone</label>
                <input type="tel" name="telephone">
            </div>
            
            <div class="form-group">
                <label>Symptômes observés</label>
                <select name="symptomes[]" multiple>
                    @foreach($symptomes as $symptome)
                        <option value="{{ $symptome->id_symptome }}">{{ $symptome->libelle }}</option>
                    @endforeach
                </select>
            </div>
            
            <div class="form-group">
                <label>Maladies/Antécédents</label>
                <select name="maladies[]" multiple>
                    @foreach($maladies as $maladie)
                        <option value="{{ $maladie->id_maladie }}">{{ $maladie->nom_maladie }}</option>
                    @endforeach
                </select>
            </div>
            
            <button type="submit">Créer le patient</button>
        </form>
    </div>
@endsection
```

### patients/show.blade.php (Page 5)
```blade
@extends('layouts.app')

@section('content')
    <div class="patient-file">
        <h1>{{ $patient->prenom }} {{ $patient->nom }}</h1>
        
        <!-- Infos personnelles -->
        <section class="info-section">
            <h2>Informations personnelles</h2>
            <p>Date de naissance: {{ $patient->date_naissance->format('d/m/Y') }}</p>
            <p>Âge: {{ now()->diffInYears($patient->date_naissance) }} ans</p>
            <p>Sexe: {{ $patient->sexe == 'H' ? 'Homme' : 'Femme' }}</p>
            <p>Téléphone: {{ $patient->telephone ?? 'N/A' }}</p>
        </section>
        
        <!-- Historique consultations -->
        <section class="consultations-section">
            <h2>Historique des consultations</h2>
            @foreach($patient->consultations as $consultation)
                <div class="consultation-card">
                    <p>{{ $consultation->date_consultation->format('d/m/Y') }}</p>
                    <p>Dr. {{ $consultation->medecin->prenom }} {{ $consultation->medecin->nom }}</p>
                    <button onclick="showDetails({{ $consultation->id_consultation }})">Détails</button>
                </div>
            @endforeach
        </section>
        
        <!-- Symptômes historiques -->
        <section class="symptoms-section">
            <h2>Historique des symptômes</h2>
            @foreach($patient->consultations()->with('symptomes')->get()->pluck('symptomes')->collapse()->unique('id_symptome') as $symptome)
                <span class="badge">{{ $symptome->libelle }}</span>
            @endforeach
        </section>
        
        <!-- Maladies historiques -->
        <section class="illnesses-section">
            <h2>Historique des maladies</h2>
            @foreach($patient->consultations()->with('maladies')->get()->pluck('maladies')->collapse()->unique('id_maladie') as $maladie)
                <span class="badge">
                    {{ $maladie->nom_maladie }}
                    @if($maladie->pivot->est_chronique) (Chronique) @endif
                </span>
            @endforeach
        </section>
        
        <!-- Prescriptions antérieures -->
        <section class="prescriptions-section">
            <h2>Prescriptions antérieures</h2>
            <a href="{{ route('prescriptions.history', $patient->id_patient) }}">Voir toutes les prescriptions</a>
        </section>
        
        <!-- Actions -->
        <div class="actions">
            <a href="{{ route('consultations.create', $patient->id_patient) }}" class="btn">Nouvelle consultation</a>
            <a href="{{ route('prescriptions.history', $patient->id_patient) }}" class="btn">Historique prescriptions</a>
        </div>
    </div>
@endsection
```

### consultations/create.blade.php (Page 6)
```blade
@extends('layouts.app')

@section('content')
    <div class="consultation-form">
        <h1>Nouvelle consultation - {{ $patient->prenom }} {{ $patient->nom }}</h1>
        
        <form action="{{ route('consultations.store') }}" method="POST">
            @csrf
            <input type="hidden" name="id_patient" value="{{ $patient->id_patient }}">
            
            <div class="form-group">
                <label>Symptômes observés</label>
                <select name="symptomes[]" multiple required>
                    @foreach($symptomes as $symptome)
                        <option value="{{ $symptome->id_symptome }}">{{ $symptome->libelle }}</option>
                    @endforeach
                </select>
            </div>
            
            <div class="form-group">
                <label>Maladies détectées</label>
                <select name="maladies[]" multiple>
                    @foreach($maladies as $maladie)
                        <option value="{{ $maladie->id_maladie }}">{{ $maladie->nom_maladie }}</option>
                    @endforeach
                </select>
            </div>
            
            <div class="form-group">
                <label>Observations générales</label>
                <textarea name="observations_generales" rows="5"></textarea>
            </div>
            
            <button type="submit">Créer la consultation</button>
            <button type="submit" name="next" value="prescription">Créer la consultation et passer à la prescription</button>
        </form>
    </div>
@endsection
```

### prescriptions/create.blade.php (Page 7)
```blade
@extends('layouts.app')

@section('content')
    <div class="prescription-form">
        <h1>Créer une ordonnance</h1>
        
        <!-- En-tête (pré-rempli) -->
        <div class="prescription-header">
            <h3>Patient: {{ $patient->prenom }} {{ $patient->nom }}</h3>
            <p>Date de naissance: {{ $patient->date_naissance->format('d/m/Y') }}</p>
            <p>Consultation: {{ $consultation->date_consultation->format('d/m/Y à H:i') }}</p>
        </div>
        
        <form action="{{ route('prescriptions.store') }}" method="POST" id="prescriptionForm">
            @csrf
            <input type="hidden" name="id_consultation" value="{{ $consultation->id_consultation }}">
            
            <!-- Médicaments -->
            <div class="medications-section">
                <h3>Médicaments</h3>
                <div id="medications-list">
                    <div class="medication-row">
                        <select name="medicaments[0][id_medicament]" class="medication-select">
                            @foreach($medicaments as $medicament)
                                <option value="{{ $medicament->id_medicament }}">{{ $medicament->nom_medicament }}</option>
                            @endforeach
                        </select>
                        <input type="text" name="medicaments[0][dosage]" placeholder="Dosage" required>
                        <input type="text" name="medicaments[0][frequence]" placeholder="Fréquence" required>
                        <input type="text" name="medicaments[0][duree]" placeholder="Durée" required>
                        <button type="button" onclick="removeMedication(0)">Supprimer</button>
                    </div>
                </div>
                <button type="button" onclick="addMedication()">+ Ajouter médicament</button>
            </div>
            
            <!-- Recommandations -->
            <div class="form-group">
                <label>Recommandations générales</label>
                <textarea name="recommandations_generales" rows="5"></textarea>
            </div>
            
            <button type="submit">Enregistrer la prescription</button>
            <button type="submit" name="action" value="print">Générer PDF</button>
        </form>
    </div>
    
    <script>
        let medicationCount = 1;
        
        function addMedication() {
            const list = document.getElementById('medications-list');
            const row = document.createElement('div');
            row.className = 'medication-row';
            row.innerHTML = `
                <select name="medicaments[${medicationCount}][id_medicament]" class="medication-select">
                    @foreach($medicaments as $medicament)
                        <option value="{{ $medicament->id_medicament }}">{{ $medicament->nom_medicament }}</option>
                    @endforeach
                </select>
                <input type="text" name="medicaments[${medicationCount}][dosage]" placeholder="Dosage" required>
                <input type="text" name="medicaments[${medicationCount}][frequence]" placeholder="Fréquence" required>
                <input type="text" name="medicaments[${medicationCount}][duree]" placeholder="Durée" required>
                <button type="button" onclick="removeMedication(${medicationCount})">Supprimer</button>
            `;
            list.appendChild(row);
            medicationCount++;
        }
        
        function removeMedication(index) {
            document.querySelector(`[name="medicaments[${index}][id_medicament]"]`).parentElement.remove();
        }
    </script>
@endsection
```

### prescriptions/history.blade.php (Page 4)
```blade
@extends('layouts.app')

@section('content')
    <div class="prescription-history">
        <h1>Historique des prescriptions</h1>
        
        <table>
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Médicaments</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                @foreach($prescriptions as $prescription)
                    <tr>
                        <td>{{ $prescription->date_prescription->format('d/m/Y') }}</td>
                        <td>{{ $prescription->medicaments->count() }} médicament(s)</td>
                        <td>
                            <a href="{{ route('prescriptions.show', $prescription->id_prescription) }}">Voir détails</a>
                            <a href="{{ route('prescriptions.print', $prescription->id_prescription) }}">Imprimer</a>
                        </td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    </div>
@endsection
```

---

## 4. Étapes d'Implémentation Recommandées

### Phase 1: Fondamentaux
1. ✅ Migrations et Modèles (COMPLÉTÉ)
2. Authentification (Breeze ou Sanctum)
3. AuthController + login.blade.php
4. Middleware d'authentification

### Phase 2: Core
5. DashboardController + dashboard.blade.php
6. PatientController + patients/create.blade.php
7. StatisticsController (API endpoints)

### Phase 3: Consultations & Prescriptions
8. ConsultationController + consultations/create.blade.php
9. PrescriptionController + prescriptions/create.blade.php
10. Génération PDF (DomPDF ou mPDF)

### Phase 4: Polish
11. Views restantes (patients/show, prescriptions/history)
12. Tests unitaires
13. CSS/Styling avec Tailwind
14. Seeders pour données de test

---

## 5. Packages NPM/Composer à Ajouter

### Pour PDF
```bash
composer require barryvdh/laravel-dompdf
```

### Pour Authentification (optionnel, déjà probablement installé)
```bash
composer require laravel/breeze --dev
php artisan breeze:install
```

