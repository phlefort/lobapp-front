'use client';

import { useState } from 'react';
import ResultCard from '@/components/advanced-search/ResultCard';

export default function AdvancedSearchPage() {
    const [activeTab, setActiveTab] = useState('textes');
    const [query, setQuery] = useState('Transition énergétique');
    const [results, setResults] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const handleSearch = async () => {
        setIsLoading(true);
        try {
            const response = await fetch(`http://127.0.0.1:8001/search/?q=${encodeURIComponent(query)}`);
            if (response.ok) {
                const data = await response.json();
                setResults(data);
            } else {
                console.error('Search failed');
                setResults([]);
            }
        } catch (error) {
            console.error('Error searching:', error);
            setResults([]);
        } finally {
            setIsLoading(false);
        }
    };

    // Initial search on mount
    // useEffect(() => { handleSearch(); }, []); // Optional: strict mode might trigger twice

    return (
        <>
            {/* Page Heading & Main Search */}
            <div className="bg-white dark:bg-[#1a2233] border-b border-[#dbdfe6] dark:border-gray-800 pt-8 pb-4 px-8 z-10 shrink-0">
                <div className="max-w-6xl mx-auto w-full">
                    {/* Heading */}
                    <div className="flex flex-col gap-2 mb-6">
                        <h1 className="text-[#111318] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">Recherche Avancée</h1>
                        <p className="text-[#616f89] dark:text-gray-400 text-base font-normal">Explorez les textes législatifs, dossiers clients et profils d'élus.</p>
                    </div>
                    {/* Search Bar */}
                    <div className="relative w-full max-w-3xl mb-8">
                        <div className="flex w-full items-stretch rounded-xl h-14 bg-[#f0f2f4] dark:bg-gray-800 hover:ring-2 hover:ring-primary/20 focus-within:ring-2 focus-within:ring-primary transition-all overflow-hidden">
                            <div className="flex items-center justify-center pl-4 pr-2 text-[#616f89] dark:text-gray-400">
                                <span className="material-symbols-outlined">search</span>
                            </div>
                            <input
                                className="flex-1 bg-transparent border-none text-[#111318] dark:text-white placeholder:text-[#616f89] dark:placeholder:text-gray-500 focus:ring-0 text-lg"
                                placeholder="Mots-clés, n° de loi, nom d'élu..."
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            />
                            <div className="flex items-center pr-2">
                                <button
                                    className="size-8 flex items-center justify-center rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-[#616f89] transition-colors"
                                    title="Clear search"
                                    onClick={() => setQuery('')}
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
                    {/* Tabs */}
                    <div className="flex border-b border-[#dbdfe6] dark:border-gray-700 gap-8">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); setActiveTab('textes'); }}
                            className={`flex flex-col items-center justify-center border-b-[3px] pb-3 px-2 transition-colors ${activeTab === 'textes' ? 'border-b-primary text-primary' : 'border-b-transparent text-[#616f89] dark:text-gray-400 hover:text-[#111318] dark:hover:text-gray-200'}`}
                        >
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-[20px]">description</span>
                                <p className="text-sm font-bold leading-normal tracking-[0.015em]">Textes Législatifs</p>
                                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${activeTab === 'textes' ? 'bg-primary/10 text-primary' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}`}>124</span>
                            </div>
                        </a>
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); setActiveTab('dossiers'); }}
                            className={`flex flex-col items-center justify-center border-b-[3px] pb-3 px-2 transition-colors ${activeTab === 'dossiers' ? 'border-b-primary text-primary' : 'border-b-transparent text-[#616f89] dark:text-gray-400 hover:text-[#111318] dark:hover:text-gray-200'}`}
                        >
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-[20px]">folder_shared</span>
                                <p className="text-sm font-bold leading-normal tracking-[0.015em]">Dossiers Clients</p>
                                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${activeTab === 'dossiers' ? 'bg-primary/10 text-primary' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}`}>12</span>
                            </div>
                        </a>
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); setActiveTab('profils'); }}
                            className={`flex flex-col items-center justify-center border-b-[3px] pb-3 px-2 transition-colors ${activeTab === 'profils' ? 'border-b-primary text-primary' : 'border-b-transparent text-[#616f89] dark:text-gray-400 hover:text-[#111318] dark:hover:text-gray-200'}`}
                        >
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-[20px]">groups</span>
                                <p className="text-sm font-bold leading-normal tracking-[0.015em]">Profils Élus</p>
                                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${activeTab === 'profils' ? 'bg-primary/10 text-primary' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}`}>45</span>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
            {/* Chips / Quick Filters (Mobile/Tablet visible or extra filters) */}
            <div className="bg-background-light dark:bg-background-dark py-4 px-8 border-b border-[#dbdfe6] dark:border-gray-800 lg:hidden overflow-x-auto">
                <div className="flex gap-3 min-w-max">
                    <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-[#1a2233] border border-[#dbdfe6] dark:border-gray-700 pl-3 pr-2 shadow-sm">
                        <span className="text-[#111318] dark:text-white text-sm font-medium">Date: 2023-2024</span>
                        <span className="material-symbols-outlined text-gray-500 text-[18px]">expand_more</span>
                    </button>
                    <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-[#1a2233] border border-[#dbdfe6] dark:border-gray-700 pl-3 pr-2 shadow-sm">
                        <span className="text-[#111318] dark:text-white text-sm font-medium">Statut: Actif</span>
                        <span className="material-symbols-outlined text-gray-500 text-[18px]">expand_more</span>
                    </button>
                </div>
            </div>
            {/* Results List */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8">
                <div className="max-w-6xl mx-auto flex flex-col gap-4">
                    {/* Result Toolbar */}
                    <div className="flex justify-between items-center mb-2">
                        <p className="text-sm text-[#616f89] dark:text-gray-400">Affichage de <span className="font-bold text-[#111318] dark:text-white">{results.length > 0 ? '1' : '0'}-{results.length}</span> sur <span className="font-bold text-[#111318] dark:text-white">{results.length}</span> résultats</p>
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-[#616f89] dark:text-gray-400">Trier par:</span>
                            <select className="bg-transparent border-none text-sm font-bold text-[#111318] dark:text-white focus:ring-0 cursor-pointer p-0 pr-6">
                                <option>Pertinence</option>
                                <option>Date (Récent)</option>
                                <option>Date (Ancien)</option>
                            </select>
                            <div className="flex bg-white dark:bg-[#1a2233] rounded-md border border-[#dbdfe6] dark:border-gray-700 ml-2">
                                <button className="p-1.5 text-primary bg-gray-50 dark:bg-gray-800 rounded-l-md"><span className="material-symbols-outlined text-[20px]">list</span></button>
                                <button className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"><span className="material-symbols-outlined text-[20px]">grid_view</span></button>
                            </div>
                        </div>
                    </div>

                    {results.length === 0 && !isLoading && (
                        <div className="text-center py-20">
                            <p className="text-gray-500">Aucun résultat trouvé pour "{query}"</p>
                        </div>
                    )}

                    {results.map((result, index) => (
                        <ResultCard
                            key={index}
                            status="Inconnu" // Placeholder not in API
                            statusColor="gray" // Placeholder
                            date="-" // Placeholder
                            code={`ID ${result.source_id}`}
                            title={result.title}
                            snippet={result.snippet} // Caution: check if HTML needs sanitization or if ResultCard handles it
                            tags={[result.source_type]}
                        />
                    ))}

                    {/* Pagination - hidden for now as mock was hardcoded */}
                    {results.length > 50 && (
                        <div className="flex items-center justify-center gap-2 mt-8 mb-10">
                            <button className="flex items-center justify-center size-9 rounded-lg border border-[#dbdfe6] dark:border-gray-700 text-[#616f89] dark:text-gray-400 hover:bg-[#f0f2f4] dark:hover:bg-gray-700">
                                <span className="material-symbols-outlined text-[20px]">chevron_left</span>
                            </button>
                            <button className="flex items-center justify-center size-9 rounded-lg bg-primary text-white font-bold text-sm">1</button>
                            {/* ... more numbers */}
                            <button className="flex items-center justify-center size-9 rounded-lg border border-[#dbdfe6] dark:border-gray-700 text-[#616f89] dark:text-gray-400 hover:bg-[#f0f2f4] dark:hover:bg-gray-700">
                                <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
