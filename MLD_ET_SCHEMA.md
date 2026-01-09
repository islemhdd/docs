# Modèle Logique de Données (MLD) et Schéma de l'Application

## 1. MLD - Modèle Logique de Données

### Table medecins
```
(id_medecin : BIGINT PK AUTO_INCREMENT,
 nom : VARCHAR(100) NOT NULL,
 prenom : VARCHAR(100) NOT NULL,
 email : VARCHAR(150) NOT NULL UNIQUE,
 mot_de_passe : VARCHAR(255) NOT NULL,
 date_creation : TIMESTAMP DEFAULT CURRENT_TIMESTAMP)
```

### Table patients
```
(id_patient : BIGINT PK AUTO_INCREMENT,
 nom : VARCHAR(100) NOT NULL,
 prenom : VARCHAR(100) NOT NULL,
 date_naissance : DATE NOT NULL,
 sexe : ENUM('H','F') NOT NULL,
 telephone : VARCHAR(20) UNIQUE,
 date_creation : TIMESTAMP DEFAULT CURRENT_TIMESTAMP)
```

### Table consultations
```
(id_consultation : BIGINT PK AUTO_INCREMENT,
 id_patient : BIGINT NOT NULL FK REFERENCES patients(id_patient) ON DELETE CASCADE,
 id_medecin : BIGINT NOT NULL FK REFERENCES medecins(id_medecin),
 date_consultation : DATETIME DEFAULT CURRENT_TIMESTAMP,
 observations_generales : TEXT)
```

### Table symptomes
```
(id_symptome : BIGINT PK AUTO_INCREMENT,
 libelle : VARCHAR(150) NOT NULL UNIQUE)
```

### Table consultation_symptomes
```
(id_consultation : BIGINT FK REFERENCES consultations(id_consultation) ON DELETE CASCADE,
 id_symptome : BIGINT FK REFERENCES symptomes(id_symptome),
 commentaire : TEXT,
 PRIMARY KEY (id_consultation, id_symptome))
```

### Table maladies
```
(id_maladie : BIGINT PK AUTO_INCREMENT,
 nom_maladie : VARCHAR(150) NOT NULL UNIQUE,
 description : TEXT)
```

### Table consultation_maladies
```
(id_consultation : BIGINT FK REFERENCES consultations(id_consultation) ON DELETE CASCADE,
 id_maladie : BIGINT FK REFERENCES maladies(id_maladie),
 est_chronique : BOOLEAN DEFAULT FALSE,
 PRIMARY KEY (id_consultation, id_maladie))
```

### Table prescriptions
```
(id_prescription : BIGINT PK AUTO_INCREMENT,
 id_consultation : BIGINT NOT NULL FK REFERENCES consultations(id_consultation) ON DELETE CASCADE,
 date_prescription : DATETIME DEFAULT CURRENT_TIMESTAMP,
 recommandations_generales : TEXT)
```

### Table medicaments
```
(id_medicament : BIGINT PK AUTO_INCREMENT,
 nom_medicament : VARCHAR(150) NOT NULL UNIQUE,
 description : TEXT)
```

### Table prescription_medicaments
```
(id_prescription : BIGINT FK REFERENCES prescriptions(id_prescription) ON DELETE CASCADE,
 id_medicament : BIGINT FK REFERENCES medicaments(id_medicament),
 dosage : VARCHAR(100) NOT NULL,
 frequence : VARCHAR(100) NOT NULL,
 duree : VARCHAR(100) NOT NULL,
 PRIMARY KEY (id_prescription, id_medicament))
```

---

## 2. Relations du MLD

### Relations Principales
- **1 médecin** → **N consultations**
- **1 patient** → **N consultations**
- **1 consultation** → **N prescriptions**
- **1 consultation** → **N-N symptômes** (via consultation_symptomes)
- **1 consultation** → **N-N maladies** (via consultation_maladies)
- **1 prescription** → **N-N médicaments** (via prescription_medicaments)

### Normalization
- ✅ Toutes les relations N–N sont correctement normalisées
- ✅ Aucun attribut multivalué
- ✅ Dépendances fonctionnelles respectées
- ✅ Compatible 3NF / BCNF

---

## 3. Schéma de l'Application (Pages et Actions)

### Page 1: Connexion (Login)
**URL**: `/login`  
**Accès**: Public

