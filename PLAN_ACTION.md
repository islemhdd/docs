# 🎯 Prochaines Étapes - Plan d'Action

## Phase 1: Authentification (1-2 jours)

### Objectif
Mettre en place le système de connexion pour les médecins.

### Étapes

#### 1.1 Installer Laravel Breeze
```bash
composer require laravel/breeze --dev
php artisan breeze:install
npm install
npm run dev
```

#### 1.2 Configurer le modèle Medecin pour authentification
```php
// app/Models/Medecin.php
use Illuminate\Foundation\Auth\User as Authenticatable;

class Medecin extends Authenticatable
{
    // ... rest of model
}
```

#### 1.3 Modifier config/auth.php
```php
'guards' => [
    'web' => [
        'driver' => 'session',
        'provider' => 'medecins',  // ← Changer de 'users' à 'medecins'
    ],
],

'providers' => [
    'medecins' => [  // ← Ajouter provider medecins
        'driver' => 'eloquent',
        'model' => App\Models\Medecin::class,
    ],
],
```

#### 1.4 Créer AuthController personnalisé
```bash
php artisan make:controller AuthController
```

```php
// app/Http/Controllers/AuthController.php
public function login()
{
    return view('auth.login');
}

public function authenticate(Request $request)
{
    $credentials = $request->validate([
        'email' => ['required', 'email'],
        'password' => ['required'],
    ]);

    if (Auth::guard('web')->attempt($credentials)) {
        $request->session()->regenerate();
        return redirect()->intended('/dashboard');
    }

    return back()->withErrors(['email' => 'Identifiants invalides']);
}

public function logout(Request $request)
{
    Auth::logout();
    $request->session()->invalidate();
    return redirect('/');
}
```

#### 1.5 Créer routes d'authentification
```php
// routes/web.php
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'login'])->name('login');
    Route::post('/login', [AuthController::class, 'authenticate']);
});

Route::middleware('auth')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
});
```

#### 1.6 Tester
- Créer un médecin test en BD
- Tester connexion/déconnexion

---

## Phase 2: Controllers Principaux (2-3 jours)

### Objectif
Implémenter les 5 controllers principaux.

#### 2.1 DashboardController
```bash
php artisan make:controller DashboardController -R
```

**Méthode `index()`**: Récupérer statistiques
- Patients par sexe
- Patients par tranche d'âge
- Consultations par mois

Voir [REQUETES_UTILES.md](REQUETES_UTILES.md) pour les requêtes.

**Méthode `search()`**: Chercher un patient
- Nom/Prénom/Téléphone
- Retourner les résultats

#### 2.2 PatientController
```bash
php artisan make:controller PatientController -R
```

**Méthode `create()`**: Afficher formulaire création patient

**Méthode `store()`**: Enregistrer patient
```php
public function store(Request $request)
{
    $validated = $request->validate([
        'nom' => 'required|string|max:100',
        'prenom' => 'required|string|max:100',
        'date_naissance' => 'required|date',
        'sexe' => 'required|in:H,F',
        'telephone' => 'nullable|string|max:20|unique:patients',
        'symptomes' => 'nullable|array',
        'maladies' => 'nullable|array',
    ]);

    $patient = Patient::create($validated);
    
    // Créer première consultation
    $consultation = Consultation::create([
        'id_patient' => $patient->id_patient,
        'id_medecin' => auth()->id(),
    ]);

    // Attacher symptômes et maladies
    if ($request->has('symptomes')) {
        $consultation->symptomes()->attach($request->symptomes);
    }
    if ($request->has('maladies')) {
        $consultation->maladies()->attach($request->maladies);
    }

    return redirect()->route('patients.show', $patient->id_patient);
}
```

**Méthode `show()`**: Afficher dossier patient
```php
public function show($id_patient)
{
    $patient = Patient::with([
        'consultations' => function ($q) {
            $q->with(['medecin', 'symptomes', 'maladies', 'prescriptions'])
              ->orderBy('date_consultation', 'desc');
        }
    ])->findOrFail($id_patient);

    return view('patients.show', compact('patient'));
}
```

