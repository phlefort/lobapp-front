import Link from 'next/link';
import React from 'react';

export default function Sidebar() {
    return (
        <aside className="w-64 bg-surface-light dark:bg-surface-dark border-r border-border-light dark:border-border-dark flex-shrink-0 flex flex-col transition-colors duration-200">
            <div className="p-6 flex items-center gap-3">
                <div className="bg-primary/10 dark:bg-primary/20 p-2 rounded-lg text-primary">
                    <span className="material-symbols-outlined icon-fill">gavel</span>
                </div>
                <div>
                    <h1 className="text-lg font-bold tracking-tight">LegalDesk</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Gestion Publique</p>
                </div>
            </div>
            <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
                <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary font-medium group transition-colors">
                    <span className="material-symbols-outlined icon-fill text-[20px]">dashboard</span>
                    <span className="text-sm">Tableau de bord</span>
                </Link>
                <Link href="/recherche" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors font-medium">
                    <span className="material-symbols-outlined text-[20px]">library_books</span>
                    <span className="text-sm">Textes législatifs</span>
                </Link>
                <Link href="/dossiers" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors font-medium">
                    <span className="material-symbols-outlined text-[20px]">folder_shared</span>
                    <span className="text-sm">Dossiers clients</span>
                    <span className="ml-auto bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">3</span>
                </Link>
                <Link href="/acteurs" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors font-medium">
                    <span className="material-symbols-outlined text-[20px]">supervisor_account</span>
                    <span className="text-sm">Annuaire Élus</span>
                </Link>
                <div className="pt-4 pb-2">
                    <p className="px-3 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Espace de travail</p>
                </div>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors font-medium">
                    <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                    <span className="text-sm">Agenda</span>
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors font-medium">
                    <span className="material-symbols-outlined text-[20px]">task</span>
                    <span className="text-sm">Tâches</span>
                </Link>
            </nav>
            <div className="p-4 border-t border-border-light dark:border-border-dark">
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors font-medium">
                    <span className="material-symbols-outlined text-[20px]">settings</span>
                    <span className="text-sm">Paramètres</span>
                </Link>
            </div>
        </aside>
    );
}
