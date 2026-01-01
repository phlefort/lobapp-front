import React from 'react';
import ClientStats from '@/components/dashboard/ClientStats';
import ClientFilesTable from '@/components/dashboard/ClientFilesTable';
import LegislativeFeed from '@/components/dashboard/LegislativeFeed';

export default function ClientsPage() {
    return (
        <div className="mx-auto max-w-7xl flex flex-col gap-8">
            {/* Page Heading */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">Tableau de Bord - Clients</h1>
                    <p className="mt-1 text-slate-500 dark:text-slate-400">Suivi des dossiers législatifs et conformité HATVP.</p>
                </div>
                <div className="flex gap-3">
                    <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-white border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:hover:bg-slate-700">
                        <span className="material-symbols-outlined text-[20px]">download</span>
                        Export HATVP
                    </button>
                    <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
                        <span className="material-symbols-outlined text-[20px]">add</span>
                        Nouveau Dossier
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <ClientStats />

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <ClientFilesTable />
                {/* Legislative Feed (Takes up 1 col) */}
                <LegislativeFeed />
            </div>

            {/* Secure Files Section */}
            <div className="rounded-xl bg-slate-900 p-6 text-white overflow-hidden relative shadow-lg">
                <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-primary/30 to-transparent"></div>
                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                        <div className="rounded-lg bg-white/10 p-3 backdrop-blur-sm">
                            <span className="material-symbols-outlined text-3xl text-emerald-400">lock</span>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">Espace Sécurisé - Documents Sensibles</h3>
                            <p className="mt-1 text-sm text-slate-300 max-w-xl">Accédez aux stratégies confidentielles et aux notes internes cryptées. L'accès est journalisé pour votre sécurité.</p>
                        </div>
                    </div>
                    <button className="shrink-0 rounded-lg bg-white px-4 py-2 text-sm font-bold text-slate-900 hover:bg-slate-100 transition-colors">
                        Accéder au coffre-fort
                    </button>
                </div>
            </div>
        </div>
    );
}
