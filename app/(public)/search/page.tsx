import { search } from '@/lib/api';
import SearchBar from '@/components/SearchBar';
import Link from 'next/link';

export default async function SearchPage({
    searchParams,
}: {
    searchParams: Promise<{ q: string }>;
}) {
    const params = await searchParams; // In Next.js 15 this is a promise
    const query = params.q || '';
    const results = await search(query);

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div className="py-8">
                <SearchBar />
            </div>

            <div className="flex items-baseline justify-between">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Résultats pour <span className="text-blue-600">"{query}"</span></h1>
                <span className="text-sm text-gray-500">{results.length} résultats</span>
            </div>

            <div className="space-y-4">
                {results.length === 0 && (
                    <p className="text-gray-500">Aucun résultat trouvé.</p>
                )}
                {results.map((r, i) => (
                    <div key={i} className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-2 mb-2">
                            <span className={`text-xs font-medium px-2.5 py-0.5 rounded uppercase ${r.source_type === 'dossier' ? 'bg-purple-100 text-purple-800' :
                                    r.source_type === 'amendment' ? 'bg-blue-100 text-blue-800' :
                                        'bg-gray-100 text-gray-800'
                                }`}>
                                {r.source_type}
                            </span>
                            <span className="text-sm text-gray-400">ID: {r.source_id}</span>
                        </div>

                        <h3 className="text-xl font-semibold mb-2">
                            <Link href={`/${r.source_type}s/${r.source_id}`} className="hover:text-blue-600 dark:text-white dark:hover:text-blue-400">
                                {r.title}
                            </Link>
                        </h3>

                        <div
                            className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 prose dark:prose-invert max-w-none"
                            dangerouslySetInnerHTML={{ __html: r.snippet }}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}
