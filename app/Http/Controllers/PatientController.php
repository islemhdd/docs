<?php

namespace App\Http\Controllers;

use App\Models\Patient;
use App\Models\Consultation;
use App\Models\Symptome;
use App\Models\Maladie;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class PatientController extends Controller
{
    public function index(Request $request)
    {
        $query = Patient::query();

        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('nom', 'LIKE', "%{$search}%")
                  ->orWhere('prenom', 'LIKE', "%{$search}%")
                  ->orWhere('telephone', 'LIKE', "%{$search}%");
            });
        }

        $patients = $query->withCount('consultations')
            ->orderBy('date_creation', 'desc')
            ->paginate(15);

        return Inertia::render('Patients/Index', [
            'patients' => $patients,
            'filters' => $request->only('search'),
        ]);
    }

    public function create()
    {
        $symptomes = Symptome::orderBy('libelle')->get();
        $maladies = Maladie::orderBy('nom_maladie')->get();

        return Inertia::render('Patients/Create', [
            'symptomes' => $symptomes,
            'maladies' => $maladies,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:100',
            'prenom' => 'required|string|max:100',
            'date_naissance' => 'required|date|before:today',
            'sexe' => 'required|in:H,F',
            'telephone' => 'nullable|string|max:20',
            'symptomes' => 'nullable|array',
            'symptomes.*' => 'exists:symptomes,id_symptome',
            'maladies' => 'nullable|array',
            'maladies.*' => 'exists:maladies,id_maladie',
            'observations' => 'nullable|string',
        ]);

        // Vérifier si patient existe déjà
        $exists = Patient::where('nom', $validated['nom'])
            ->where('prenom', $validated['prenom'])
            ->where('date_naissance', $validated['date_naissance'])
            ->exists();

        if ($exists) {
            return back()->withErrors(['duplicate' => 'Ce patient existe déjà dans la base de données.']);
        }

        $patient = Patient::create([
            'nom' => $validated['nom'],
            'prenom' => $validated['prenom'],
            'date_naissance' => $validated['date_naissance'],
            'sexe' => $validated['sexe'],
            'telephone' => $validated['telephone'],
        ]);

        // Créer la première consultation
        if (!empty($validated['symptomes']) || !empty($validated['maladies']) || !empty($validated['observations'])) {
            $consultation = Consultation::create([
                'id_patient' => $patient->id_patient,
                'id_medecin' => Auth::user()->id_medecin,
                'observations_generales' => $validated['observations'] ?? null,
            ]);

            if (!empty($validated['symptomes'])) {
                $consultation->symptomes()->attach($validated['symptomes']);
            }

            if (!empty($validated['maladies'])) {
                $consultation->maladies()->attach($validated['maladies']);
            }
        }

        return redirect()->route('patients.show', $patient->id_patient)
            ->with('success', 'Patient créé avec succès.');
    }

    public function show(string $id)
    {
        $patient = Patient::with([
            'consultations' => function($q) {
                $q->with(['medecin', 'symptomes', 'maladies', 'prescriptions.medicaments'])
                  ->orderBy('date_consultation', 'desc');
            }
        ])->findOrFail($id);

        // Calculer l'âge
        $age = now()->diffInYears($patient->date_naissance);

        // Historique des symptômes uniques
        $allSymptomes = $patient->consultations
            ->pluck('symptomes')
            ->flatten()
            ->unique('id_symptome')
            ->values();

        // Historique des maladies uniques
        $allMaladies = $patient->consultations
            ->pluck('maladies')
            ->flatten()
            ->unique('id_maladie')
            ->values();

        return Inertia::render('Patients/Show', [
            'patient' => $patient,
            'age' => $age,
            'allSymptomes' => $allSymptomes,
            'allMaladies' => $allMaladies,
        ]);
    }

    public function edit(string $id)
    {
        $patient = Patient::findOrFail($id);

        return Inertia::render('Patients/Edit', [
            'patient' => $patient,
        ]);
    }

    public function update(Request $request, string $id)
    {
        $patient = Patient::findOrFail($id);

        $validated = $request->validate([
            'nom' => 'required|string|max:100',
            'prenom' => 'required|string|max:100',
            'date_naissance' => 'required|date|before:today',
            'sexe' => 'required|in:H,F',
            'telephone' => 'nullable|string|max:20',
        ]);

        $patient->update($validated);

        return redirect()->route('patients.show', $patient->id_patient)
            ->with('success', 'Patient modifié avec succès.');
    }

    public function destroy(string $id)
    {
        $patient = Patient::findOrFail($id);
        $patient->delete();

        return redirect()->route('patients.index')
            ->with('success', 'Patient supprimé avec succès.');
    }


}