#### Contenu
- Formulaire d'authentification avec email et mot de passe

#### Actions
- Authentifier le médecin
- Rediriger vers le Dashboard si succès
- Afficher erreur si échec

**Données traitées**:
- Validation email/mot de passe contre table `medecins`

---

### Page 2: Tableau de Bord (Dashboard)
**URL**: `/dashboard`  
**Accès**: Authentifié

#### Contenu
1. **Statistique 1**: Répartition des patients par sexe
   - Graphique en camembert ou barres
   - Source: Compter les patients par valeur de colonne `sexe`

2. **Statistique 2**: Répartition des patients par tranche d'âge
   - Tranches: 0-18, 19-35, 36-50, 51+
   - Source: Calculer l'âge depuis `date_naissance`

3. **Statistique 3**: Nombre de patients consultés par mois
   - Graphique linéaire ou barres
   - Source: Grouper `consultations` par mois de `date_consultation`

4. **Barre de recherche patient**
   - Champs: Nom, Prénom, Téléphone
   - Recherche rapide pour éviter duplications

#### Actions
- **Rechercher un patient existant**
  - Saisir critère de recherche
  - Afficher liste des résultats correspondant dans `patients`
  - Cliquer pour accéder au dossier patient

- **Créer un nouveau patient**
  - Bouton "Nouveau patient"
  - Redirection vers Page 3

---

### Page 3: Création d'un Nouveau Patient
**URL**: `/patients/create`  
**Accès**: Authentifié

#### Formulaire
```
- Nom (VARCHAR 100) *
- Prénom (VARCHAR 100) *
- Date de naissance (DATE) *
- Sexe (H/F) *
- Téléphone (VARCHAR 20)
- Symptômes initiaux (Multi-select)
- Maladies/Antécédents (Multi-select)
```

#### Actions
1. **Valider et enregistrer le patient**
   - Insérer dans table `patients`
   - Créer automatiquement **1ère consultation** dans `consultations`
   - Associer les symptômes choisis via `consultation_symptomes`
   - Associer les maladies choisies via `consultation_maladies`
   - Message de succès

2. **Redirection**
   - Vers Page 5 (Dossier Patient)

---

### Page 4: Historique des Prescriptions
**URL**: `/prescriptions/history/{id_patient}`  
**Accès**: Authentifié

#### Affichage
- **Liste chronologique** des prescriptions (par date décroissante)
  - Source: Requête `prescriptions` WHERE `id_consultation` IN (consultation.id_consultation de ce patient)
  - Colonnes: Date, Nombre de médicaments, Statut, Actions

#### Actions
1. **Visualiser une prescription**
   - Afficher détails complets (médicaments, dosages, durée, recommandations)

2. **Réimprimer une ordonnance**
   - Générer PDF de la prescription sélectionnée
   - Bouton Imprimer

---

### Page 5: Dossier Patient
**URL**: `/patients/{id_patient}`  
**Accès**: Authentifié

#### Affichage

**Section 1: Informations Personnelles**
```
- Nom, Prénom
- Date de naissance (avec calcul d'âge)
- Sexe
- Téléphone
- Date de création du dossier
```

**Section 2: Historique des Consultations**
- Liste des consultations (date, médecin, observations)
- Cliquer pour voir détails

**Section 3: Historique des Symptômes**
- Tous les symptômes observés lors de consultations précédentes
- Fréquence d'apparition

**Section 4: Historique des Maladies**
- Toutes les maladies diagnostiquées
- Indicateur "Chronique" si applicable
- Date de diagnostic

**Section 5: Liste Complète des Prescriptions**
- Toutes les prescriptions antérieures (avec dates)
- Lien "Détails" et "Imprimer"

#### Actions
1. **Ajouter une nouvelle consultation**
   - Bouton "Nouvelle consultation"
   - Redirection vers Page 6

2. **Accéder à l'historique des prescriptions**
   - Bouton "Voir toutes les prescriptions"
   - Redirection vers Page 4

3. **Créer une nouvelle prescription**
   - Bouton "Nouvelle prescription"
   - Redirection vers Page 7

---

### Page 6: Nouvelle Consultation
**URL**: `/consultations/create/{id_patient}`  
**Accès**: Authentifié

#### Formulaire
```
- Symptômes observés (Multi-select avec commentaires optionnels)
- Maladies détectées/suivies (Multi-select avec indicateur "Chronique")
- Observations générales (TEXT AREA)
```

