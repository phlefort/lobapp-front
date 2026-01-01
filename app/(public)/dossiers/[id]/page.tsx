import { getDossier } from '@/lib/api';
import Link from 'next/link';

export default async function DossierPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const dossier = await getDossier(id);

    if (!dossier) {
        return (
            <div className="container mx-auto p-8">
                <div className="mb-4">
                    <Link href="/search" className="text-blue-600 hover:underline">← Retour à la recherche</Link>
                </div>
                <h1 className="text-2xl font-bold">Dossier introuvable</h1>
            </div>
        );
    }

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div className="border-b border-gray-100 dark:border-gray-800 pb-4 mb-4">
                <Link href="/search" className="text-blue-600 hover:underline">← Retour</Link>
                <span className="mx-2 text-gray-400">/</span>
                <span className="text-gray-500">Dossier {dossier.id}</span>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-sm">
                <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white leading-tight">{dossier.title}</h1>
                {dossier.nor_code && (
                    <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-md text-sm font-mono border border-gray-200">
                        NOR: {dossier.nor_code}
                    </span>
                )}
            </div>

            {/* Timestamp or other metadata could go here */}

            {/* Placeholder for Timeline */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Chronologie (Navette)</h2>
                <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded border border-dashed border-gray-300 dark:border-gray-700 text-center text-gray-500">
                    Visualisation de la navette parlementaire à venir...
                </div>
            </div>
        </div>
    );
}
