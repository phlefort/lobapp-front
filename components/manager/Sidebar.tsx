'use client';
import Link from 'next/link';

export default function Sidebar() {
    return (
        <aside className="w-64 bg-white dark:bg-[#1a202c] border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between h-full z-20 flex-shrink-0 transition-colors duration-200 fixed left-0 top-0 bottom-0">
            <div className="flex flex-col gap-4 p-4">
                {/* User Profile / App Header */}
                <div className="flex gap-3 items-center mb-6">
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-2 ring-slate-100 dark:ring-slate-700 bg-gray-200">
                        {/* Placeholder avatar */}
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-slate-900 dark:text-white text-base font-bold leading-normal">HATVP Manager</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">Admin</p>
                    </div>
                </div>

                {/* Navigation Links */}
                <nav className="flex flex-col gap-2">
                    <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
                        <span className="material-symbols-outlined text-slate-500 group-hover:text-primary dark:text-slate-400">dashboard</span>
                        <p className="text-sm font-medium leading-normal">Tableau de bord</p>
                    </Link>
                    <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
                        <span className="material-symbols-outlined text-slate-500 group-hover:text-primary dark:text-slate-400">gavel</span>
                        <p className="text-sm font-medium leading-normal">Textes Législatifs</p>
                    </a>
                    <Link href="/manager/texts/404/amendments/12b" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
                        <span className="material-symbols-outlined text-slate-500 group-hover:text-primary dark:text-slate-400">gavel</span>
                        <p className="text-sm font-medium leading-normal">Amendements</p>
                    </Link>
                    <Link href="/manager/clients" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
                        <span className="material-symbols-outlined text-slate-500 group-hover:text-primary dark:text-slate-400">folder_open</span>
                        <p className="text-sm font-medium leading-normal">Dossiers Clients</p>
                    </Link>
                    <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
                        <span className="material-symbols-outlined text-slate-500 group-hover:text-primary dark:text-slate-400">groups</span>
                        <p className="text-sm font-medium leading-normal">Élus</p>
                    </a>
                    <div className="my-2 border-t border-slate-200 dark:border-slate-700"></div>
                    {/* Active State Example */}
                    <Link href="/manager/reports" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary transition-colors">
                        <span className="material-symbols-outlined text-primary fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>assignment</span>
                        <p className="text-sm font-bold leading-normal">Générateur de Rapports</p>
                    </Link>
                    <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
                        <span className="material-symbols-outlined text-slate-500 group-hover:text-primary dark:text-slate-400">history</span>
                        <p className="text-sm font-medium leading-normal">Historique & Logs</p>
                    </a>
                </nav>
            </div>

            <div className="p-4 border-t border-slate-200 dark:border-slate-700">
                <button className="flex w-full items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    <span className="material-symbols-outlined">settings</span>
                    <span className="text-sm font-medium">Paramètres</span>
                </button>
            </div>
        </aside>
    );
}
