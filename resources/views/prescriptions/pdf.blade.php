<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ordonnance #{{ $prescription->id_prescription }}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'DejaVu Sans', Arial, sans-serif;
            font-size: 12px;
            line-height: 1.5;
            color: #333;
            padding: 20px;
        }

        .header {
            border-bottom: 3px solid #059669;
            padding-bottom: 20px;
            margin-bottom: 20px;
        }

        .header-top {
            display: table;
            width: 100%;
            margin-bottom: 15px;
        }

        .doctor-info {
            display: table-cell;
            width: 50%;
            vertical-align: top;
        }

        .doctor-name {
            font-size: 18px;
            font-weight: bold;
            color: #059669;
            margin-bottom: 5px;
        }

        .doctor-details {
            font-size: 11px;
            color: #666;
        }

        .prescription-info {
            display: table-cell;
            width: 50%;
            text-align: right;
            vertical-align: top;
        }

        .prescription-number {
            font-size: 14px;
            font-weight: bold;
            color: #059669;
            margin-bottom: 5px;
        }

        .prescription-date {
            font-size: 11px;
            color: #666;
        }

        .title {
            text-align: center;
            font-size: 20px;
            font-weight: bold;
            color: #059669;
            margin: 15px 0;
            text-transform: uppercase;
            letter-spacing: 2px;
        }

        .patient-section {
            background-color: #f3f4f6;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 25px;
        }

        .patient-section h3 {
            font-size: 12px;
            color: #666;
            text-transform: uppercase;
            margin-bottom: 8px;
        }

        .patient-name {
            font-size: 16px;
            font-weight: bold;
            color: #111;
            margin-bottom: 5px;
        }

        .patient-details {
            font-size: 11px;
            color: #666;
        }

        .medicaments-section {
            margin-bottom: 30px;
        }

        .medicaments-section h3 {
            font-size: 14px;
            font-weight: bold;
            color: #333;
            margin-bottom: 15px;
            padding-bottom: 8px;
            border-bottom: 1px solid #e5e7eb;
        }

        .medicament {
            background-color: #fff;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 15px;
            margin-bottom: 12px;
        }

        .medicament-header {
            display: table;
            width: 100%;
            margin-bottom: 10px;
        }

        .medicament-number {
            display: table-cell;
            width: 30px;
            vertical-align: top;
        }

        .medicament-number span {
            display: inline-block;
            width: 24px;
            height: 24px;
            background-color: #059669;
            color: white;
            border-radius: 50%;
            text-align: center;
            line-height: 24px;
            font-weight: bold;
            font-size: 11px;
        }

        .medicament-name {
            display: table-cell;
            vertical-align: top;
            font-size: 14px;
            font-weight: bold;
            color: #111;
        }

        .medicament-details {
            margin-left: 30px;
        }

        .medicament-detail {
            display: inline-block;
            background-color: #f3f4f6;
            padding: 5px 10px;
            border-radius: 4px;
            margin-right: 10px;
            margin-bottom: 5px;
            font-size: 11px;
        }

        .medicament-detail-label {
            color: #666;
        }

        .medicament-detail-value {
            font-weight: bold;
            color: #111;
        }

        .footer {
            margin-top: 50px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
        }

        .signature-section {
            text-align: right;
            margin-top: 30px;
        }

        .signature-line {
            width: 200px;
            border-bottom: 1px solid #333;
            margin-left: auto;
            margin-bottom: 5px;
        }

        .signature-label {
            font-size: 11px;
            color: #666;
        }

        .footer-note {
            font-size: 10px;
            color: #999;
            text-align: center;
            margin-top: 30px;
        }

        @page {
            margin: 15mm;
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="header-top">
            <div class="doctor-info">
                @if($prescription->consultation && $prescription->consultation->medecin)
                    <div class="doctor-name">Dr. {{ $prescription->consultation->medecin->name }}</div>
                    <div class="doctor-details">
                        Médecin Généraliste<br>
                        @if($prescription->consultation->medecin->email)
                            {{ $prescription->consultation->medecin->email }}
                        @endif
                    </div>
                @else
                    <div class="doctor-name">Cabinet Médical</div>
                @endif
            </div>
            <div class="prescription-info">
                <div class="prescription-number">Ordonnance N° {{ str_pad($prescription->id_prescription, 6, '0', STR_PAD_LEFT) }}</div>
                <div class="prescription-date">
                    Date: {{ \Carbon\Carbon::parse($prescription->date_prescription)->format('d/m/Y') }}
                </div>
            </div>
        </div>
        <div class="title">Ordonnance Médicale</div>
    </div>

    <div class="patient-section">
        <h3>Patient</h3>
        @if($prescription->consultation && $prescription->consultation->patient)
            <div class="patient-name">
                {{ $prescription->consultation->patient->prenom }} {{ $prescription->consultation->patient->nom }}
            </div>
            <div class="patient-details">
                {{ $prescription->consultation->patient->sexe == 'H' ? 'Homme' : 'Femme' }}
                @if($prescription->consultation->patient->date_naissance)
                    • Né(e) le {{ \Carbon\Carbon::parse($prescription->consultation->patient->date_naissance)->format('d/m/Y') }}
                    ({{ \Carbon\Carbon::parse($prescription->consultation->patient->date_naissance)->age }} ans)
                @endif
                @if($prescription->consultation->patient->telephone)
                    <br>Tél: {{ $prescription->consultation->patient->telephone }}
                @endif
            </div>
        @else
            <div class="patient-name">Patient non spécifié</div>
        @endif
    </div>

    <div class="medicaments-section">
        <h3>Médicaments prescrits</h3>
        
        @forelse($prescription->medicaments as $index => $medicament)
            <div class="medicament">
                <div class="medicament-header">
                    <div class="medicament-number">
                        <span>{{ $index + 1 }}</span>
                    </div>
                    <div class="medicament-name">{{ $medicament->nom_medicament }}</div>
                </div>
                <div class="medicament-details">
                    @if($medicament->pivot->dosage)
                        <span class="medicament-detail">
                            <span class="medicament-detail-label">Dosage:</span>
                            <span class="medicament-detail-value">{{ $medicament->pivot->dosage }}</span>
                        </span>
                    @endif
                    @if($medicament->pivot->frequence)
                        <span class="medicament-detail">
                            <span class="medicament-detail-label">Fréquence:</span>
                            <span class="medicament-detail-value">{{ $medicament->pivot->frequence }}</span>
                        </span>
                    @endif
                    @if($medicament->pivot->duree)
                        <span class="medicament-detail">
                            <span class="medicament-detail-label">Durée:</span>
                            <span class="medicament-detail-value">{{ $medicament->pivot->duree }}</span>
                        </span>
                    @endif
                </div>
            </div>
        @empty
            <p style="color: #666; font-style: italic;">Aucun médicament prescrit</p>
        @endforelse
    </div>

    <div class="footer">
        <div class="signature-section">
            <div class="signature-line"></div>
            <div class="signature-label">Signature et cachet du médecin</div>
        </div>
        
        <div class="footer-note">
            Document généré le {{ now()->format('d/m/Y à H:i') }}
        </div>
    </div>
</body>
</html>
