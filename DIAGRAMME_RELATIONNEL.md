# Diagramme Relationnel - Modèle de Données Médical

## Vue d'Ensemble de la Structure

```
┌─────────────────────────────────────────────────────────────────────┐
│                    SYSTÈME DE GESTION MÉDICALE                       │
└─────────────────────────────────────────────────────────────────────┘

                           ┌──────────────┐
                           │   MEDECINS   │
                           ├──────────────┤
                           │ id_medecin*  │
                           │ nom          │
                           │ prenom       │
                           │ email        │
                           │ mot_de_passe │
                           └──────────────┘
                                  │
                                  │ 1─────N
                                  │
                    ┌─────────────────────────┐
                    │    CONSULTATIONS        │
                    ├─────────────────────────┤
                    │ id_consultation*        │
                    │ id_patient (FK)         │
                    │ id_medecin (FK)         │
                    │ date_consultation       │
                    │ observations_generales  │
                    └─────────────────────────┘
                             │        │
                         1───┴─┬──┬───┘
                               │  │
                        N─┬──┬─┴──┴─┬──┬─N
                          │  │     │  │
            ┌──────────────┴──┘     └──┴──────────────┐
            │                                         │
    ┌───────────────────┐              ┌──────────────────┐
    │  CONSULTATIONS    │              │   CONSULTATIONS  │
    │   _SYMPTOMES      │              │    _MALADIES     │
    ├───────────────────┤              ├──────────────────┤
    │ id_consultation   │              │ id_consultation  │
    │ id_symptome       │              │ id_maladie       │
    │ commentaire       │              │ est_chronique    │
    │ (PK composée)     │              │ (PK composée)    │
    └───────────────────┘              └──────────────────┘
            │                                    │
            │ N───────────1                      │ N───────────1
            │                                    │
    ┌───────────────┐                  ┌────────────────┐
    │   SYMPTOMES   │                  │   MALADIES     │
    ├───────────────┤                  ├────────────────┤
    │ id_symptome*  │                  │ id_maladie*    │
    │ libelle       │                  │ nom_maladie    │
    └───────────────┘                  │ description    │
                                       └────────────────┘
```

## Relations Détaillées

```
┌──────────────┐
│   PATIENTS   │  ◄──────────── 1 patient
├──────────────┤
│ id_patient*  │
│ nom          │        N consultations ──────────────┐
│ prenom       │                                      │
│ date_naiss   │                            ┌─────────────────────────┐
│ sexe         │                            │    CONSULTATIONS        │
│ telephone    │                            ├─────────────────────────┤
└──────────────┘                            │ id_consultation*        │
       ▲                                    │ id_patient (FK)         │
       │                                    │ id_medecin (FK)         │
       │ 1 ◄──────────────────────────────  │ date_consultation       │
       │                                    │ observations_generales  │
       │ N prescriptions                    └─────────────────────────┘
       │                                            │
       └────────────────────────────────────────────┤
                                                    │
                                    1 consultation
                                           │
                                           ▼
                            ┌──────────────────────────┐
                            │    PRESCRIPTIONS         │
                            ├──────────────────────────┤
                            │ id_prescription*         │
                            │ id_consultation (FK)     │
                            │ date_prescription        │
                            │ recommandations_générales│
                            └──────────────────────────┘
                                        │
                                        │ 1─────N
                                        │
                        ┌───────────────────────────────┐
                        │ PRESCRIPTION_MEDICAMENTS      │
                        ├───────────────────────────────┤
                        │ id_prescription (FK)          │
                        │ id_medicament (FK)            │
                        │ dosage                        │
                        │ frequence                     │
                        │ duree                         │
                        │ (PK composée)                 │
                        └───────────────────────────────┘
                                        │
                                        │ N───────────1
                                        │
                                ┌───────────────┐
                                │  MEDICAMENTS  │
                                ├───────────────┤
                                │ id_medicament*│
                                │ nom_medicament│
                                │ description   │
                                └───────────────┘
```

## Cas d'Usage: Flux Complet

### Scénario 1: Nouveau Patient

