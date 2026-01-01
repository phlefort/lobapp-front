'use client';

export default function QuickActionsPanel() {
    return (
        <div className="flex flex-col gap-6">
            {/* Quick Launch Card */}
            <div className="bg-primary rounded-xl p-6 text-white shadow-lg shadow-blue-500/20 relative overflow-hidden">
                <div className="relative z-10 flex flex-col gap-4">
                    <h3 className="text-lg font-bold">Démarrer une nouvelle déclaration</h3>
                    <p className="text-blue-100 text-sm leading-relaxed">Suivez le guide étape par étape pour assurer la conformité HATVP de vos élus.</p>
                    <button className="bg-white text-primary font-bold py-2.5 px-4 rounded-lg w-full hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 mt-2">
                        <span className="material-symbols-outlined">play_arrow</span>
                        Lancer l'assistant
                    </button>
                </div>
                {/* Decorative bg */}
                <div className="absolute -right-6 -bottom-8 opacity-20">
                    <span className="material-symbols-outlined text-[150px]">rocket_launch</span>
                </div>
            </div>

            {/* Progress Tracker / Timeline */}
            <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-slate-200 dark:border-slate-800 p-6 flex-1 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Suivi en direct</h3>
                    <button className="text-slate-400 hover:text-slate-600"><span className="material-symbols-outlined">more_horiz</span></button>
                </div>
                <div className="relative pl-4 border-l-2 border-slate-100 dark:border-slate-700 space-y-8">
                    {/* Item 1 */}
                    <div className="relative">
                        <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full border-2 border-primary bg-white dark:bg-slate-800"></div>
                        <p className="text-xs text-slate-500 mb-1">Il y a 2 heures</p>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">Validation requise : Mandat M. Martin</p>
                        <p className="text-xs text-slate-500 mt-1">Le document a été pré-rempli et attend votre signature.</p>
                        <button className="mt-2 text-xs font-bold text-primary hover:underline">Examiner</button>
                    </div>
                    {/* Item 2 */}
                    <div className="relative">
                        <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full border-2 border-emerald-500 bg-emerald-500"></div>
                        <p className="text-xs text-slate-500 mb-1">Hier, 14:30</p>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">Rapport #REP-89 soumis</p>
                        <p className="text-xs text-slate-500 mt-1">Envoyé automatiquement au client "Groupe Énergie".</p>
                    </div>
                    {/* Item 3 */}
                    <div className="relative">
                        <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"></div>
                        <p className="text-xs text-slate-500 mb-1">22 Oct</p>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">Mise à jour législative détectée</p>
                        <p className="text-xs text-slate-500 mt-1">Loi finances : 3 nouveaux amendements impactants.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
