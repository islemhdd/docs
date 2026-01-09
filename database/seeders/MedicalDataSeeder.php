<?php

namespace Database\Seeders;

use App\Models\Medicament;
use App\Models\Symptome;
use App\Models\Maladie;
use Illuminate\Database\Seeder;

class MedicalDataSeeder extends Seeder
{
    /**
     * Run the database seeders.
     */
    public function run(): void
    {
        // Ajouter les symptômes courants
        $symptomes = [
            'Toux',
            'Fièvre',
            'Mal de tête',
            'Mal de gorge',
            'Fatigue',
            'Nausée',
            'Vomissement',
            'Diarrhée',
            'Constipation',
            'Douleur abdominale',
            'Éruption cutanée',
            'Démangeaisons',
            'Vertiges',
            'Essoufflement',
            'Douleur articulaire',
            'Douleur musculaire',
            'Perte d\'appétit',
            'Insomnie',
            'Anxiété',
            'Dépression',
        ];

        foreach ($symptomes as $libelle) {
            Symptome::firstOrCreate(['libelle' => $libelle]);
        }

        // Ajouter les maladies courantes
        $maladies = [
            ['nom_maladie' => 'Grippe', 'description' => 'Infection virale saisonnière'],
            ['nom_maladie' => 'Rhume', 'description' => 'Infection virale des voies respiratoires'],
            ['nom_maladie' => 'Bronchite', 'description' => 'Inflammation des bronches'],
            ['nom_maladie' => 'Pneumonie', 'description' => 'Infection pulmonaire'],
            ['nom_maladie' => 'Angine', 'description' => 'Inflammation de la gorge'],
            ['nom_maladie' => 'Otite', 'description' => 'Inflammation de l\'oreille'],
            ['nom_maladie' => 'Gastro-entérite', 'description' => 'Infection du tube digestif'],
            ['nom_maladie' => 'Allergie', 'description' => 'Réaction immunitaire excessive'],
            ['nom_maladie' => 'Asthme', 'description' => 'Maladie pulmonaire chronique'],
            ['nom_maladie' => 'Diabète', 'description' => 'Trouble métabolique du glucose'],
            ['nom_maladie' => 'Hypertension', 'description' => 'Tension artérielle élevée'],
            ['nom_maladie' => 'Hypercholestérolémie', 'description' => 'Taux de cholestérol élevé'],
            ['nom_maladie' => 'Migraine', 'description' => 'Mal de tête intense'],
            ['nom_maladie' => 'Dépression', 'description' => 'Trouble mental affectif'],
            ['nom_maladie' => 'Anxiété', 'description' => 'Trouble anxieux'],
        ];

        foreach ($maladies as $maladie) {
            Maladie::firstOrCreate(
                ['nom_maladie' => $maladie['nom_maladie']],
                ['description' => $maladie['description']]
            );
        }

        // Ajouter les médicaments courants
        $medicaments = [
            ['nom_medicament' => 'Paracétamol', 'description' => 'Antalgique et antipyrétique'],
            ['nom_medicament' => 'Ibuprofène', 'description' => 'Anti-inflammatoire non stéroïdien'],
            ['nom_medicament' => 'Aspirine', 'description' => 'Antalgique et anti-inflammatoire'],
            ['nom_medicament' => 'Amoxicilline', 'description' => 'Antibiotique bêta-lactame'],
            ['nom_medicament' => 'Azithromycine', 'description' => 'Antibiotique macrolide'],
            ['nom_medicament' => 'Cefotaxime', 'description' => 'Céphalosporine de 3e génération'],
            ['nom_medicament' => 'Oméprazole', 'description' => 'Inhibiteur de la pompe à protons'],
            ['nom_medicament' => 'Métformine', 'description' => 'Antidiabétique oral'],
            ['nom_medicament' => 'Atorvastatine', 'description' => 'Statine pour le cholestérol'],
            ['nom_medicament' => 'Lisinopril', 'description' => 'Inhibiteur ACE pour l\'hypertension'],
            ['nom_medicament' => 'Losartan', 'description' => 'Antagoniste des récepteurs AT1'],
            ['nom_medicament' => 'Salbutamol', 'description' => 'Bronchodilatateur'],
            ['nom_medicament' => 'Diphenhydramine', 'description' => 'Antihistaminique H1'],
            ['nom_medicament' => 'Ranitidine', 'description' => 'Antagoniste H2'],
            ['nom_medicament' => 'Fluoxétine', 'description' => 'Inhibiteur de recapture de la sérotonine'],
            ['nom_medicament' => 'Sertraline', 'description' => 'ISRS pour la dépression'],
            ['nom_medicament' => 'Alprazolam', 'description' => 'Benzodiazépine contre l\'anxiété'],
            ['nom_medicament' => 'Prednisone', 'description' => 'Corticostéroïde systémique'],
            ['nom_medicament' => 'Dexaméthasone', 'description' => 'Corticostéroïde puissant'],
            ['nom_medicament' => 'Codéine', 'description' => 'Antitussif opioïde'],
        ];

        foreach ($medicaments as $medicament) {
            Medicament::firstOrCreate(
                ['nom_medicament' => $medicament['nom_medicament']],
                ['description' => $medicament['description']]
            );
        }

        $this->command->info('✅ Données médicales (symptômes, maladies, médicaments) créées avec succès!');
    }
}
