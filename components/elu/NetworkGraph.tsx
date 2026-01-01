import React from 'react';

export default function NetworkGraph() {
    return (
        <div className="bg-white dark:bg-surface-dark p-6 rounded-lg border border-border-light dark:border-border-dark shadow-sm">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-slate-900 dark:text-white text-lg font-bold">Réseau d'Influence</h3>
                <button className="text-primary text-xs font-bold hover:underline">Voir tout</button>
            </div>
            <div className="relative h-48 w-full bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden flex items-center justify-center border border-slate-100 dark:border-slate-800">
                {/* Abstract Graph Representation using SVG */}
                <svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    {/* Lines */}
                    <line x1="150" y1="100" x2="100" y2="60" stroke="#cbd5e1" strokeWidth="1" />
                    <line x1="150" y1="100" x2="200" y2="60" stroke="#cbd5e1" strokeWidth="1" />
                    <line x1="150" y1="100" x2="100" y2="140" stroke="#cbd5e1" strokeWidth="1" />
                    <line x1="150" y1="100" x2="200" y2="140" stroke="#cbd5e1" strokeWidth="1" />
                    <line x1="150" y1="100" x2="240" y2="100" stroke="#cbd5e1" strokeWidth="1" />

                    {/* Nodes */}
                    {/* Center Node (The Official) */}
                    <circle cx="150" cy="100" r="12" fill="#135bec" />
                    <text x="150" y="125" textAnchor="middle" fontSize="8" fontFamily="Public Sans" fill="#64748b">Jean D.</text>

                    {/* Connected Nodes */}
                    <circle cx="100" cy="60" r="8" fill="#10b981" fillOpacity="0.8" />
                    <circle cx="200" cy="60" r="8" fill="#10b981" fillOpacity="0.8" />
                    <circle cx="100" cy="140" r="8" fill="#ef4444" fillOpacity="0.8" /> {/* Opposition */}
                    <circle cx="200" cy="140" r="8" fill="#f59e0b" fillOpacity="0.8" />
                    <circle cx="240" cy="100" r="6" fill="#64748b" fillOpacity="0.6" />
                </svg>
            </div>
            <div className="flex gap-4 mt-4 text-xs text-slate-500 dark:text-slate-400 justify-center">
                <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span>Alliés</div>
                <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span>Opposants</div>
            </div>
        </div>
    );
}
