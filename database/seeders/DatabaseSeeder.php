<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Charger les données médicales
        $this->call(MedicalDataSeeder::class);
        
        // Créer un médecin dans la table medecins
        $medecinId = DB::table('medecins')->insertGetId([
            'nom' => 'Dupont',
            'prenom' => 'Martin',
            'email' => 'medecin@test.com',
            'mot_de_passe' => bcrypt('password'),
            'date_creation' => now(),
        ]);
        
        // Créer un utilisateur lié au médecin
        User::firstOrCreate(
            ['email' => 'medecin@test.com'],
            [
                'name' => 'Dr. Martin Dupont',
                'username' => 'dr.dupont',
                'password' => bcrypt('password'),
                'id_medecin' => $medecinId,
            ]
        );
    }
}
