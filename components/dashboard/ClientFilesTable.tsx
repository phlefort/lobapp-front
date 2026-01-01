import React from 'react';

export default function ClientFilesTable() {
    return (
        <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Dossiers Récents</h3>
                <a className="text-sm font-medium text-primary hover:text-blue-700" href="#">Voir tout</a>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Client</th>
                                <th className="px-6 py-4 font-semibold">Sujet</th>
                                <th className="px-6 py-4 font-semibold">Statut HATVP</th>
                                <th className="px-6 py-4 font-semibold">Dernière MàJ</th>
                                <th className="px-6 py-4 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {/* Row 1 */}
                            <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xs dark:bg-blue-900 dark:text-blue-300">FE</div>
                                        <div className="font-medium text-slate-900 dark:text-white">Fédération Énergie</div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                                    <span className="line-clamp-1">Projet de loi Nucléaire</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-900/30 dark:text-emerald-400">
                                        <span className="material-symbols-outlined text-[14px]">check_circle</span>
                                        Conforme
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-slate-500 dark:text-slate-400">Il y a 2h</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">more_vert</span></button>
                                </td>
                            </tr>
                            {/* Row 2 */}
                            <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs dark:bg-indigo-900 dark:text-indigo-300">AS</div>
                                        <div className="font-medium text-slate-900 dark:text-white">Assoc. Santé+</div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                                    <span className="line-clamp-1">PLFSS 2024</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20 dark:bg-amber-900/30 dark:text-amber-400">
                                        <span className="material-symbols-outlined text-[14px]">hourglass_empty</span>
                                        En attente
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-slate-500 dark:text-slate-400">Hier</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">more_vert</span></button>
                                </td>
                            </tr>
                            {/* Row 3 */}
                            <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-700 font-bold text-xs dark:bg-rose-900 dark:text-rose-300">TI</div>
                                        <div className="font-medium text-slate-900 dark:text-white">Tech Innovators</div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                                    <span className="line-clamp-1">Régulation IA Européenne</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-900/30 dark:text-emerald-400">
                                        <span className="material-symbols-outlined text-[14px]">check_circle</span>
                                        Conforme
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-slate-500 dark:text-slate-400">24 Oct</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">more_vert</span></button>
                                </td>
                            </tr>
                            {/* Row 4 */}
                            <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-xs dark:bg-slate-800 dark:text-slate-300">GP</div>
                                        <div className="font-medium text-slate-900 dark:text-white">Groupe Pharma</div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                                    <span className="line-clamp-1">Amendement Article 45</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/20 dark:bg-red-900/30 dark:text-red-400">
                                        <span className="material-symbols-outlined text-[14px]">priority_high</span>
                                        Incomplet
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-slate-500 dark:text-slate-400">22 Oct</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">more_vert</span></button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="border-t border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50">
                    <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                        <span>Affichage de 4 sur 42 dossiers</span>
                        <div className="flex gap-2">
                            <button className="rounded-md border border-slate-200 bg-white px-3 py-1 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700">Précédent</button>
                            <button className="rounded-md border border-slate-200 bg-white px-3 py-1 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700">Suivant</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
