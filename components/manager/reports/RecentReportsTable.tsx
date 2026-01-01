'use client';

export default function RecentReportsTable() {
    return (
        <div className="xl:col-span-2 bg-white dark:bg-[#1a202c] rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Rapports Récents</h3>
                {/* Local Search Bar */}
                <div className="relative w-full sm:w-auto">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                        <span className="material-symbols-outlined text-lg">filter_list</span>
                    </span>
                    <input className="w-full sm:w-64 pl-9 pr-4 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-1 focus:ring-primary focus:border-primary transition-all focus:outline-none" placeholder="Filtrer..." type="text" />
                </div>
            </div>
            <div className="overflow-x-auto flex-1">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
                            <th className="px-6 py-4">Nom du Rapport</th>
                            <th className="px-6 py-4">Client / Entité</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4 text-center">Statut</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {/* Row 1 */}
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg">
                                        <span className="material-symbols-outlined text-xl">description</span>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-900 dark:text-white">Analyse PLF 2024</p>
                                        <p className="text-xs text-slate-500">Ref: #REP-2023-89</p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-slate-600 dark:text-slate-300 font-medium">Groupe Énergie</td>
                            <td className="px-6 py-4 text-slate-500 text-sm">24 Oct 2023</td>
                            <td className="px-6 py-4 text-center">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-100 dark:border-blue-800">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                                    En cours
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="text-slate-400 hover:text-primary transition-colors p-1"><span className="material-symbols-outlined">edit</span></button>
                                <button className="text-slate-400 hover:text-red-500 transition-colors p-1"><span className="material-symbols-outlined">delete</span></button>
                            </td>
                        </tr>
                        {/* Row 2 */}
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-lg">
                                        <span className="material-symbols-outlined text-xl">verified</span>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-900 dark:text-white">Déclaration Intérêts J.Dupont</p>
                                        <p className="text-xs text-slate-500">Ref: #HATVP-992</p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-slate-600 dark:text-slate-300 font-medium">Jean Dupont</td>
                            <td className="px-6 py-4 text-slate-500 text-sm">22 Oct 2023</td>
                            <td className="px-6 py-4 text-center">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 border border-emerald-100 dark:border-emerald-800">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                    Validé
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="text-slate-400 hover:text-primary transition-colors p-1"><span className="material-symbols-outlined">download</span></button>
                            </td>
                        </tr>
                        {/* Row 3 */}
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg">
                                        <span className="material-symbols-outlined text-xl">edit_document</span>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-900 dark:text-white">Note de Synthèse Mobilité</p>
                                        <p className="text-xs text-slate-500">Ref: #NOTE-2023-12</p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-slate-600 dark:text-slate-300 font-medium">Transport Corp</td>
                            <td className="px-6 py-4 text-slate-500 text-sm">20 Oct 2023</td>
                            <td className="px-6 py-4 text-center">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
                                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                                    Brouillon
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="text-slate-400 hover:text-primary transition-colors p-1"><span className="material-symbols-outlined">edit</span></button>
                            </td>
                        </tr>
                        {/* Row 4 */}
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg">
                                        <span className="material-symbols-outlined text-xl">description</span>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-900 dark:text-white">Veille Législative Santé</p>
                                        <p className="text-xs text-slate-500">Ref: #VEILLE-441</p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-slate-600 dark:text-slate-300 font-medium">Fédération Santé</td>
                            <td className="px-6 py-4 text-slate-500 text-sm">18 Oct 2023</td>
                            <td className="px-6 py-4 text-center">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-100 dark:border-blue-800">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                                    En cours
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="text-slate-400 hover:text-primary transition-colors p-1"><span className="material-symbols-outlined">edit</span></button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex justify-center">
                <button className="text-sm font-medium text-primary hover:text-blue-700 transition-colors flex items-center gap-2">
                    Voir tous les rapports <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
            </div>
        </div>
    );
}
