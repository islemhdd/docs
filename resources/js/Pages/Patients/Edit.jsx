import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Edit({ patient }) {
    const { data, setData, put, processing, errors } = useForm({
        nom: patient.nom || '',
        prenom: patient.prenom || '',
        date_naissance: patient.date_naissance || '',
        sexe: patient.sexe || 'H',
        telephone: patient.telephone || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('patients.update', patient.id_patient));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4">
                    <Link
                        href={route('patients.show', patient.id_patient)}
                        className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </Link>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                        Modifier Patient: {patient.prenom} {patient.nom}
                    </h2>
                </div>
            }
        >
            <Head title={`Modifier ${patient.prenom} ${patient.nom}`} />

            <div className="py-6">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <form onSubmit={handleSubmit}>
                        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 space-y-6">
                            <div className="flex items-center gap-4 pb-6 border-b border-gray-200 dark:border-gray-700">
                                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold ${data.sexe === 'H' ? 'bg-gradient-to-br from-blue-500 to-blue-600' : 'bg-gradient-to-br from-pink-500 to-pink-600'}`}>
                                    {data.prenom[0] || '?'}{data.nom[0] || '?'}
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                        Informations personnelles
                                    </h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        Mettez à jour les informations du patient
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Prénom */}
                                <div>
                                    <label htmlFor="prenom" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Prénom <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="prenom"
                                        value={data.prenom}
                                        onChange={(e) => setData('prenom', e.target.value)}
                                        className={`w-full px-4 py-2.5 rounded-lg border ${errors.prenom ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
                                        placeholder="Entrez le prénom"
                                    />
                                    {errors.prenom && (
                                        <p className="mt-1 text-sm text-red-500">{errors.prenom}</p>
                                    )}
                                </div>

                                {/* Nom */}
                                <div>
                                    <label htmlFor="nom" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Nom <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="nom"
                                        value={data.nom}
                                        onChange={(e) => setData('nom', e.target.value)}
                                        className={`w-full px-4 py-2.5 rounded-lg border ${errors.nom ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
                                        placeholder="Entrez le nom"
                                    />
                                    {errors.nom && (
                                        <p className="mt-1 text-sm text-red-500">{errors.nom}</p>
                                    )}
                                </div>

                                {/* Date de naissance */}
                                <div>
                                    <label htmlFor="date_naissance" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Date de naissance <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="date"
                                        id="date_naissance"
                                        value={data.date_naissance}
                                        onChange={(e) => setData('date_naissance', e.target.value)}
                                        className={`w-full px-4 py-2.5 rounded-lg border ${errors.date_naissance ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
                                    />
                                    {errors.date_naissance && (
                                        <p className="mt-1 text-sm text-red-500">{errors.date_naissance}</p>
                                    )}
                                </div>

                                {/* Sexe */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Sexe <span className="text-red-500">*</span>
                                    </label>
                                    <div className="flex gap-4">
                                        <label className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border cursor-pointer transition-all ${data.sexe === 'H' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
                                            <input
                                                type="radio"
                                                name="sexe"
                                                value="H"
                                                checked={data.sexe === 'H'}
                                                onChange={(e) => setData('sexe', e.target.value)}
                                                className="sr-only"
                                            />
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                            <span className="font-medium">Homme</span>
                                        </label>
                                        <label className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border cursor-pointer transition-all ${data.sexe === 'F' ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300' : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
                                            <input
                                                type="radio"
                                                name="sexe"
                                                value="F"
                                                checked={data.sexe === 'F'}
                                                onChange={(e) => setData('sexe', e.target.value)}
                                                className="sr-only"
                                            />
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                            <span className="font-medium">Femme</span>
                                        </label>
                                    </div>
                                    {errors.sexe && (
                                        <p className="mt-1 text-sm text-red-500">{errors.sexe}</p>
                                    )}
                                </div>

                                {/* Téléphone */}
                                <div className="md:col-span-2">
                                    <label htmlFor="telephone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Téléphone
                                    </label>
                                    <input
                                        type="tel"
                                        id="telephone"
                                        value={data.telephone}
                                        onChange={(e) => setData('telephone', e.target.value)}
                                        className={`w-full px-4 py-2.5 rounded-lg border ${errors.telephone ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
                                        placeholder="Numéro de téléphone (optionnel)"
                                    />
                                    {errors.telephone && (
                                        <p className="mt-1 text-sm text-red-500">{errors.telephone}</p>
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-end gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                                <Link
                                    href={route('patients.show', patient.id_patient)}
                                    className="px-6 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium"
                                >
                                    Annuler
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                >
                                    {processing && (
                                        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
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
