# 📚 Référence Rapide - Architecture Complète

## 🎯 Fichiers Créés

### Migrations (10 fichiers)
```
database/migrations/
├── 2026_01_09_212446_create_medecins_table.php
├── 2026_01_09_212455_create_patients_table.php
├── 2026_01_09_212456_create_symptomes_table.php
├── 2026_01_09_212457_create_maladies_table.php
├── 2026_01_09_212458_create_medicaments_table.php
├── 2026_01_09_212459_create_consultations_table.php
├── 2026_01_09_212500_create_consultation_symptomes_table.php
├── 2026_01_09_212501_create_consultation_maladies_table.php
├── 2026_01_09_212501_create_prescriptions_table.php
└── 2026_01_09_212502_create_prescription_medicaments_table.php
```

### Modèles Eloquent (7 fichiers)
```
app/Models/
├── Medecin.php
├── Patient.php
├── Consultation.php
├── Symptome.php
├── Maladie.php
├── Prescription.php
└── Medicament.php
```

### Seeders (2 fichiers)
```
database/seeders/
├── DatabaseSeeder.php (modifié)
└── MedicalDataSeeder.php (créé)
```

### Documentation (5 fichiers)
```
├── MLD_ET_SCHEMA.md (MLD complet + Schéma des pages)
├── DIAGRAMME_RELATIONNEL.md (Diagramme ER + Relations)
├── IMPLEMENTATION_GUIDE.md (Controllers + Routes + Views)
├── REQUETES_UTILES.md (SQL + Eloquent + Exemples)
├── SETUP_STATUS.md (État du projet + Prochaines étapes)
└── QUICK_REFERENCE.md (ce fichier)
```

---

## 🗄️ Structure des Tables

### 📊 Vue d'Ensemble

| Table | Rôle | Clé Primaire | Clés Étrangères |
|-------|------|--------------|-----------------|
| `medecins` | Comptes médecins | `id_medecin` | - |
| `patients` | Fiches patients | `id_patient` | - |
| `symptomes` | Catalogue symptômes | `id_symptome` | - |
| `maladies` | Catalogue maladies | `id_maladie` | - |
| `medicaments` | Catalogue médicaments | `id_medicament` | - |
| `consultations` | Visites médicales | `id_consultation` | `id_patient`, `id_medecin` |
| `consultation_symptomes` | Lien N-N | `(id_consultation, id_symptome)` | - |
| `consultation_maladies` | Lien N-N | `(id_consultation, id_maladie)` | - |
| `prescriptions` | Ordonnances | `id_prescription` | `id_consultation` |
| `prescription_medicaments` | Lien N-N | `(id_prescription, id_medicament)` | - |

---

## 🔗 Relations Eloquent

### Medecin.php
```php
public function consultations() {
    return $this->hasMany(Consultation::class, 'id_medecin');
}
```

### Patient.php
```php
public function consultations() {
    return $this->hasMany(Consultation::class, 'id_patient');
}
```

### Consultation.php
```php
public function patient() { /* belongsTo Patient */ }
public function medecin() { /* belongsTo Medecin */ }
public function symptomes() { /* belongsToMany Symptome */ }
public function maladies() { /* belongsToMany Maladie */ }
public function prescriptions() { /* hasMany Prescription */ }
```

### Symptome.php
```php
public function consultations() {
    return $this->belongsToMany(Consultation::class, 'consultation_symptomes');
}
```

### Maladie.php
```php
public function consultations() {
    return $this->belongsToMany(Consultation::class, 'consultation_maladies');
}
```

### Prescription.php
```php
public function consultation() { /* belongsTo Consultation */ }
public function medicaments() { /* belongsToMany Medicament */ }
```

### Medicament.php
```php
public function prescriptions() {
    return $this->belongsToMany(Prescription::class, 'prescription_medicaments');
}
```

---

## 📄 Pages de l'Application

