import React from 'react';

interface StatsGridProps {
    stats: {
        affinity: number; // percentage
        affinityChange: number; // percentage change
        presence: number; // percentage
        presenceChange: number; // percentage change
        influence: string; // e.g., "Top 5%"
        influenceLabel: string; // e.g., "Stable"
    };
}

export default function StatsGrid({ stats }: StatsGridProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Affinity */}
            <div className="bg-white dark:bg-surface-dark p-5 rounded-lg border border-border-light dark:border-border-dark shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start mb-2">
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Score d'Affinité</p>
                    <span className="material-symbols-outlined text-primary">pie_chart</span>
                </div>
                <div className="flex items-end gap-3">
                    <p className="text-slate-900 dark:text-white text-3xl font-bold">{stats.affinity}%</p>
                    <div className="flex items-center text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-1 bg-emerald-50 dark:bg-emerald-900/20 px-1.5 py-0.5 rounded">
                        <span className="material-symbols-outlined text-sm mr-0.5">trending_up</span>
                        <span>+{stats.affinityChange}%</span>
                    </div>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 mt-4">
                    <div className="bg-primary h-1.5 rounded-full" style={{ width: `${stats.affinity}%` }}></div>
                </div>
            </div>

            {/* Presence */}
            <div className="bg-white dark:bg-surface-dark p-5 rounded-lg border border-border-light dark:border-border-dark shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start mb-2">
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Taux de Présence</p>
                    <span className="material-symbols-outlined text-orange-500">schedule</span>
                </div>
                <div className="flex items-end gap-3">
                    <p className="text-slate-900 dark:text-white text-3xl font-bold">{stats.presence}%</p>
                    <div className="flex items-center text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-1 bg-emerald-50 dark:bg-emerald-900/20 px-1.5 py-0.5 rounded">
                        <span className="material-symbols-outlined text-sm mr-0.5">trending_up</span>
                        <span>+{stats.presenceChange}%</span>
                    </div>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 mt-4">
                    <div className="bg-orange-500 h-1.5 rounded-full" style={{ width: `${stats.presence}%` }}></div>
                </div>
            </div>

            {/* Influence */}
            <div className="bg-white dark:bg-surface-dark p-5 rounded-lg border border-border-light dark:border-border-dark shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start mb-2">
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Influence</p>
                    <span className="material-symbols-outlined text-purple-500">campaign</span>
                </div>
                <div className="flex items-end gap-3">
                    <p className="text-slate-900 dark:text-white text-3xl font-bold">{stats.influence}</p>
                    <span className="text-slate-500 dark:text-slate-500 text-sm font-medium mb-1">{stats.influenceLabel}</span>
                </div>
                <div className="flex gap-1 mt-4">
                    <div className="h-1.5 w-full bg-purple-500 rounded-l-full"></div>
                    <div className="h-1.5 w-full bg-purple-500"></div>
                    <div className="h-1.5 w-full bg-purple-500"></div>
                    <div className="h-1.5 w-full bg-purple-500 opacity-30 rounded-r-full"></div>
                </div>
            </div>
        </div>
    );
}
