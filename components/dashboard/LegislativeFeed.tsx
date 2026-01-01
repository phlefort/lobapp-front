import React from 'react';

export default function LegislativeFeed() {
    return (
        <div className="flex flex-col gap-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Veille Législative</h3>
            <div className="flex flex-col gap-3">
                {/* Feed Item 1 */}
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                    <div className="mb-2 flex items-center justify-between">
                        <span className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-900 dark:text-blue-300">Assemblée Nationale</span>
                        <span className="text-xs text-slate-400">10:45</span>
                    </div>
                    <h4 className="font-semibold text-slate-900 dark:text-white">Adoption de l'amendement n°234</h4>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Impacte direct le dossier <span className="font-medium text-slate-800 dark:text-slate-200">Énergie Verte</span>.</p>
                    <div className="mt-3 flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-slate-200 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCp89q35Kv5pR0YJP8ncHgY_2dt8S5C5hbwv6ZsdGYvKTASxNnh0sxQP6qf0BHk0erK0V53uDNKYd9SMinF7rzckEXc44S836kyDgpLR81fFPcnl4v3g_LAKaDKVbRz-LjawjhpDVsRGJslz0N135b-dRc07HxSSOxiOtcrUMEKJqJjc_UhbhVBzKu_i1WB7r5Ca61Bwy8VfC1xgrtW1akKImpUyJs1IbewJa0RxK2_KNGBsCeMhdFrEEfzCnElx7-CgHu-ZFxjmrP1")' }}></div>
                        <span className="text-xs text-slate-500">Déposé par M. Martin</span>
                    </div>
                </div>
                {/* Feed Item 2 */}
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                    <div className="mb-2 flex items-center justify-between">
                        <span className="rounded-md bg-purple-100 px-2 py-0.5 text-xs font-semibold text-purple-700 dark:bg-purple-900 dark:text-purple-300">Sénat</span>
                        <span className="text-xs text-slate-400">Hier</span>
                    </div>
                    <h4 className="font-semibold text-slate-900 dark:text-white">Commission des Affaires Sociales</h4>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Nouvelle audition programmée pour le PJL Bioéthique.</p>
                    <button className="mt-3 text-xs font-medium text-primary hover:underline">Voir le calendrier</button>
                </div>
                {/* Feed Item 3 */}
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                    <div className="mb-2 flex items-center justify-between">
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">Journal Officiel</span>
                        <span className="text-xs text-slate-400">Hier</span>
                    </div>
                    <h4 className="font-semibold text-slate-900 dark:text-white">Décret n°2024-105 publié</h4>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Mise en application immédiate pour le secteur bancaire.</p>
                </div>
            </div>
        </div>
    );
}
