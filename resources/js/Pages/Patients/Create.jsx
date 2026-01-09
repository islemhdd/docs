import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Create({ symptomes, maladies }) {
    const { data, setData, post, processing, errors } = useForm({
        nom: '',
        prenom: '',
        date_naissance: '',
        sexe: 'H',
        telephone: '',
        symptomes: [],
        maladies: [],
        observations: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('patients.store'));
    };

    const toggleSymptome = (id) => {
        setData('symptomes', data.symptomes.includes(id)
            ? data.symptomes.filter(s => s !== id)
            : [...data.symptomes, id]
        );
    };

    const toggleMaladie = (id) => {
        setData('maladies', data.maladies.includes(id)
            ? data.maladies.filter(m => m !== id)
            : [...data.maladies, id]
        );
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4">
                    <Link
                        href={route('dashboard')}
                        className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </Link>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                        Nouveau Patient
                    </h2>
                </div>
            }
        >
            <Head title="Nouveau Patient" />

            <div className="py-6">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {errors.duplicate && (
                            <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl p-4">
                                <p className="text-red-600 dark:text-red-400">{errors.duplicate}</p>
                            </div>
                        )}

                        {/* Informations personnelles */}
                        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                Informations personnelles
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <InputLabel htmlFor="prenom" value="Prénom *" />
                                    <TextInput
                                        id="prenom"
                                        type="text"
                                        className="mt-1 block w-full"
                                        value={data.prenom}
                                        onChange={(e) => setData('prenom', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.prenom} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="nom" value="Nom *" />
                                    <TextInput
                                        id="nom"
                                        type="text"
                                        className="mt-1 block w-full"
                                        value={data.nom}
                                        onChange={(e) => setData('nom', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.nom} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="date_naissance" value="Date de naissance *" />
                                    <TextInput
                                        id="date_naissance"
                                        type="date"
                                        className="mt-1 block w-full"
                                        value={data.date_naissance}
                                        onChange={(e) => setData('date_naissance', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.date_naissance} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="sexe" value="Sexe *" />
                                    <div className="mt-1 flex gap-4">
                                        <label className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${data.sexe === 'H' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'}`}>
                                            <input
                                                type="radio"
                                                name="sexe"
                                                value="H"
                                                checked={data.sexe === 'H'}
                                                onChange={(e) => setData('sexe', e.target.value)}
                                                className="sr-only"
                                            />
                                            <svg className={`w-5 h-5 ${data.sexe === 'H' ? 'text-blue-600' : 'text-gray-400'}`} fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                            </svg>
                                            <span className={data.sexe === 'H' ? 'text-blue-700 dark:text-blue-300 font-medium' : 'text-gray-600 dark:text-gray-400'}>Homme</span>
                                        </label>
                                        <label className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${data.sexe === 'F' ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/30' : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'}`}>
                                            <input
                                                type="radio"
                                                name="sexe"
                                                value="F"
                                                checked={data.sexe === 'F'}
                                                onChange={(e) => setData('sexe', e.target.value)}
                                                className="sr-only"
                                            />
                                            <svg className={`w-5 h-5 ${data.sexe === 'F' ? 'text-pink-600' : 'text-gray-400'}`} fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                            </svg>
                                            <span className={data.sexe === 'F' ? 'text-pink-700 dark:text-pink-300 font-medium' : 'text-gray-600 dark:text-gray-400'}>Femme</span>
                                        </label>
                                    </div>
                                    <InputError message={errors.sexe} className="mt-2" />
                                </div>

                                <div className="md:col-span-2">
                                    <InputLabel htmlFor="telephone" value="Téléphone" />
                                    <TextInput
                                        id="telephone"
                                        type="tel"
                                        className="mt-1 block w-full"
                                        value={data.telephone}
                                        onChange={(e) => setData('telephone', e.target.value)}
                                        placeholder="Ex: 0612345678"
                                    />
                                    <InputError message={errors.telephone} className="mt-2" />
                                </div>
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
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Sélectionnez les symptômes présentés par le patient</p>
                            
                            <div className="flex flex-wrap gap-2">
                                {symptomes.map((symptome) => (
                                    <button
                                        key={symptome.id_symptome}
                                        type="button"
                                        onClick={() => toggleSymptome(symptome.id_symptome)}
                                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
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
                                Maladies / Antécédents
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Sélectionnez les maladies ou antécédents médicaux</p>
                            
                            <div className="flex flex-wrap gap-2">
                                {maladies.map((maladie) => (
                                    <button
                                        key={maladie.id_maladie}
                                        type="button"
                                        onClick={() => toggleMaladie(maladie.id_maladie)}
                                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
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
                                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                                Observations générales
                            </h3>
                            
                            <textarea
                                value={data.observations}
                                onChange={(e) => setData('observations', e.target.value)}
                                rows={4}
                                className="mt-1 block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                placeholder="Notes et observations concernant le patient..."
                            />
                        </div>

                        {/* Actions */}
                        <div className="flex justify-end gap-4">
                            <Link
                                href={route('dashboard')}
                                className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium"
                            >
                                Annuler
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50"
                            >
                                {processing ? 'Enregistrement...' : 'Créer le patient'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
