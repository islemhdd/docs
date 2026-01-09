import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Dashboard({ stats, searchResults, searchQuery, recentPatients }) {
    const [search, setSearch] = useState(searchQuery || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('dashboard'), { search }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Tableau de Bord
                </h2>
            }
        >
            <Head title="Tableau de Bord" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
                        <div className="bg-gradient-to-br from-blue-500 to-blue-600 overflow-hidden shadow-lg rounded-xl">
                            <div className="p-6 text-white">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0 bg-blue-400/30 rounded-full p-3">
                                        <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                    </div>
                                    <div className="ml-5">
                                        <p className="text-blue-100 text-sm font-medium">Total Patients</p>
                                        <p className="text-3xl font-bold">{stats?.totalPatients || 0}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 overflow-hidden shadow-lg rounded-xl">
                            <div className="p-6 text-white">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0 bg-emerald-400/30 rounded-full p-3">
                                        <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                        </svg>
                                    </div>
                                    <div className="ml-5">
                                        <p className="text-emerald-100 text-sm font-medium">Total Consultations</p>
                                        <p className="text-3xl font-bold">{stats?.totalConsultations || 0}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-purple-500 to-purple-600 overflow-hidden shadow-lg rounded-xl">
                            <div className="p-6 text-white">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0 bg-purple-400/30 rounded-full p-3">
                                        <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div className="ml-5">
                                        <p className="text-purple-100 text-sm font-medium">Consultations Aujourd'hui</p>
                                        <p className="text-3xl font-bold">{stats?.todayConsultations || 0}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Search Section */}
                    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 mb-8">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Rechercher un Patient
                        </h3>
                        <form onSubmit={handleSearch} className="flex gap-4">
                            <div className="flex-1">
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Nom, prénom ou téléphone..."
                                    className="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                            </div>
                            <button
                                type="submit"
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                            >
                                Rechercher
                            </button>
                            <Link
                                href={route('patients.create')}
                                className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
                            >
                                + Nouveau Patient
                            </Link>
                        </form>

                        {/* Search Results */}
                        {searchResults && searchResults.length > 0 && (
                            <div className="mt-6">
                                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                                    Résultats de recherche ({searchResults.length})
                                </h4>
                                <div className="grid gap-3">
                                    {searchResults.map((patient) => (
                                        <Link
                                            key={patient.id_patient}
                                            href={route('patients.show', patient.id_patient)}
                                            className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${patient.sexe === 'H' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                                                    {patient.prenom[0]}{patient.nom[0]}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-gray-900 dark:text-white">
                                                        {patient.prenom} {patient.nom}
                                                    </p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                                        {patient.telephone || 'Pas de téléphone'}
                                                    </p>
                                                </div>
                                            </div>
                                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                            </svg>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}

                        {searchQuery && searchResults?.length === 0 && (
                            <div className="mt-6 text-center py-8 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <p className="mt-2 text-gray-500 dark:text-gray-400">Aucun patient trouvé</p>
                                <Link
                                    href={route('patients.create')}
                                    className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                                >
                                    Créer un nouveau patient
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                        {/* Gender Distribution */}
                        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                Répartition par Sexe
                            </h3>
                            <div className="flex items-center justify-center gap-8">
                                <div className="text-center">
                                    <div className="w-24 h-24 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-2">
                                        <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                                            {stats?.byGender?.H || 0}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 dark:text-gray-400 font-medium">Hommes</p>
                                </div>
                                <div className="text-center">
                                    <div className="w-24 h-24 rounded-full bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center mb-2">
                                        <span className="text-3xl font-bold text-pink-600 dark:text-pink-400">
                                            {stats?.byGender?.F || 0}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 dark:text-gray-400 font-medium">Femmes</p>
                                </div>
                            </div>
                        </div>

                        {/* Age Distribution */}
                        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                Répartition par Âge
                            </h3>
                            <div className="space-y-4">
                                {['0-17', '18-35', '36-50', '51+'].map((ageGroup) => {
                                    const count = stats?.byAge?.[ageGroup] || 0;
                                    const total = Object.values(stats?.byAge || {}).reduce((a, b) => a + b, 0) || 1;
                                    const percentage = Math.round((count / total) * 100);
                                    return (
                                        <div key={ageGroup}>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-gray-600 dark:text-gray-400">{ageGroup} ans</span>
                                                <span className="font-medium text-gray-900 dark:text-white">{count}</span>
                                            </div>
                                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                <div
                                                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                                                    style={{ width: `${percentage}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Recent Patients */}
                    {recentPatients && recentPatients.length > 0 && (
                        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    Patients Récents
                                </h3>
                                <Link
                                    href={route('patients.index')}
                                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                                >
                                    Voir tous →
                                </Link>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead>
                                        <tr>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Patient</th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Téléphone</th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Dernière Consultation</th>
                                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                        {recentPatients.map((patient) => (
                                            <tr key={patient.id_patient} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                                <td className="px-4 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium ${patient.sexe === 'H' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                                                            {patient.prenom[0]}
                                                        </div>
                                                        <div className="ml-3">
                                                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                                                                {patient.prenom} {patient.nom}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                                    {patient.telephone || '-'}
                                                </td>
                                                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                                    {patient.consultations?.[0]?.date_consultation 
                                                        ? new Date(patient.consultations[0].date_consultation).toLocaleDateString('fr-FR')
                                                        : '-'
                                                    }
                                                </td>
                                                <td className="px-4 py-4 whitespace-nowrap text-right text-sm">
                                                    <Link
                                                        href={route('patients.show', patient.id_patient)}
                                                        className="text-blue-600 hover:text-blue-900 dark:hover:text-blue-400 font-medium"
                                                    >
                                                        Voir dossier
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
