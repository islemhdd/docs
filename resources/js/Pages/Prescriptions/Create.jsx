import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Create({ consultations, medicaments, preselectedConsultation }) {
    const [consultationSearch, setConsultationSearch] = useState('');
    const [showConsultationDropdown, setShowConsultationDropdown] = useState(false);
    const [medicamentSearch, setMedicamentSearch] = useState('');

    const { data, setData, post, processing, errors } = useForm({
        id_consultation: preselectedConsultation?.id_consultation || '',
        date_prescription: new Date().toISOString().split('T')[0],
        medicaments: [],
    });

    const [selectedConsultation, setSelectedConsultation] = useState(preselectedConsultation || null);

    const filteredConsultations = consultations.filter(c =>
        `${c.patient?.prenom} ${c.patient?.nom}`.toLowerCase().includes(consultationSearch.toLowerCase())
    );

    const filteredMedicaments = medicaments.filter(m =>
        m.nom_medicament.toLowerCase().includes(medicamentSearch.toLowerCase()) &&
        !data.medicaments.find(med => med.id_medicament === m.id_medicament)
    );

    const handleConsultationSelect = (consultation) => {
        setSelectedConsultation(consultation);
        setData('id_consultation', consultation.id_consultation);
        setShowConsultationDropdown(false);
        setConsultationSearch('');
    };

    const addMedicament = (medicament) => {
        setData('medicaments', [
            ...data.medicaments,
            {
                id_medicament: medicament.id_medicament,
                nom_medicament: medicament.nom_medicament,
                dosage: '',
                frequence: '',
                duree: '',
            }
        ]);
        setMedicamentSearch('');
    };

    const removeMedicament = (id) => {
        setData('medicaments', data.medicaments.filter(m => m.id_medicament !== id));
    };

    const updateMedicament = (id, field, value) => {
        setData('medicaments', data.medicaments.map(m =>
            m.id_medicament === id ? { ...m, [field]: value } : m
        ));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('prescriptions.store'));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4">
                    <Link
                        href={route('prescriptions.index')}
                        className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </Link>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                        Nouvelle Ordonnance
                    </h2>
                </div>
            }
        >
            <Head title="Nouvelle Ordonnance" />

            <div className="py-6">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <form onSubmit={handleSubmit}>
                        <div className="space-y-6">
                            {/* Consultation Selection */}
                            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                    </svg>
                                    Consultation
                                </h3>

                                {selectedConsultation ? (
                                    <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-800">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${selectedConsultation.patient?.sexe === 'H' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                                                {selectedConsultation.patient?.prenom?.[0]}{selectedConsultation.patient?.nom?.[0]}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-900 dark:text-white">
                                                    {selectedConsultation.patient?.prenom} {selectedConsultation.patient?.nom}
                                                </p>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                                    Consultation du {new Date(selectedConsultation.date_consultation).toLocaleDateString('fr-FR')}
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSelectedConsultation(null);
                                                setData('id_consultation', '');
                                            }}
                                            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </div>
                                ) : (
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={consultationSearch}
                                            onChange={(e) => {
                                                setConsultationSearch(e.target.value);
                                                setShowConsultationDropdown(true);
                                            }}
                                            onFocus={() => setShowConsultationDropdown(true)}
                                            placeholder="Rechercher une consultation par nom de patient..."
                                            className={`w-full px-4 py-3 rounded-lg border ${errors.id_consultation ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                                        />
                                        {showConsultationDropdown && (
                                            <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-60 overflow-auto">
                                                {filteredConsultations.length > 0 ? (
                                                    filteredConsultations.map(consultation => (
                                                        <button
                                                            key={consultation.id_consultation}
                                                            type="button"
                                                            onClick={() => handleConsultationSelect(consultation)}
                                                            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 text-left"
                                                        >
                                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold ${consultation.patient?.sexe === 'H' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                                                                {consultation.patient?.prenom?.[0]}{consultation.patient?.nom?.[0]}
                                                            </div>
                                                            <div>
                                                                <p className="font-medium text-gray-900 dark:text-white">
                                                                    {consultation.patient?.prenom} {consultation.patient?.nom}
                                                                </p>
                                                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                                                    {new Date(consultation.date_consultation).toLocaleDateString('fr-FR')}
                                                                </p>
                                                            </div>
                                                        </button>
                                                    ))
                                                ) : (
                                                    <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                                                        Aucune consultation trouvée
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                )}
                                {errors.id_consultation && (
                                    <p className="mt-2 text-sm text-red-500">{errors.id_consultation}</p>
                                )}
                            </div>

                            {/* Date */}
                            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    Date de l'ordonnance
                                </h3>
                                <input
                                    type="date"
                                    value={data.date_prescription}
                                    onChange={(e) => setData('date_prescription', e.target.value)}
                                    className={`w-full px-4 py-3 rounded-lg border ${errors.date_prescription ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent`}
                                />
                                {errors.date_prescription && (
                                    <p className="mt-2 text-sm text-red-500">{errors.date_prescription}</p>
                                )}
                            </div>

                            {/* Médicaments */}
                            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                    </svg>
                                    Médicaments
                                </h3>

                                {/* Search medicaments */}
                                <div className="relative mb-4">
                                    <input
                                        type="text"
                                        value={medicamentSearch}
                                        onChange={(e) => setMedicamentSearch(e.target.value)}
                                        placeholder="Rechercher un médicament à ajouter..."
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                    />
                                    {medicamentSearch && filteredMedicaments.length > 0 && (
                                        <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-48 overflow-auto">
                                            {filteredMedicaments.map(med => (
                                                <button
                                                    key={med.id_medicament}
                                                    type="button"
                                                    onClick={() => addMedicament(med)}
                                                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 text-left"
                                                >
                                                    <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                                    </svg>
                                                    <span className="text-gray-900 dark:text-white">{med.nom_medicament}</span>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Added medicaments */}
                                {data.medicaments.length > 0 ? (
                                    <div className="space-y-4">
                                        {data.medicaments.map((med, index) => (
                                            <div
                                                key={med.id_medicament}
                                                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
                                            >
                                                <div className="flex items-center justify-between mb-3">
                                                    <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                                        <span className="w-6 h-6 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full flex items-center justify-center text-xs font-bold">
                                                            {index + 1}
                                                        </span>
                                                        {med.nom_medicament}
                                                    </h4>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeMedicament(med.id_medicament)}
                                                        className="text-red-500 hover:text-red-700"
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                        </svg>
                                                    </button>
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                                    <div>
                                                        <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Dosage</label>
                                                        <input
                                                            type="text"
                                                            value={med.dosage}
                                                            onChange={(e) => updateMedicament(med.id_medicament, 'dosage', e.target.value)}
                                                            placeholder="ex: 500mg"
                                                            className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Fréquence</label>
                                                        <input
                                                            type="text"
                                                            value={med.frequence}
                                                            onChange={(e) => updateMedicament(med.id_medicament, 'frequence', e.target.value)}
                                                            placeholder="ex: 3x/jour"
                                                            className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Durée</label>
                                                        <input
                                                            type="text"
                                                            value={med.duree}
                                                            onChange={(e) => updateMedicament(med.id_medicament, 'duree', e.target.value)}
                                                            placeholder="ex: 7 jours"
                                                            className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                        <svg className="mx-auto h-12 w-12 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                        </svg>
                                        <p>Aucun médicament ajouté</p>
                                        <p className="text-sm">Recherchez et ajoutez des médicaments ci-dessus</p>
                                    </div>
                                )}
                                {errors.medicaments && (
                                    <p className="mt-2 text-sm text-red-500">{errors.medicaments}</p>
                                )}
                            </div>

                            {/* Submit */}
                            <div className="flex justify-end gap-4">
                                <Link
                                    href={route('prescriptions.index')}
                                    className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium"
                                >
                                    Annuler
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing || data.medicaments.length === 0}
                                    className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                >
                                    {processing && (
                                        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                    )}
                                    Créer l'ordonnance
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