#### 2.3 ConsultationController
```bash
php artisan make:controller ConsultationController
```

**Méthode `create()`**: Formulaire consultation
**Méthode `store()`**: Enregistrer consultation

#### 2.4 PrescriptionController
```bash
php artisan make:controller PrescriptionController
```

**Méthode `create()`**: Formulaire prescription
**Méthode `store()`**: Enregistrer prescription
**Méthode `print()`**: Générer PDF (Phase 4)
**Méthode `history()`**: Historique prescriptions
**Méthode `show()`**: Détails prescription

#### 2.5 StatisticsController
```bash
php artisan make:controller StatisticsController
```

API endpoints pour graphiques JSON:
- `patientByGender()`
- `patientByAge()`
- `consultationsByMonth()`

---

## Phase 3: Templates Blade (2-3 jours)

### Objectif
Créer les 8 pages de l'application.

#### 3.1 Layout principal
```bash
# resources/views/layouts/app.blade.php
```

Template de base avec:
- Navigation/Header
- Sidebar (optionnel)
- Footer
- Flash messages
- Tailwind CSS

#### 3.2 Page Login
```bash
# resources/views/auth/login.blade.php
```

#### 3.3 Page Dashboard
```bash
# resources/views/dashboard/index.blade.php
```

Avec:
- 3 graphiques (Chart.js)
- Barre de recherche
- Résultats de recherche

#### 3.4 Page Création Patient
```bash
# resources/views/patients/create.blade.php
```

Formulaire avec:
- Inputs texte (nom, prénom, tel)
- Date picker
- Select genre
- Multi-select symptômes
- Multi-select maladies

#### 3.5 Page Dossier Patient
```bash
# resources/views/patients/show.blade.php
```

Sections:
- Infos personnelles
- Historique consultations
- Historique symptômes
- Historique maladies
- Prescriptions antérieures

#### 3.6 Page Nouvelle Consultation
```bash
# resources/views/consultations/create.blade.php
```

Formulaire avec multi-selects

#### 3.7 Page Créer Prescription
```bash
# resources/views/prescriptions/create.blade.php
```

Formulaire dynamique pour ajouter médicaments

#### 3.8 Page Historique Prescriptions
```bash
# resources/views/prescriptions/history.blade.php
```

Tableau avec liste prescriptions

---

## Phase 4: Génération PDF (1 jour)

### Objectif
Générer ordonnances imprimables en PDF.

#### 4.1 Installer DomPDF
```bash
composer require barryvdh/laravel-dompdf
```

#### 4.2 Créer template PDF
```bash
# resources/views/prescriptions/pdf.blade.php
```

Contenir:
- Infos patient
- Infos consultation
- Liste médicaments avec dosage
- Recommandations
- Date et signature

#### 4.3 Ajouter méthode print() au controller
```php
public function print($id_prescription)
{
    $prescription = Prescription::with([
        'consultation.patient',
        'consultation.medecin',
        'medicaments'
    ])->findOrFail($id_prescription);

    $pdf = PDF::loadView('prescriptions.pdf', compact('prescription'));
    return $pdf->download("ordonnance_{$id_prescription}.pdf");
}
```

---

## Phase 5: Graphiques (1 jour)

### Objectif
Afficher statistiques visuelles au dashboard.

#### 5.1 Installer Chart.js ou ApexCharts
```bash
npm install apexcharts
# ou
npm install chart.js
```

#### 5.2 Créer endpoints JSON
Dans StatisticsController:
```php
public function patientByGender()
{
    $data = Patient::selectRaw('sexe, COUNT(*) as nombre')
        ->groupBy('sexe')
        ->get();
    
    return response()->json($data);
}
```

#### 5.3 Afficher graphiques
Dans dashboard.blade.php:
```blade
<div id="genderChart"></div>

<script>
    fetch('/api/statistics/gender')
        .then(r => r.json())
        .then(data => {
            // Initialiser graphique avec ApexCharts
        });
</script>
```

---

## Phase 6: Tests & Finitions (1-2 jours)