```
1. LOGIN                    (Authentification)
   ↓
2. DASHBOARD                (Statistiques + Recherche)
   ├─ Répartition patients par sexe
   ├─ Répartition patients par âge
   ├─ Consultations par mois
   ├─ Barre de recherche
   └─ Bouton "Nouveau patient"
   ↓
┌─ 3. CRÉATION PATIENT      (Nouveau patient)
│  ├─ Formulaire (nom, prénom, date_naiss, sexe, tel)
│  ├─ Sélection symptômes/maladies
│  └─ Crée consultation initiale
│  ↓
│  └─ 4. DOSSIER PATIENT    (Affichage patient)
│     ├─ Infos personnelles
│     ├─ Historique consultations
│     ├─ Historique symptômes
│     ├─ Historique maladies
│     └─ Prescriptions antérieures
│
└─ RECHERCHE PATIENT        (Patient existant trouvé)
   ↓
   └─ 5. DOSSIER PATIENT    (Affichage patient)
      ↓
      └─ 6. NOUVELLE CONSULTATION
         ├─ Symptômes observés
         ├─ Maladies détectées
         └─ Observations générales
         ↓
         └─ 7. CRÉATION PRESCRIPTION
            ├─ Ajouter médicaments
            ├─ Dosage, fréquence, durée
            └─ Recommandations
            ↓
            ├─ Enregistrer
            └─ Générer PDF → Imprimer

8. HISTORIQUE PRESCRIPTIONS
   ├─ Liste des prescriptions
   └─ Voir détails / Réimprimer
```

---

## 🚀 Commandes Utiles

### Setup Initial
```bash
# Exécuter migrations
php artisan migrate

# Exécuter seeders (données initiales)
php artisan db:seed

# Ou tout en une commande
php artisan migrate:fresh --seed
```

### Développement
```bash
# Serveur local
php artisan serve

# Vérifier syntaxe
php artisan tinker

# Lister routes
php artisan route:list

# Générer clés
php artisan key:generate
```

### Debugging
```bash
# Accéder à la console interactive
php artisan tinker

# Tester modèles
>>> $patient = Patient::first();
>>> $patient->consultations()->count();
>>> $patient->load('consultations.symptomes');
```

---

## 📋 Checklist d'Implémentation

### ✅ Complété (Phase 0)
- [x] Migrations créées (10 tables)
- [x] Modèles Eloquent créés (7 modèles)
- [x] Relations configurées (hasMany, belongsTo, belongsToMany)
- [x] Seeders préparés
- [x] Documentation complète

### ⏳ À Faire (Phase 1)
- [ ] Authentification (Laravel Breeze)
- [ ] AuthController
- [ ] Routes auth

### ⏳ À Faire (Phase 2)
- [ ] DashboardController
- [ ] PatientController
- [ ] ConsultationController
- [ ] PrescriptionController
- [ ] StatisticsController

### ⏳ À Faire (Phase 3)
- [ ] Views (7 pages)
- [ ] Tailwind styling
- [ ] JavaScript interactif

### ⏳ À Faire (Phase 4)
- [ ] PDF generation (DomPDF)
- [ ] Tests
- [ ] Déploiement

---

## 🎨 Attributs des Tables

### medecins
- `id_medecin` BIGINT PK AUTO_INCREMENT
- `nom` VARCHAR(100) NOT NULL
- `prenom` VARCHAR(100) NOT NULL
- `email` VARCHAR(150) NOT NULL UNIQUE
- `mot_de_passe` VARCHAR(255) NOT NULL
- `date_creation` TIMESTAMP DEFAULT CURRENT_TIMESTAMP

### patients
- `id_patient` BIGINT PK AUTO_INCREMENT
- `nom` VARCHAR(100) NOT NULL
- `prenom` VARCHAR(100) NOT NULL
- `date_naissance` DATE NOT NULL
- `sexe` ENUM('H','F') NOT NULL
- `telephone` VARCHAR(20) UNIQUE
- `date_creation` TIMESTAMP DEFAULT CURRENT_TIMESTAMP

### consultations
- `id_consultation` BIGINT PK AUTO_INCREMENT
- `id_patient` BIGINT NOT NULL FK
- `id_medecin` BIGINT NOT NULL FK
- `date_consultation` DATETIME DEFAULT CURRENT_TIMESTAMP
- `observations_generales` TEXT

### symptomes
- `id_symptome` BIGINT PK AUTO_INCREMENT
- `libelle` VARCHAR(150) NOT NULL UNIQUE

### consultation_symptomes
- `id_consultation` BIGINT FK (PK composée)
- `id_symptome` BIGINT FK (PK composée)
- `commentaire` TEXT

### maladies
- `id_maladie` BIGINT PK AUTO_INCREMENT
- `nom_maladie` VARCHAR(150) NOT NULL UNIQUE
- `description` TEXT

### consultation_maladies
- `id_consultation` BIGINT FK (PK composée)
- `id_maladie` BIGINT FK (PK composée)
- `est_chronique` BOOLEAN DEFAULT FALSE

