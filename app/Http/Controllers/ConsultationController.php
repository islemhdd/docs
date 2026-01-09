<?php

namespace App\Http\Controllers;

use App\Models\Patient;
use App\Models\Consultation;
use App\Models\Symptome;
use App\Models\Maladie;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ConsultationController extends Controller
{
    public function index(Request $request)
    {
        $query = Consultation::with(['patient', 'medecin', 'symptomes', 'maladies', 'prescriptions']);

        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->whereHas('patient', function($q) use ($search) {
                $q->where('nom', 'LIKE', "%{$search}%")
                  ->orWhere('prenom', 'LIKE', "%{$search}%");
            });
        }

        $consultations = $query->orderBy('date_consultation', 'desc')
            ->paginate(15);

        return Inertia::render('Consultations/Index', [
            'consultations' => $consultations,
            'filters' => $request->only('search'),
        ]);
    }

    public function create(Request $request)
    {
        $patientId = $request->query('patient_id');
        $preselectedPatient = $patientId ? Patient::find($patientId) : null;

        $symptomes = Symptome::orderBy('libelle')->get();
        $maladies = Maladie::orderBy('nom_maladie')->get();
        $patients = Patient::orderBy('nom')->get(['id_patient', 'nom', 'prenom', 'sexe', 'telephone']);

        return Inertia::render('Consultations/Create', [
            'preselectedPatient' => $preselectedPatient,
            'patients' => $patients,
            'symptomes' => $symptomes,
            'maladies' => $maladies,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'id_patient' => 'required|exists:patients,id_patient',
            'date_consultation' => 'required|date',
            'symptomes' => 'nullable|array',
            'symptomes.*' => 'exists:symptomes,id_symptome',
            'maladies' => 'nullable|array',
            'maladies.*' => 'exists:maladies,id_maladie',
            'observations_generales' => 'nullable|string',
            'create_prescription' => 'boolean',
        ]);

        $consultation = Consultation::create([
            'id_patient' => $validated['id_patient'],
            'id_medecin' => Auth::user()->id_medecin,
            'date_consultation' => $validated['date_consultation'],
            'observations_generales' => $validated['observations_generales'] ?? null,
        ]);

        if (!empty($validated['symptomes'])) {
            $consultation->symptomes()->attach($validated['symptomes']);
        }

        if (!empty($validated['maladies'])) {
            $consultation->maladies()->attach($validated['maladies']);
        }

        // Si demandé, rediriger vers création de prescription
        if ($request->input('create_prescription')) {
            return redirect()->route('prescriptions.create', ['consultation_id' => $consultation->id_consultation])
                ->with('success', 'Consultation enregistrée. Créez maintenant l\'ordonnance.');
        }

        return redirect()->route('patients.show', $validated['id_patient'])
            ->with('success', 'Consultation enregistrée avec succès.');
    }

    public function show(string $id)
    {
        $consultation = Consultation::with([
            'patient',
            'medecin',
            'symptomes',
            'maladies',
            'prescriptions.medicaments'
        ])->findOrFail($id);

        return Inertia::render('Consultations/Show', [
            'consultation' => $consultation,
        ]);
    }

    public function edit(string $id)
    {
        $consultation = Consultation::with(['symptomes', 'maladies', 'patient'])->findOrFail($id);
        $symptomes = Symptome::orderBy('libelle')->get();
        $maladies = Maladie::orderBy('nom_maladie')->get();

        return Inertia::render('Consultations/Edit', [
            'consultation' => $consultation,
            'symptomes' => $symptomes,
            'maladies' => $maladies,
        ]);
    }

    public function update(Request $request, string $id)
    {
        $consultation = Consultation::findOrFail($id);

        $validated = $request->validate([
            'date_consultation' => 'required|date',
            'symptomes' => 'nullable|array',
            'symptomes.*' => 'exists:symptomes,id_symptome',
            'maladies' => 'nullable|array',
            'maladies.*' => 'exists:maladies,id_maladie',
            'observations_generales' => 'nullable|string',
        ]);

        $consultation->update([
            'date_consultation' => $validated['date_consultation'],
            'observations_generales' => $validated['observations_generales'] ?? null,
        ]);

        $consultation->symptomes()->sync($validated['symptomes'] ?? []);
        $consultation->maladies()->sync($validated['maladies'] ?? []);

        return redirect()->route('consultations.show', $consultation->id_consultation)
            ->with('success', 'Consultation modifiée avec succès.');
    }

    public function destroy(string $id)
    {
        $consultation = Consultation::findOrFail($id);
        $patientId = $consultation->id_patient;
        $consultation->delete();

        return redirect()->route('patients.show', $patientId)
            ->with('success', 'Consultation supprimée avec succès.');
    }
}