### Tests unitaires
```bash
php artisan make:test PatientTest
php artisan make:test ConsultationTest
```

### Tests feature
```bash
php artisan make:test DashboardTest --type=feature
```

### Styling Tailwind
- Améliorer CSS
- Responsive design
- Dark mode (optionnel)

### SEO & Performance
- Meta tags
- Compression images
- Lazy loading

---

## 📋 Checklist Globale

### Fase 1: Authentification
- [ ] Laravel Breeze installé
- [ ] AuthController créé
- [ ] Routes auth configurées
- [ ] Test connexion/déconnexion

### Phase 2: Controllers
- [ ] DashboardController (with statistics)
- [ ] PatientController (CRUD)
- [ ] ConsultationController
- [ ] PrescriptionController
- [ ] StatisticsController
- [ ] Routes intégrées

### Phase 3: Views
- [ ] Layout principal
- [ ] 8 pages Blade
- [ ] Formulaires validés
- [ ] Styles Tailwind

### Phase 4: PDF
- [ ] DomPDF installé
- [ ] Template PDF créé
- [ ] Méthode print() fonctionnelle

### Phase 5: Graphiques
- [ ] Chart.js/ApexCharts
- [ ] Endpoints JSON
- [ ] Dashboard avec statistiques

### Phase 6: Tests & Deploy
- [ ] Tests unitaires
- [ ] Tests feature
- [ ] Linting (pint/eslint)
- [ ] Déploiement préparé

---

## ⏱️ Temps Estimé

| Phase | Durée | Notes |
|-------|-------|-------|
| Phase 0 (Complété) | ✅ 4h | MLD + Migrations + Modèles |
| Phase 1 | 1-2j | Authentification |
| Phase 2 | 2-3j | 5 Controllers |
| Phase 3 | 2-3j | 8 Pages Blade |
| Phase 4 | 1j | PDF |
| Phase 5 | 1j | Graphiques |
| Phase 6 | 1-2j | Tests + Finitions |
| **TOTAL** | **~2 semaines** | En travail continu |

---

## 🎓 Ressources

### Documentation
- [MLD_ET_SCHEMA.md](MLD_ET_SCHEMA.md) - Architecture BD
- [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) - Exemples de code
- [REQUETES_UTILES.md](REQUETES_UTILES.md) - SQL/Eloquent
- [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Référence rapide

### Lien utiles
- [Laravel Documentation](https://laravel.com/docs)
- [Eloquent ORM](https://laravel.com/docs/eloquent)
- [Blade Templating](https://laravel.com/docs/blade)
- [Laravel Breeze](https://laravel.com/docs/starter-kits#breeze)
- [DomPDF](https://github.com/barryvdh/laravel-dompdf)
- [Tailwind CSS](https://tailwindcss.com)

---

## 💡 Tips

1. **Commits fréquents**: Commiter après chaque phase
2. **Tests en parallel**: Commencer tests pendant développement
3. **Seeders**: Tester avec `php artisan db:seed` régulièrement
4. **Git workflow**: Utiliser branches pour chaque phase
5. **Documentation**: Maintenir à jour pendant développement

---

## ✅ Validation de Chaque Phase

### Phase 1 Validée quand:
```bash
✓ php artisan serve
✓ Login page accessible
✓ Peut créer médecin en base
✓ Authentification fonctionne
```

### Phase 2 Validée quand:
```bash
✓ Tous les controllers existent
✓ Routes compilent sans erreur
✓ Base de données se remplit correctement
```

### Phase 3 Validée quand:
```bash
✓ Toutes les pages s'affichent
✓ Aucune erreur 404/500
✓ Formulaires soumettent sans erreur
```

### Phase 4 Validée quand:
```bash
✓ PDF génère sans erreur
✓ PDF imprimable (format correct)
✓ Contient toutes les infos
```

### Phase 5 Validée quand:
```bash
✓ Graphiques affichent données
✓ Stats correctes
✓ Responsive sur mobile
```

### Phase 6 Validée quand:
```bash
✓ Tests passent (>80% coverage)
✓ Lint sans erreur
✓ Prêt pour production
```