### prescriptions
- `id_prescription` BIGINT PK AUTO_INCREMENT
- `id_consultation` BIGINT NOT NULL FK
- `date_prescription` DATETIME DEFAULT CURRENT_TIMESTAMP
- `recommandations_generales` TEXT

### medicaments
- `id_medicament` BIGINT PK AUTO_INCREMENT
- `nom_medicament` VARCHAR(150) NOT NULL UNIQUE
- `description` TEXT

### prescription_medicaments
- `id_prescription` BIGINT FK (PK composée)
- `id_medicament` BIGINT FK (PK composée)
- `dosage` VARCHAR(100) NOT NULL
- `frequence` VARCHAR(100) NOT NULL
- `duree` VARCHAR(100) NOT NULL

---

## 📚 Données de Seed

### Symptômes (20)
Toux, Fièvre, Mal de tête, Mal de gorge, Fatigue, Nausée, Vomissement, Diarrhée, Constipation, Douleur abdominale, Éruption cutanée, Démangeaisons, Vertiges, Essoufflement, Douleur articulaire, Douleur musculaire, Perte d'appétit, Insomnie, Anxiété, Dépression

### Maladies (15)
Grippe, Rhume, Bronchite, Pneumonie, Angine, Otite, Gastro-entérite, Allergie, Asthme, Diabète, Hypertension, Hypercholestérolémie, Migraine, Dépression, Anxiété

### Médicaments (20)
Paracétamol, Ibuprofène, Aspirine, Amoxicilline, Azithromycine, Cefotaxime, Oméprazole, Métformine, Atorvastatine, Lisinopril, Losartan, Salbutamol, Diphenhydramine, Ranitidine, Fluoxétine, Sertraline, Alprazolam, Prednisone, Dexaméthasone, Codéine

---

## 🔗 Ressources

### Documentation Générale
- [MLD_ET_SCHEMA.md](MLD_ET_SCHEMA.md) - Architecture complète
- [DIAGRAMME_RELATIONNEL.md](DIAGRAMME_RELATIONNEL.md) - Diagrammes ER
- [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) - Code à écrire
- [REQUETES_UTILES.md](REQUETES_UTILES.md) - SQL + Eloquent

### Configuration
- `.env` - Base de données (MySQL)
- `config/database.php` - Configuration DB
- `config/app.php` - Configuration app

### Code Source
- `app/Models/` - Modèles Eloquent
- `database/migrations/` - Migrations
- `database/seeders/` - Seeders

---

## ⚡ Tips & Tricks

### Accéder aux données en Relations
```php
// Charger avec relations
$patient = Patient::with('consultations.symptomes')->first();

// Accéder aux données
$patient->consultations; // Collection de consultations
$patient->consultations[0]->symptomes; // Symptômes 1ère consultation

// Compter
$patient->consultations()->count();
```

### Créer avec Relations
```php
// Créer et attacher
$consultation->symptomes()->attach([1, 2, 3], ['commentaire' => 'test']);

// Ou créer d'abord
$symptome = Symptome::create(['libelle' => 'Nouveau symptôme']);
$consultation->symptomes()->attach($symptome);
```

### Filtrer et Chercher
```php
// Chercher
Patient::where('nom', 'LIKE', '%Dupont%')->get();

// Avec relation
Patient::whereHas('consultations', function ($q) {
    $q->where('date_consultation', '>=', now()->subMonths(3));
})->get();

// Compter
Patient::count();
Consultation::where('id_patient', 1)->count();
```

---

## 🎓 Niveau de Complétude

```
████████████████████░░░░░░░░░░░░░░░░░░░░ 50%

Terminé (50%):
✅ MLD et Architecture BD
✅ Migrations et Modèles
✅ Relations Eloquent
✅ Seeders de données
✅ Documentation complète

À Faire (50%):
⏳ Authentification
⏳ Controllers (7)
⏳ Routes (15+)
⏳ Views (8)
⏳ Tests
⏳ PDF + Frontend
```

---

## 📞 Support Rapide

**Q: Comment exécuter les migrations?**
A: `php artisan migrate`

**Q: Comment ajouter des données initiales?**
A: `php artisan db:seed`

**Q: Comment tester les modèles?**
A: `php artisan tinker` puis `Patient::first()`

**Q: Où mettre le code des controllers?**
A: `app/Http/Controllers/`

**Q: Où mettre les routes?**
A: `routes/web.php`

**Q: Où mettre les views?**
A: `resources/views/`

