<?php

namespace App\Http\Controllers;

use App\Models\Prescription;
use App\Models\Consultation;
use App\Models\Patient;
use App\Models\Medicament;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Barryvdh\DomPDF\Facade\Pdf;

class PrescriptionController extends Controller
{
    public function index(Request $request)
    {
        $patientId = $request->query('patient_id');
        $search = $request->query('search');

        $query = Prescription::with(['consultation.patient', 'medicaments']);

        if ($patientId) {
            $query->whereHas('consultation', function($q) use ($patientId) {
                $q->where('id_patient', $patientId);
            });
        }

        if ($search) {
            $query->where(function($q) use ($search) {
                $q->whereHas('consultation.patient', function($q2) use ($search) {
                    $q2->where('nom', 'LIKE', "%{$search}%")
                       ->orWhere('prenom', 'LIKE', "%{$search}%");
                })
                ->orWhereHas('medicaments', function($q2) use ($search) {
                    $q2->where('nom_medicament', 'LIKE', "%{$search}%");
                });
            });
        }

        $prescriptions = $query->orderBy('date_prescription', 'desc')
            ->paginate(15);

        $patient = $patientId ? Patient::find($patientId) : null;

        return Inertia::render('Prescriptions/Index', [
            'prescriptions' => $prescriptions,
            'patient' => $patient,
            'filters' => $request->only(['search', 'patient_id']),
        ]);
    }

    public function create(Request $request)
    {
        $consultationId = $request->query('consultation_id');
        $preselectedConsultation = $consultationId 
            ? Consultation::with(['patient', 'symptomes', 'maladies'])->find($consultationId)
            : null;

        $medicaments = Medicament::orderBy('nom_medicament')->get();
        $consultations = Consultation::with(['patient'])
            ->orderBy('date_consultation', 'desc')
            ->get()
            ->map(function($c) {
                return [
                    'id_consultation' => $c->id_consultation,
                    'date_consultation' => $c->date_consultation,
                    'patient' => $c->patient,
                ];
            });

        return Inertia::render('Prescriptions/Create', [
            'preselectedConsultation' => $preselectedConsultation,
            'consultations' => $consultations,
            'medicaments' => $medicaments,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'id_consultation' => 'required|exists:consultations,id_consultation',
            'date_prescription' => 'required|date',
            'medicaments' => 'required|array|min:1',
            'medicaments.*.id_medicament' => 'required|exists:medicaments,id_medicament',
            'medicaments.*.dosage' => 'nullable|string|max:100',
            'medicaments.*.frequence' => 'nullable|string|max:100',
            'medicaments.*.duree' => 'nullable|string|max:100',
        ]);

        $prescription = Prescription::create([
            'id_consultation' => $validated['id_consultation'],
            'date_prescription' => $validated['date_prescription'],
        ]);

        foreach ($validated['medicaments'] as $med) {
            $prescription->medicaments()->attach($med['id_medicament'], [
                'dosage' => $med['dosage'] ?? null,
                'frequence' => $med['frequence'] ?? null,
                'duree' => $med['duree'] ?? null,
            ]);
        }

        return redirect()->route('prescriptions.show', $prescription->id_prescription)
            ->with('success', 'Ordonnance créée avec succès.');
    }

    public function show(string $id)
    {
        $prescription = Prescription::with([
            'consultation.patient',
            'consultation.medecin',
            'consultation.symptomes',
            'consultation.maladies',
            'medicaments'
        ])->findOrFail($id);

        return Inertia::render('Prescriptions/Show', [
            'prescription' => $prescription,
        ]);
    }

    public function edit(string $id)
    {
        $prescription = Prescription::with(['medicaments', 'consultation.patient'])->findOrFail($id);
        $medicaments = Medicament::orderBy('nom_medicament')->get();

        return Inertia::render('Prescriptions/Edit', [
            'prescription' => $prescription,
            'medicaments' => $medicaments,
        ]);
    }

    public function update(Request $request, string $id)
    {
        $prescription = Prescription::findOrFail($id);

        $validated = $request->validate([
            'date_prescription' => 'required|date',
            'medicaments' => 'required|array|min:1',
            'medicaments.*.id_medicament' => 'required|exists:medicaments,id_medicament',
            'medicaments.*.dosage' => 'nullable|string|max:100',
            'medicaments.*.frequence' => 'nullable|string|max:100',
            'medicaments.*.duree' => 'nullable|string|max:100',
        ]);

        $prescription->update([
            'date_prescription' => $validated['date_prescription'],
        ]);

        // Sync medicaments
        $syncData = [];
        foreach ($validated['medicaments'] as $med) {
            $syncData[$med['id_medicament']] = [
                'dosage' => $med['dosage'] ?? null,
                'frequence' => $med['frequence'] ?? null,
                'duree' => $med['duree'] ?? null,
            ];
        }
        $prescription->medicaments()->sync($syncData);

        return redirect()->route('prescriptions.show', $prescription->id_prescription)
            ->with('success', 'Ordonnance modifiée avec succès.');
    }

    public function destroy(string $id)
    {
        $prescription = Prescription::findOrFail($id);
        $patientId = $prescription->consultation->id_patient;
        $prescription->delete();

        return redirect()->route('patients.show', $patientId)
            ->with('success', 'Ordonnance supprimée avec succès.');
    }

    public function print(string $id)
    {
        $prescription = Prescription::with([
            'consultation.patient',
            'consultation.medecin',
            'medicaments'
        ])->findOrFail($id);

        $pdf = Pdf::loadView('prescriptions.pdf', [
            'prescription' => $prescription,
        ]);

        return $pdf->stream("ordonnance_{$id}.pdf");
    }
}
