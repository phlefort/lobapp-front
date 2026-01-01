import Link from 'next/link';
import React from 'react';

export default function TopNavbar() {
    return (
        <header className="h-16 bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark flex items-center justify-between px-6 shrink-0 z-20">
            {/* Left: Breadcrumbs / Title */}
            <div className="flex items-center gap-4">
                <button className="lg:hidden text-slate-500 hover:text-slate-700">
                    <span className="material-symbols-outlined">menu</span>
                </button>
                <div className="hidden md:flex items-center text-sm text-slate-500 dark:text-slate-400">
                    <span>Espace Maître</span>
                    <span className="material-symbols-outlined text-base mx-1">chevron_right</span>
                    <span className="font-medium text-slate-900 dark:text-white">Vue d'ensemble</span>
                </div>
            </div>
            {/* Center: Global Search */}
            <div className="flex-1 max-w-xl mx-4 hidden md:block">
                <div className="relative group">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary">search</span>
                    </span>
                    <input className="block w-full pl-10 pr-3 py-2 rounded-lg bg-background-light dark:bg-background-dark border-transparent focus:border-primary focus:bg-white dark:focus:bg-[#1C2533] focus:ring-0 sm:text-sm text-slate-900 dark:text-white placeholder-slate-500 transition-all duration-200" placeholder="Rechercher un texte de loi, un client, un dossier..." type="text" />
                    <div className="absolute inset-y-0 right-0 pr-2 flex items-center">
                        <kbd className="inline-flex items-center border border-slate-200 dark:border-slate-700 rounded px-2 text-xs font-sans font-medium text-slate-400">⌘K</kbd>
                    </div>
                </div>
            </div>
            {/* Right: Actions & Profile */}
            <div className="flex items-center gap-4">
                <button className="relative p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                    <span className="material-symbols-outlined">notifications</span>
                    <span className="absolute top-2 right-2.5 block h-2 w-2 rounded-full ring-2 ring-white dark:ring-surface-dark bg-red-500"></span>
                </button>
                <div className="h-8 w-px bg-border-light dark:border-border-dark mx-1"></div>
                <button className="flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg p-1.5 transition-colors">
                    <div className="h-9 w-9 rounded-full bg-cover bg-center border border-slate-200 dark:border-slate-600" data-alt="Portrait of a professional man in a suit" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCdkqArkBvsNQlV5-bapYQTODy9TucvQGNTtMr44Q1TulQ5089wWlcyimbd0C-uhUh7uJlfx9KGHCJ4CHS7xX9I90EQ3WO_j9uBBj2GJ7o9xrX5PJ8nq54qsgeOphLmKfNkwjilMD_x9SLitf-3_BBbPGjRXO2eJoSoNxoMf6QP0cPN0S5XkOiwILGXJaNnnQmbLNwxdfvRRO_-jXfhdNB1cnBD7oTdG9iEXAhsfOu7rlwyanFpLrb8KDsswAjBfEXpK4k17E6yAjsy')" }}></div>
                    <div className="hidden lg:block text-left">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white leading-none">Me. Delacroix</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-none">Avocat Associé</p>
                    </div>
                    <span className="material-symbols-outlined text-slate-400">expand_more</span>
                </button>
            </div>
        </header>
    );
}
