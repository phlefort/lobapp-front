'use client';

import { useState, useEffect } from 'react';
import ActorCard from '@/components/acteurs/ActorCard';

interface Actor {
    uid: string;
    nom: string;
    prenom: string;
    civ: string | null;
}

export default function ActeursPage() {
    const [actors, setActors] = useState<Actor[]>([]);
    const [query, setQuery] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);

    const fetchActors = async (searchQuery: string = '', currentPage: number = 1) => {
        setIsLoading(true);
        try {
            const params = new URLSearchParams({
                page: currentPage.toString(),
                per_page: '20'
            });
            if (searchQuery) {
                params.append('q', searchQuery);
            }

            const response = await fetch(`http://127.0.0.1:8001/acteurs/?${params}`);
            if (response.ok) {
                const data = await response.json();
                setActors(data.actors);
                setTotal(data.total);
                setTotalPages(data.total_pages);
                setPage(data.page);
            } else {
                console.error('Failed to fetch actors');
                setActors([]);
            }
        } catch (error) {
            console.error('Error fetching actors:', error);
            setActors([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchActors();
    }, []);

    const handleSearch = () => {
        setPage(1);
        fetchActors(query, 1);
    };

    const handlePageChange = (newPage: number) => {
        fetchActors(query, newPage);
    };

    return (
        <div className="bg-white dark:bg-[#1a2233] min-h-screen">
            {/* Header Section */}
            <div className="border-b border-[#dbdfe6] dark:border-gray-800 pt-8 pb-4 px-8">
                <div className="max-w-6xl mx-auto w-full">
                    <div className="flex flex-col gap-2 mb-6">
                        <h1 className="text-[#111318] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">
                            Annuaire des Élus
                        </h1>
                        <p className="text-[#616f89] dark:text-gray-400 text-base font-normal">
                            Explorez tous les élus en base de données
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="relative w-full max-w-3xl mb-8">
                        <div className="flex w-full items-stretch rounded-xl h-14 bg-[#f0f2f4] dark:bg-gray-800 hover:ring-2 hover:ring-primary/20 focus-within:ring-2 focus-within:ring-primary transition-all overflow-hidden">
                            <div className="flex items-center justify-center pl-4 pr-2 text-[#616f89] dark:text-gray-400">
                                <span className="material-symbols-outlined">search</span>
                            </div>
                            <input
                                className="flex-1 bg-transparent border-none text-[#111318] dark:text-white placeholder:text-[#616f89] dark:placeholder:text-gray-500 focus:ring-0 text-lg"
                                placeholder="Rechercher un élu par nom..."
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            />
                            <div className="flex items-center pr-2">
                                <button
                                    className="size-8 flex items-center justify-center rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-[#616f89] transition-colors"
                                    title="Clear search"
                                    onClick={() => {
                                        setQuery('');
                                        fetchActors('', 1);
                                    }}
                                >
                                    <span className="material-symbols-outlined text-[20px]">close</span>
                                </button>
                            </div>
                            <button
                                onClick={handleSearch}
                                disabled={isLoading}
                                className="bg-primary hover:bg-blue-700 text-white font-bold px-6 py-2 m-1.5 rounded-lg transition-colors disabled:opacity-50"
                            >
                                {isLoading ? '...' : 'Rechercher'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="px-8 py-6">
                <div className="max-w-6xl mx-auto w-full">
                    {/* Results Info */}
                    <div className="mb-4 text-sm text-slate-600 dark:text-slate-400">
                        {isLoading ? (
                            'Chargement...'
                        ) : (
                            `${total} élu${total > 1 ? 's' : ''} trouvé${total > 1 ? 's' : ''}`
                        )}
                    </div>

                    {/* Actor Grid */}
                    {!isLoading && actors.length === 0 ? (
                        <div className="bg-white dark:bg-slate-800 p-12 rounded-lg border border-slate-200 dark:border-slate-700 text-center">
                            <span className="material-symbols-outlined text-5xl text-slate-400 mb-4 block">
                                manage_search
                            </span>
                            <p className="text-slate-500 dark:text-slate-400 text-lg">
                                Aucun élu trouvé
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            {actors.map((actor) => (
                                <ActorCard key={actor.uid} actor={actor} />
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {totalPages > 1 && !isLoading && (
                        <div className="flex justify-center items-center gap-2 mt-8">
                            <button
                                onClick={() => handlePageChange(page - 1)}
                                disabled={page === 1}
                                className="px-4 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                            >
                                Précédent
                            </button>
                            <span className="text-slate-600 dark:text-slate-400">
                                Page {page} sur {totalPages}
                            </span>
                            <button
                                onClick={() => handlePageChange(page + 1)}
                                disabled={page === totalPages}
                                className="px-4 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                            >
                                Suivant
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
