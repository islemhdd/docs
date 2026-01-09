import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ consultations, filters }) {
    const [search, setSearch] = useState(filters?.search || '');

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                        Consultations
                    </h2>
                    <Link
                        href={route('consultations.create')}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                        Nouvelle Consultation
                    </Link>
                </div>
            }
        >
            <Head title="Consultations" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Search */}
                    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-4 mb-6">
                        <form action={route('consultations.index')} method="GET" className="flex gap-4">
                            <div className="flex-1 relative">
                                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                <input
                                    type="text"
                                    name="search"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Rechercher par nom de patient..."
                                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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

                    {/* Consultations List */}
                    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden">
                        {consultations.data?.length > 0 ? (
                            <>
                                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                                    {consultations.data.map((consultation) => (
                                        <div
                                            key={consultation.id_consultation}
                                            className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                                        >
                                            <div className="flex items-start justify-between">
                                                <div className="flex items-start gap-4">
                                                    {/* Patient Avatar */}
                                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${consultation.patient?.sexe === 'H' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                                                        {consultation.patient?.prenom?.[0]}{consultation.patient?.nom?.[0]}
                                                    </div>

                                                    {/* Details */}
                                                    <div>
                                                        <h3 className="font-semibold text-gray-900 dark:text-white">
                                                            {consultation.patient?.prenom} {consultation.patient?.nom}
                                                        </h3>
                                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                                            {new Date(consultation.date_consultation).toLocaleDateString('fr-FR', {
                                                                weekday: 'long',
                                                                day: 'numeric',
                                                                month: 'long',
                                                                year: 'numeric'
                                                            })}
                                                        </p>

                                                        {/* Tags */}
                                                        <div className="flex flex-wrap gap-2 mt-2">
                                                            {consultation.symptomes?.slice(0, 3).map((s) => (
                                                                <span key={s.id_symptome} className="px-2 py-0.5 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded text-xs">
                                                                    {s.libelle}
                                                                </span>
                                                            ))}
                                                            {consultation.symptomes?.length > 3 && (
                                                                <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded text-xs">
                                                                    +{consultation.symptomes.length - 3}
                                                                </span>
                                                            )}
                                                            {consultation.maladies?.slice(0, 2).map((m) => (
                                                                <span key={m.id_maladie} className="px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded text-xs">
                                                                    {m.nom_maladie}
                                                                </span>
                                                            ))}
                                                        </div>

                                                        {consultation.observations_generales && (
                                                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-2">
                                                                {consultation.observations_generales}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Actions */}
                                                <div className="flex items-center gap-2">
                                                    {consultation.prescriptions?.length > 0 ? (
                                                        <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-xs font-medium">
                                                            {consultation.prescriptions.length} ordonnance(s)
                                                        </span>
                                                    ) : (
                                                        <Link
                                                            href={route('prescriptions.create', { consultation_id: consultation.id_consultation })}
                                                            className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full text-xs font-medium hover:bg-emerald-200 dark:hover:bg-emerald-900/50 transition-colors"
                                                        >
                                                            + Ordonnance
                                                        </Link>
                                                    )}
                                                    <Link
                                                        href={route('consultations.show', consultation.id_consultation)}
                                                        className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                        </svg>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Pagination */}
                                {consultations.links && consultations.links.length > 3 && (
                                    <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            Affichage de {consultations.from} à {consultations.to} sur {consultations.total} consultations
                                        </p>
                                        <div className="flex gap-1">
                                            {consultations.links.map((link, index) => (
                                                <Link
                                                    key={index}
                                                    href={link.url || '#'}
                                                    className={`px-3 py-1 rounded text-sm ${link.active ? 'bg-blue-600 text-white' : link.url ? 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600' : 'bg-gray-50 dark:bg-gray-800 text-gray-400 cursor-not-allowed'}`}
                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="text-center py-12">
                                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Aucune consultation</h3>
                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    {filters?.search ? 'Aucun résultat pour cette recherche.' : 'Commencez par créer une nouvelle consultation.'}
                                </p>
                                <div className="mt-6">
                                    <Link
                                        href={route('consultations.create')}
                                        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                                    >
                                        Nouvelle consultation
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