```
Patient arrive
    │
    ▼
DASHBOARD (médecin connecté)
    │
    ▼
"Nouveau patient" → PAGE CRÉATION
    │
    ├─ Remplir: nom, prénom, date_naiss, sexe, tel
    ├─ Sélectionner: symptômes + maladies initiales
    ▼
ENREGISTREMENT → INSERT dans PATIENTS
    │
    ├─ Crée automatiquement 1ère CONSULTATION
    ├─ Lie symptômes via CONSULTATION_SYMPTOMES
    ├─ Lie maladies via CONSULTATION_MALADIES
    │
    ▼
PAGE CONSULTATION
    │
    ├─ Ajouter observation générale
    ├─ Ajouter symptômes observés
    ├─ Ajouter maladies détectées
    │
    ▼
PAGE PRESCRIPTION
    │
    ├─ Sélectionner médicaments
    ├─ Remplir: dosage, fréquence, durée
    ├─ Ajouter recommandations générales
    │
    ▼
ENREGISTREMENT → INSERT dans PRESCRIPTIONS
    │
    ├─ Crée lignes dans PRESCRIPTION_MEDICAMENTS
    │
    ▼
GÉNÉRATION PDF → Imprimer
```

### Scénario 2: Patient Existant

```
Patient existant revient
    │
    ▼
DASHBOARD (médecin connecté)
    │
    ├─ Barre recherche: "Dupont" ou "06 12 34 56 78"
    │
    ▼
RÉSULTATS RECHERCHE
    │
    ├─ Cliquer sur patient
    │
    ▼
DOSSIER PATIENT (Page 5)
    │
    ├─ Infos personnelles
    ├─ Consulter historique consultations
    ├─ Consulter historique symptômes
    ├─ Consulter historique maladies
    ├─ Consulter prescriptions antérieures
    │
    ▼
NOUVELLE CONSULTATION (Page 6)
    │
    └─── Même flux que scénario 1 (à partir de PAGE CONSULTATION)
```

## Règles de Normalisation

### ✅ Respect 3NF/BCNF

**1. Forme Normale 1NF (Pas d'attributs multivalués)**
- ✅ Tables `consultation_symptomes` et `consultation_maladies` séparent les symptômes/maladies
- ✅ Chaque cellule contient une valeur atomique

**2. Forme Normale 2NF (Pas de dépendance partielle)**
- ✅ Toutes les clés étrangères sont liées à la clé primaire complète
- ✅ Les clés composées (PK) relient complètement aux attributs non-clés

**3. Forme Normale 3NF (Pas de dépendance transitive)**
- ✅ Pas de colonne qui dépend d'une autre colonne non-clé
- ✅ Chaque attribut dépend directement de la clé primaire

### Intégrité Référentielle

```
medecins (1) ──┬── (N) consultations
               │      • DELETE: Pas de cascade (le médecin reste en BD)
               │      • UPDATE: Cascade
               │
patients (1) ──┬── (N) consultations
               │      • DELETE: Cascade (suppression dossier patient)
               │      • UPDATE: Cascade

consultations (1) ──┬── (N) consultation_symptomes
                    │      • DELETE: Cascade (suppression consultation)
                    │
                    ├── (N) consultation_maladies
                    │      • DELETE: Cascade (suppression consultation)
                    │
                    └── (N) prescriptions
                           • DELETE: Cascade (suppression consultation)

prescriptions (1) ──┬── (N) prescription_medicaments
                    │      • DELETE: Cascade (suppression prescription)
                    │
                    └── (1) consultations
                           • DELETE: Cascade remontant
```

## Cardinalités des Différentes Relations

| Relation | Cardinalité | Type | Table d'Assoc. |
|----------|-------------|------|----------------|
| Médecin - Consultation | 1 - N | 1 médecin pour N consultations | Non |
| Patient - Consultation | 1 - N | 1 patient pour N consultations | Non |
| Consultation - Prescription | 1 - N | 1 consultation pour N ordonnances | Non |
| Consultation - Symptôme | N - N | M symptômes pour N consultations | `consultation_symptomes` |
| Consultation - Maladie | N - N | M maladies pour N consultations | `consultation_maladies` |
| Prescription - Médicament | N - N | M médicaments pour N ordonnances | `prescription_medicaments` |

## Partitionnement Logique des Données

```
TABLES MAÎTRE (données centrales)
├── medecins
├── patients
├── symptomes
├── maladies
└── medicaments

TABLES TRANSACTIONNELLES (enregistrements de consultation)
├── consultations (✓ clé étrangère vers medecins et patients)
└── prescriptions (✓ clé étrangère vers consultations)

TABLES ASSOCIATIVES (relations N-N)
├── consultation_symptomes
├── consultation_maladies
└── prescription_medicaments
```

## Points Clés de l'Architecture

1. **Séparation des responsabilités**: Chaque table a un rôle bien défini
2. **Traçabilité complète**: Toutes les consultations et prescriptions enregistrées
3. **Historique préservé**: Pas de suppression de données, seulement cascade pour suppressions logiques
4. **Flexibilité**: Tables de configuration (symptômes, maladies, médicaments) facilement extensibles
5. **Performance**: Indexes sur clés étrangères pour requêtes rapides

