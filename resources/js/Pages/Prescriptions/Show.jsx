import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Show({ prescription }) {
    const handleDelete = () => {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette ordonnance ?')) {
            router.delete(route('prescriptions.destroy', prescription.id_prescription));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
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
                            Ordonnance #{prescription.id_prescription}
                        </h2>
                    </div>
                    <Link
                        href={route('prescriptions.print', prescription.id_prescription)}
                        target="_blank"
                        className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium text-sm flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                        </svg>
                        Imprimer PDF
                    </Link>
                </div>
            }
        >
            <Head title={`Ordonnance #${prescription.id_prescription}`} />

            <div className="py-6">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <div className="space-y-6">
                        {/* Header Card - Prescription Preview */}
                        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden">
                            {/* Top Banner */}
                            <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 px-6 py-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-white font-bold text-lg">ORDONNANCE MÉDICALE</h3>
                                            <p className="text-emerald-100 text-sm">
                                                {new Date(prescription.date_prescription).toLocaleDateString('fr-FR', {
                                                    weekday: 'long',
                                                    day: 'numeric',
                                                    month: 'long',
                                                    year: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-emerald-100 text-sm">N° Ordonnance</p>
                                        <p className="text-white font-bold text-xl">#{prescription.id_prescription}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Patient Info */}
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <div className="flex items-center gap-4">
                                    <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold ${prescription.consultation?.patient?.sexe === 'H' ? 'bg-gradient-to-br from-blue-500 to-blue-600' : 'bg-gradient-to-br from-pink-500 to-pink-600'}`}>
                                        {prescription.consultation?.patient?.prenom?.[0]}{prescription.consultation?.patient?.nom?.[0]}
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Patient</p>
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                            {prescription.consultation?.patient?.prenom} {prescription.consultation?.patient?.nom}
                                        </h3>
                                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-500 dark:text-gray-400">
                                            <span>{prescription.consultation?.patient?.sexe === 'H' ? 'Homme' : 'Femme'}</span>
                                            {prescription.consultation?.patient?.telephone && (
                                                <>
                                                    <span>•</span>
                                                    <span>{prescription.consultation.patient.telephone}</span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                    <div className="ml-auto">
                                        <Link
                                            href={route('patients.show', prescription.consultation?.patient?.id_patient)}
                                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                                        >
                                            Voir le dossier →
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Medicaments */}
                            <div className="p-6">
                                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                    </svg>
                                    Médicaments prescrits
                                </h4>

                                {prescription.medicaments?.length > 0 ? (
                                    <div className="space-y-3">
                                        {prescription.medicaments.map((med, index) => (
                                            <div
                                                key={med.id_medicament}
                                                className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-900/30 rounded-lg"
                                            >
                                                <span className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                                    {index + 1}
                                                </span>
                                                <div className="flex-1">
                                                    <h5 className="font-semibold text-gray-900 dark:text-white text-lg">
                                                        {med.nom_medicament}
                                                    </h5>
                                                    <div className="mt-2 flex flex-wrap gap-4 text-sm">
                                                        {med.pivot?.dosage && (
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-gray-500 dark:text-gray-400">Dosage:</span>
                                                                <span className="font-medium text-gray-900 dark:text-white px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 rounded">
                                                                    {med.pivot.dosage}
                                                                </span>
                                                            </div>
                                                        )}
                                                        {med.pivot?.frequence && (
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-gray-500 dark:text-gray-400">Fréquence:</span>
                                                                <span className="font-medium text-gray-900 dark:text-white px-2 py-0.5 bg-orange-100 dark:bg-orange-900/30 rounded">
                                                                    {med.pivot.frequence}
                                                                </span>
                                                            </div>
                                                        )}
                                                        {med.pivot?.duree && (
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-gray-500 dark:text-gray-400">Durée:</span>
                                                                <span className="font-medium text-gray-900 dark:text-white px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 rounded">
                                                                    {med.pivot.duree}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-gray-500 dark:text-gray-400">Aucun médicament prescrit.</p>
                                )}
                            </div>
                        </div>

                        {/* Consultation Link */}
                        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                                Consultation associée
                            </h4>
                            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900/30 rounded-lg">
                                <div>
                                    <p className="font-medium text-gray-900 dark:text-white">
                                        Consultation du {new Date(prescription.consultation?.date_consultation).toLocaleDateString('fr-FR')}
                                    </p>
                                    {prescription.consultation?.observations_generales && (
                                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                                            {prescription.consultation.observations_generales}
                                        </p>
                                    )}
                                </div>
                                <Link
                                    href={route('consultations.show', prescription.consultation?.id_consultation)}
                                    className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors text-sm font-medium"
                                >
                                    Voir la consultation
                                </Link>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex justify-between items-center">
                            <button
                                onClick={handleDelete}
                                className="px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors font-medium text-sm"
                            >
                                Supprimer cette ordonnance
                            </button>
                            <Link
                                href={route('prescriptions.edit', prescription.id_prescription)}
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
