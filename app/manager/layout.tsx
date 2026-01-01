import Sidebar from '@/components/manager/Sidebar';
import Header from '@/components/manager/Header';

export default function ManagerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-background-light dark:bg-background-dark font-display overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0 ml-64 h-full">
                <Header title="Livrables & Traçabilité" />
                <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
