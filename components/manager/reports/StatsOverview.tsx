'use client';

export default function StatsOverview() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-[#1a202c] rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-2 relative overflow-hidden group">
                <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <span className="material-symbols-outlined text-6xl text-primary">gavel</span>
                </div>
                <p className="text-slate-500 dark:text-slate-400 font-medium text-sm uppercase tracking-wider">Mandats Actifs</p>
                <div className="flex items-end gap-3">
                    <span className="text-4xl font-bold text-slate-900 dark:text-white">124</span>
                    <span className="text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-0.5 rounded text-xs font-bold mb-1.5 flex items-center gap-0.5">
                        <span className="material-symbols-outlined text-[14px]">trending_up</span>
                        12%
                    </span>
                </div>
            </div>
            <div className="bg-white dark:bg-[#1a202c] rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-2 relative overflow-hidden group">
                <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <span className="material-symbols-outlined text-6xl text-orange-500">pending_actions</span>
                </div>
                <p className="text-slate-500 dark:text-slate-400 font-medium text-sm uppercase tracking-wider">Rapports en Attente</p>
                <div className="flex items-end gap-3">
                    <span className="text-4xl font-bold text-slate-900 dark:text-white">8</span>
                    <span className="text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/30 px-2 py-0.5 rounded text-xs font-bold mb-1.5 flex items-center gap-0.5">
                        <span className="material-symbols-outlined text-[14px]">priority_high</span>
                        Urgent
                    </span>
                </div>
            </div>
            <div className="bg-white dark:bg-[#1a202c] rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-2 relative overflow-hidden group">
                <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <span className="material-symbols-outlined text-6xl text-blue-500">description</span>
                </div>
                <p className="text-slate-500 dark:text-slate-400 font-medium text-sm uppercase tracking-wider">Déclarations HATVP</p>
                <div className="flex items-end gap-3">
                    <span className="text-4xl font-bold text-slate-900 dark:text-white">45</span>
                    <span className="text-slate-500 dark:text-slate-400 text-sm mb-1.5">cette année</span>
                </div>
            </div>
        </div>
    );
}
