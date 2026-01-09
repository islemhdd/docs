import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Show({ consultation }) {
    const handleDelete = () => {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette consultation ?')) {
            router.delete(route('consultations.destroy', consultation.id_consultation));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link
                            href={route('consultations.index')}
                            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                            </svg>
                        </Link>
                        <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                            Détails de la Consultation
                        </h2>
                    </div>
                    <div className="flex gap-3">
                        {consultation.prescriptions?.length === 0 && (
                            <Link
                                href={route('prescriptions.create', { consultation_id: consultation.id_consultation })}
                                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium text-sm"
                            >
                                + Créer une ordonnance
                            </Link>
                        )}
                    </div>
                </div>
            }
        >
            <Head title="Détails Consultation" />

            <div className="py-6">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <div className="space-y-6">
                        {/* Header Card */}
                        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-4">
                                    <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold ${consultation.patient?.sexe === 'H' ? 'bg-gradient-to-br from-blue-500 to-blue-600' : 'bg-gradient-to-br from-pink-500 to-pink-600'}`}>
                                        {consultation.patient?.prenom?.[0]}{consultation.patient?.nom?.[0]}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                            {consultation.patient?.prenom} {consultation.patient?.nom}
                                        </h3>
                                        <p className="text-gray-500 dark:text-gray-400">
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
                                </div>
                                <Link
                                    href={route('patients.show', consultation.patient?.id_patient)}
                                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                                >
                                    Voir le dossier patient →
                                </Link>
                            </div>
                        </div>

                        {/* Symptômes */}
                        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Symptômes observés
                            </h3>
                            {consultation.symptomes?.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {consultation.symptomes.map((symptome) => (
                                        <span
                                            key={symptome.id_symptome}
                                            className="px-4 py-2 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded-full text-sm font-medium"
                                        >
                                            {symptome.libelle}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500 dark:text-gray-400">Aucun symptôme enregistré pour cette consultation.</p>
                            )}
                        </div>

                        {/* Maladies */}
                        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                                Diagnostic (Maladies)
                            </h3>
                            {consultation.maladies?.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {consultation.maladies.map((maladie) => (
                                        <span
                                            key={maladie.id_maladie}
                                            className="px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-full text-sm font-medium"
                                        >
                                            {maladie.nom_maladie}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500 dark:text-gray-400">Aucune maladie diagnostiquée pour cette consultation.</p>
                            )}
                        </div>

                        {/* Observations */}
                        {consultation.observations_generales && (
                            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                    Observations générales
                                </h3>
                                <div className="bg-gray-50 dark:bg-gray-900/30 rounded-lg p-4">
                                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                                        {consultation.observations_generales}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Prescriptions */}
                        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Ordonnances
                            </h3>
                            {consultation.prescriptions?.length > 0 ? (
                                <div className="space-y-4">
                                    {consultation.prescriptions.map((prescription) => (
                                        <div
                                            key={prescription.id_prescription}
                                            className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
                                        >
                                            <div className="flex justify-between items-start mb-3">
                                                <div>
                                                    <p className="font-medium text-gray-900 dark:text-white">
                                                        Ordonnance #{prescription.id_prescription}
                                                    </p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                                        {new Date(prescription.date_prescription).toLocaleDateString('fr-FR')}
                                                    </p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Link
                                                        href={route('prescriptions.show', prescription.id_prescription)}
                                                        className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded text-sm font-medium hover:bg-purple-200 dark:hover:bg-purple-900/50 transition-colors"
                                                    >
                                                        Voir
                                                    </Link>
                                                    <Link
                                                        href={route('prescriptions.print', prescription.id_prescription)}
                                                        target="_blank"
                                                        className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                                                    >
                                                        Imprimer
                                                    </Link>
                                                </div>
                                            </div>
                                            {prescription.medicaments?.length > 0 && (
                                                <div className="flex flex-wrap gap-2">
                                                    {prescription.medicaments.map((med) => (
                                                        <span
                                                            key={med.id_medicament}
                                                            className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded text-xs"
                                                        >
                                                            {med.nom_medicament}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-6">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    <p className="mt-2 text-gray-500 dark:text-gray-400">Aucune ordonnance pour cette consultation</p>
                                    <Link
                                        href={route('prescriptions.create', { consultation_id: consultation.id_consultation })}
                                        className="mt-4 inline-flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium"
                                    >
                                        Créer une ordonnance
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="flex justify-between items-center">
                            <button
                                onClick={handleDelete}
                                className="px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors font-medium text-sm"
                            >
                                Supprimer cette consultation
                            </button>
                            <Link
                                href={route('consultations.edit', consultation.id_consultation)}
                                className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium text-sm"
                            >
                                Modifier
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
