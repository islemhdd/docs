import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Show({ patient, age, allSymptomes, allMaladies }) {
    const handleDelete = () => {
        if (confirm('Êtes-vous sûr de vouloir supprimer ce patient et tout son dossier médical ?')) {
            router.delete(route('patients.destroy', patient.id_patient));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link
                            href={route('patients.index')}
                            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                            </svg>
                        </Link>
                        <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                            Dossier Patient
                        </h2>
                    </div>
                    <div className="flex gap-3">
                        <Link
                            href={route('consultations.create', { patient_id: patient.id_patient })}
                            className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium text-sm"
                        >
                            + Nouvelle Consultation
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title={`${patient.prenom} ${patient.nom}`} />

            <div className="py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Patient Info Card */}
                        <div className="lg:col-span-1">
                            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 sticky top-6">
                                <div className="text-center mb-6">
                                    <div className={`w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 ${patient.sexe === 'H' ? 'bg-gradient-to-br from-blue-500 to-blue-600' : 'bg-gradient-to-br from-pink-500 to-pink-600'}`}>
                                        {patient.prenom[0]}{patient.nom[0]}
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                        {patient.prenom} {patient.nom}
                                    </h3>
                                    <p className="text-gray-500 dark:text-gray-400">
                                        {patient.sexe === 'H' ? 'Homme' : 'Femme'}, {age} ans
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <span>{new Date(patient.date_naissance).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                                    </div>
                                    {patient.telephone && (
                                        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                            </svg>
                                            <span>{patient.telephone}</span>
                                        </div>
                                    )}
                                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                        </svg>
                                        <span>{patient.consultations?.length || 0} consultation(s)</span>
                                    </div>
                                </div>

                                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 flex flex-col gap-3">
                                    <Link
                                        href={route('patients.edit', patient.id_patient)}
                                        className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-center font-medium text-sm"
                                    >
                                        Modifier les informations
                                    </Link>
                                    <Link
                                        href={route('prescriptions.index', { patient_id: patient.id_patient })}
                                        className="w-full px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-lg hover:bg-purple-200 dark:hover:bg-purple-900/50 transition-colors text-center font-medium text-sm"
                                    >
                                        Historique des ordonnances
                                    </Link>
                                    <button
                                        onClick={handleDelete}
                                        className="w-full px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors text-center font-medium text-sm"
                                    >
                                        Supprimer le dossier
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Symptômes History */}
                            {allSymptomes.length > 0 && (
                                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                        <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                        Historique des Symptômes
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {allSymptomes.map((symptome) => (
                                            <span
                                                key={symptome.id_symptome}
                                                className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded-full text-sm font-medium"
                                            >
                                                {symptome.libelle}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Maladies History */}
                            {allMaladies.length > 0 && (
                                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        </svg>
                                        Antécédents Médicaux
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {allMaladies.map((maladie) => (
                                            <span
                                                key={maladie.id_maladie}
                                                className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-full text-sm font-medium"
                                            >
                                                {maladie.nom_maladie}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Consultations */}
                            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                    </svg>
                                    Historique des Consultations
                                </h3>

                                {patient.consultations?.length > 0 ? (
                                    <div className="space-y-4">
                                        {patient.consultations.map((consultation) => (
                                            <div
                                                key={consultation.id_consultation}
                                                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                                            >
                                                <div className="flex justify-between items-start mb-3">
                                                    <div>
                                                        <p className="font-medium text-gray-900 dark:text-white">
                                                            {new Date(consultation.date_consultation).toLocaleDateString('fr-FR', {
                                                                weekday: 'long',
                                                                day: 'numeric',
                                                                month: 'long',
                                                                year: 'numeric'
                                                            })}
                                                        </p>
                                                        {consultation.medecin && (
                                                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                                                Dr. {consultation.medecin.name}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <Link
                                                            href={route('consultations.show', consultation.id_consultation)}
                                                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                                                        >
                                                            Détails
                                                        </Link>
                                                        {consultation.prescriptions?.length === 0 && (
                                                            <Link
                                                                href={route('prescriptions.create', { consultation_id: consultation.id_consultation })}
                                                                className="text-emerald-600 hover:text-emerald-800 text-sm font-medium"
                                                            >
                                                                + Ordonnance
                                                            </Link>
                                                        )}
                                                    </div>
                                                </div>

                                                {consultation.observations_generales && (
                                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 bg-gray-50 dark:bg-gray-900/30 p-3 rounded-lg">
                                                        {consultation.observations_generales}
                                                    </p>
                                                )}

                                                <div className="flex flex-wrap gap-4">
                                                    {consultation.symptomes?.length > 0 && (
                                                        <div>
                                                            <span className="text-xs text-gray-500 dark:text-gray-400 uppercase font-medium">Symptômes:</span>
                                                            <div className="flex flex-wrap gap-1 mt-1">
                                                                {consultation.symptomes.map((s) => (
                                                                    <span key={s.id_symptome} className="px-2 py-0.5 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded text-xs">
                                                                        {s.libelle}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                    {consultation.maladies?.length > 0 && (
                                                        <div>
                                                            <span className="text-xs text-gray-500 dark:text-gray-400 uppercase font-medium">Maladies:</span>
                                                            <div className="flex flex-wrap gap-1 mt-1">
                                                                {consultation.maladies.map((m) => (
                                                                    <span key={m.id_maladie} className="px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded text-xs">
                                                                        {m.nom_maladie}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>

                                                {consultation.prescriptions?.length > 0 && (
                                                    <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                                                        <span className="text-xs text-gray-500 dark:text-gray-400 uppercase font-medium">Ordonnance(s):</span>
                                                        <div className="flex flex-wrap gap-2 mt-1">
                                                            {consultation.prescriptions.map((p) => (
                                                                <Link
                                                                    key={p.id_prescription}
                                                                    href={route('prescriptions.show', p.id_prescription)}
                                                                    className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded text-xs hover:bg-purple-200 dark:hover:bg-purple-900/50 transition-colors"
                                                                >
                                                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                                    </svg>
                                                                    {p.medicaments?.length || 0} médicament(s)
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                        </svg>
                                        <p className="mt-2 text-gray-500 dark:text-gray-400">Aucune consultation enregistrée</p>
                                        <Link
                                            href={route('consultations.create', { patient_id: patient.id_patient })}
                                            className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                                        >
                                            Créer la première consultation
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
