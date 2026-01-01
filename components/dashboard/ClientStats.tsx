import React from 'react';

export default function ClientStats() {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-primary dark:bg-blue-900/20">
                        <span className="material-symbols-outlined">folder_open</span>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Dossiers Actifs</p>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">42</h3>
                    </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                    <span className="flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full dark:bg-emerald-900/20 dark:text-emerald-400">
                        <span className="material-symbols-outlined text-[14px] mr-1">trending_up</span>
                        +2 cette semaine
                    </span>
                </div>
            </div>
            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400">
                        <span className="material-symbols-outlined">bookmark_added</span>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Amendements Suivis</p>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">156</h3>
                    </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                    <span className="flex items-center text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded-full dark:bg-purple-900/20 dark:text-purple-400">
                        <span className="material-symbols-outlined text-[14px] mr-1">new_releases</span>
                        +12 nouveaux
                    </span>
                </div>
            </div>
            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400">
                        <span className="material-symbols-outlined">warning</span>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Déclarations HATVP</p>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">5</h3>
                    </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                    <span className="flex items-center text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-full dark:bg-orange-900/20 dark:text-orange-400">
                        <span className="material-symbols-outlined text-[14px] mr-1">schedule</span>
                        À valider d'urgence
                    </span>
                </div>
            </div>
        </div>
    );
}
