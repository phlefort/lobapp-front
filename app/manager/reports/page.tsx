import StatsOverview from '@/components/manager/reports/StatsOverview';
import RecentReportsTable from '@/components/manager/reports/RecentReportsTable';
import QuickActionsPanel from '@/components/manager/reports/QuickActionsPanel';

export default function ReportsPage() {
    return (
        <div className="space-y-6">
            {/* Page Heading & Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Générateur de Rapports</h1>
                    <p className="text-slate-500 dark:text-slate-400">Créez des rapports personnalisés et suivez les déclarations HATVP en temps réel.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg">upload_file</span>
                        <span>Importer</span>
                    </button>
                    <button className="px-4 py-2 bg-primary text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30 flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg">add</span>
                        <span>Nouveau Rapport</span>
                    </button>
                </div>
            </div>

            <StatsOverview />

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 h-full">
                <RecentReportsTable />
                <QuickActionsPanel />
            </div>
        </div>
    );
}
