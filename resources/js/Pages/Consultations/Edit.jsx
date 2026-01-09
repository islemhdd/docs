import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Edit({ consultation, symptomes, maladies }) {
    const { data, setData, put, processing, errors } = useForm({
        date_consultation: consultation.date_consultation || '',
        observations_generales: consultation.observations_generales || '',
        symptomes: consultation.symptomes?.map(s => s.id_symptome) || [],
        maladies: consultation.maladies?.map(m => m.id_maladie) || [],
    });

    const toggleSymptome = (id) => {
        setData('symptomes',
            data.symptomes.includes(id)
                ? data.symptomes.filter(s => s !== id)
                : [...data.symptomes, id]
        );
    };

    const toggleMaladie = (id) => {
        setData('maladies',
            data.maladies.includes(id)
                ? data.maladies.filter(m => m !== id)
                : [...data.maladies, id]
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('consultations.update', consultation.id_consultation));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4">
                    <Link
                        href={route('consultations.show', consultation.id_consultation)}
                        className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </Link>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                        Modifier la Consultation
                    </h2>
                </div>
            }
        >
            <Head title="Modifier Consultation" />

            <div className="py-6">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <form onSubmit={handleSubmit}>
                        <div className="space-y-6">
                            {/* Patient Info (Read-only) */}
                            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    Patient
                                </h3>
                                <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-900/30 rounded-lg">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${consultation.patient?.sexe === 'H' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                                        {consultation.patient?.prenom?.[0]}{consultation.patient?.nom?.[0]}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900 dark:text-white">
                                            {consultation.patient?.prenom} {consultation.patient?.nom}
                                        </p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            {consultation.patient?.sexe === 'H' ? 'Homme' : 'Femme'} • {consultation.patient?.telephone || 'Pas de téléphone'}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Date */}
                            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    Date de consultation
                                </h3>
                                <input
                                    type="date"
                                    value={data.date_consultation}
                                    onChange={(e) => setData('date_consultation', e.target.value)}
                                    className={`w-full px-4 py-3 rounded-lg border ${errors.date_consultation ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                                />
                                {errors.date_consultation && (
                                    <p className="mt-2 text-sm text-red-500">{errors.date_consultation}</p>
                                )}
                            </div>

                            {/* Symptômes */}
                            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    Symptômes observés
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {symptomes.map((symptome) => (
                                        <button
                                            key={symptome.id_symptome}
                                            type="button"
                                            onClick={() => toggleSymptome(symptome.id_symptome)}
                                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                                data.symptomes.includes(symptome.id_symptome)
                                                    ? 'bg-orange-500 text-white shadow-md'
                                                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                                            }`}
                                        >
                                            {symptome.libelle}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Maladies */}
                            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                    Diagnostic (Maladies)
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {maladies.map((maladie) => (
                                        <button
                                            key={maladie.id_maladie}
                                            type="button"
                                            onClick={() => toggleMaladie(maladie.id_maladie)}
                                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                                data.maladies.includes(maladie.id_maladie)
                                                    ? 'bg-red-500 text-white shadow-md'
                                                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                                            }`}
                                        >
                                            {maladie.nom_maladie}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Observations */}
                            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                    Observations générales
                                </h3>
                                <textarea
                                    value={data.observations_generales}
                                    onChange={(e) => setData('observations_generales', e.target.value)}
                                    rows="4"
                                    placeholder="Notes et observations sur cette consultation..."
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                />
                            </div>

                            {/* Submit */}
                            <div className="flex justify-end gap-4">
                                <Link
                                    href={route('consultations.show', consultation.id_consultation)}
                                    className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium"
                                >
                                    Annuler
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                >
                                    {processing && (
                                        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                    )}
                                    Enregistrer les modifications
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
