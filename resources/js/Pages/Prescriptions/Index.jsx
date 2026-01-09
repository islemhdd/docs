import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ prescriptions, filters }) {
    const [search, setSearch] = useState(filters?.search || '');

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                        Ordonnances
                    </h2>
                    <Link
                        href={route('prescriptions.create')}
                        className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium text-sm flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                        Nouvelle Ordonnance
                    </Link>
                </div>
            }
        >
            <Head title="Ordonnances" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Search */}
                    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-4 mb-6">
                        <form action={route('prescriptions.index')} method="GET" className="flex gap-4">
                            <div className="flex-1 relative">
                                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                <input
                                    type="text"
                                    name="search"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Rechercher par nom de patient ou médicament..."
                                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                />
                            </div>
                            <button
                                type="submit"
                                className="px-6 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium"
                            >
                                Rechercher
                            </button>
                        </form>
                    </div>

                    {/* Prescriptions Grid */}
                    {prescriptions.data?.length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {prescriptions.data.map((prescription) => (
                                    <div
                                        key={prescription.id_prescription}
                                        className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-5 hover:shadow-xl transition-shadow"
                                    >
                                        {/* Header */}
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${prescription.consultation?.patient?.sexe === 'H' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                                                    {prescription.consultation?.patient?.prenom?.[0]}{prescription.consultation?.patient?.nom?.[0]}
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                                                        {prescription.consultation?.patient?.prenom} {prescription.consultation?.patient?.nom}
                                                    </h3>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                                        {new Date(prescription.date_prescription).toLocaleDateString('fr-FR')}
                                                    </p>
                                                </div>
                                            </div>
                                            <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded text-xs font-medium">
                                                #{prescription.id_prescription}
                                            </span>
                                        </div>

                                        {/* Medicaments */}
                                        <div className="mb-4">
                                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-medium mb-2">
                                                Médicaments ({prescription.medicaments?.length || 0})
                                            </p>
                                            <div className="flex flex-wrap gap-1">
                                                {prescription.medicaments?.slice(0, 4).map((med) => (
                                                    <span
                                                        key={med.id_medicament}
                                                        className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded text-xs"
                                                    >
                                                        {med.nom_medicament}
                                                    </span>
                                                ))}
                                                {prescription.medicaments?.length > 4 && (
                                                    <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded text-xs">
                                                        +{prescription.medicaments.length - 4}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex gap-2 pt-3 border-t border-gray-200 dark:border-gray-700">
                                            <Link
                                                href={route('prescriptions.show', prescription.id_prescription)}
                                                className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-center text-sm font-medium"
                                            >
                                                Voir
                                            </Link>
                                            <Link
                                                href={route('prescriptions.print', prescription.id_prescription)}
                                                target="_blank"
                                                className="flex-1 px-3 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-center text-sm font-medium flex items-center justify-center gap-1"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                                                </svg>
                                                Imprimer
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            {prescriptions.links && prescriptions.links.length > 3 && (
                                <div className="mt-6 flex items-center justify-between">
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        Affichage de {prescriptions.from} à {prescriptions.to} sur {prescriptions.total} ordonnances
                                    </p>
                                    <div className="flex gap-1">
                                        {prescriptions.links.map((link, index) => (
                                            <Link
                                                key={index}
                                                href={link.url || '#'}
                                                className={`px-3 py-1 rounded text-sm ${link.active ? 'bg-emerald-600 text-white' : link.url ? 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600' : 'bg-gray-50 dark:bg-gray-800 text-gray-400 cursor-not-allowed'}`}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-12 text-center">
                            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Aucune ordonnance</h3>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                {filters?.search ? 'Aucun résultat pour cette recherche.' : 'Commencez par créer une nouvelle ordonnance.'}
                            </p>
                            <div className="mt-6">
                                <Link
                                    href={route('prescriptions.create')}
                                    className="inline-flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium"
                                >
                                    Nouvelle ordonnance
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
