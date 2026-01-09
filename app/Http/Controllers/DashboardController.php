<?php

namespace App\Http\Controllers;

use App\Models\Patient;
use App\Models\Consultation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        // Stats par sexe
        $patientsByGender = Patient::selectRaw('sexe, COUNT(*) as count')
            ->groupBy('sexe')
            ->get()
            ->mapWithKeys(fn($item) => [$item->sexe => $item->count]);

        // Stats par tranche d'âge
        $patientsByAge = DB::table('patients')
            ->selectRaw("
                CASE 
                    WHEN TIMESTAMPDIFF(YEAR, date_naissance, CURDATE()) < 18 THEN '0-17'
                    WHEN TIMESTAMPDIFF(YEAR, date_naissance, CURDATE()) < 36 THEN '18-35'
                    WHEN TIMESTAMPDIFF(YEAR, date_naissance, CURDATE()) < 51 THEN '36-50'
                    ELSE '51+'
                END as age_group,
                COUNT(*) as count
            ")
            ->groupBy('age_group')
            ->get()
            ->mapWithKeys(fn($item) => [$item->age_group => $item->count]);

        // Stats consultations par mois (6 derniers mois)
        $consultationsByMonth = Consultation::selectRaw(
                "DATE_FORMAT(date_consultation, '%Y-%m') as month, COUNT(*) as count"
            )
            ->where('date_consultation', '>=', now()->subMonths(6))
            ->groupBy('month')
            ->orderBy('month')
            ->get()
            ->mapWithKeys(fn($item) => [$item->month => $item->count]);

        // Total stats
        $totalPatients = Patient::count();
        $totalConsultations = Consultation::count();
        $todayConsultations = Consultation::whereDate('date_consultation', today())->count();

        // Recherche patient
        $searchQuery = $request->input('search');
        $patients = [];
        if ($searchQuery) {
            $patients = Patient::where('nom', 'LIKE', "%{$searchQuery}%")
                ->orWhere('prenom', 'LIKE', "%{$searchQuery}%")
                ->orWhere('telephone', 'LIKE', "%{$searchQuery}%")
                ->limit(10)
                ->get();
        }

        // Derniers patients consultés
        $recentPatients = Patient::with(['consultations' => function($q) {
                $q->latest('date_consultation')->limit(1);
            }])
            ->whereHas('consultations')
            ->orderByDesc(
                Consultation::select('date_consultation')
                    ->whereColumn('id_patient', 'patients.id_patient')
                    ->latest('date_consultation')
                    ->limit(1)
            )
            ->limit(5)
            ->get();

        return Inertia::render('Dashboard', [
            'stats' => [
                'byGender' => $patientsByGender,
                'byAge' => $patientsByAge,
                'byMonth' => $consultationsByMonth,
                'totalPatients' => $totalPatients,
                'totalConsultations' => $totalConsultations,
                'todayConsultations' => $todayConsultations,
            ],
            'searchResults' => $patients,
            'searchQuery' => $searchQuery,
            'recentPatients' => $recentPatients,
        ]);
    }
}