#### Données
- **id_patient**: Passé en URL
- **id_medecin**: Utilisateur connecté
- **date_consultation**: Générée automatiquement (CURRENT_TIMESTAMP)

#### Actions
1. **Enregistrer la consultation**
   - Créer entrée dans `consultations`
   - Associer symptômes via `consultation_symptomes`
   - Associer maladies via `consultation_maladies`
   - Message de confirmation

2. **Passer à la prescription**
   - Bouton "Créer une ordonnance"
   - Redirection vers Page 7 avec `id_consultation` nouvellement créée

---

### Page 7: Création/Édition Prescription Médicale
**URL**: `/prescriptions/create/{id_consultation}`  
**Accès**: Authentifié

#### Contenu (Pré-rempli)
```
En-tête (non-éditables):
- Données patient (nom, prénom, date naiss., sexe)
- Données consultation (date, observations)
```

#### Formulaire (Partie Prescription)
```
Pour chaque médicament ajouté:
  - Médicament (SELECT from medicaments)
  - Dosage (VARCHAR 100)
  - Fréquence (VARCHAR 100) ex: "2 fois par jour"
  - Durée (VARCHAR 100) ex: "10 jours"

- Recommandations générales (TEXT AREA)
```

#### Actions
1. **Ajouter un médicament à la prescription**
   - Ajouter ligne dynamique au formulaire
   - Auto-complétion depuis table `medicaments`

2. **Supprimer un médicament**
   - Retirer la ligne du formulaire

3. **Enregistrer la prescription**
   - Créer entrée dans `prescriptions`
   - Créer associations dans `prescription_medicaments` (pour chaque médicament)
   - Message de succès

4. **Générer le document PDF**
   - Créer ordonnance imprimable avec:
     - Détails patient
     - Observation consultation
     - Liste des médicaments avec dosage/fréquence/durée
     - Recommandations
     - Date et signature du médecin

5. **Imprimer l'ordonnance**
   - Envoyer au navigateur ou télécharger PDF

6. **Retour au dossier patient**
   - Lien après succès

---

## 4. Flux Logique Global

### Scénario 1: Patient Existant
```
Connexion
  ↓
Dashboard
  ↓
Rechercher patient (existant)
  ↓
Dossier Patient
  ↓
Nouvelle consultation (Page 6)
  ↓
Créer prescription (Page 7)
  ↓
Imprimer ordonnance
```

### Scénario 2: Nouveau Patient
```
Connexion
  ↓
Dashboard
  ↓
Créer nouveau patient (Page 3)
  ↓
Dossier Patient
  ↓
Nouvelle consultation (Page 6)
  ↓
Créer prescription (Page 7)
  ↓
Imprimer ordonnance
```

---

## 5. Modèles Eloquent (Laravel)

Tous les modèles sont configurés dans `app/Models/`:
- `Medecin.php` - Relations: `consultations()`
- `Patient.php` - Relations: `consultations()`
- `Consultation.php` - Relations: `patient()`, `medecin()`, `symptomes()`, `maladies()`, `prescriptions()`
- `Symptome.php` - Relations: `consultations()`
- `Maladie.php` - Relations: `consultations()`
- `Prescription.php` - Relations: `consultation()`, `medicaments()`
- `Medicament.php` - Relations: `prescriptions()`

### Relations Many-to-Many avec Pivot
- **Consultation-Symptome**: withPivot('commentaire')
- **Consultation-Maladie**: withPivot('est_chronique')
- **Prescription-Medicament**: withPivot('dosage', 'frequence', 'duree')

---

## 6. Statut de l'Implémentation

### ✅ Complété
- [x] Migrations Laravel créées et configurées
- [x] Modèles Eloquent avec relations
- [x] MLD documenté
- [x] Schéma des pages défini
- [x] Flux utilisateur mappé

### ⏳ À Faire
- [ ] Controllers (7 controllers pour les 7 pages)
- [ ] Views/Templates (pages Blade ou React)
- [ ] Routes web.php
- [ ] Authentification (Breeze/Sanctum)
- [ ] Seeders pour données initiales
- [ ] Génération PDF (mPDF ou DomPDF)
- [ ] Tests unitaires
- [ ] Frontend (Tailwind CSS déjà installé)

