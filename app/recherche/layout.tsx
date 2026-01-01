import Header from "@/components/advanced-search/Header";
import SearchSidebar from "@/components/advanced-search/Sidebar";
import MainSidebar from "@/components/Sidebar";

export default function AdvancedSearchLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="flex bg-background-light dark:bg-background-dark h-screen overflow-hidden font-display">
            {/* Main Navigation Sidebar */}
            <MainSidebar />

            {/* Search Interface Area */}
            <div className="flex-1 flex flex-col h-full overflow-hidden relative text-[#111318] dark:text-white">
                <Header />
                <div className="flex flex-1 overflow-hidden">
                    <SearchSidebar />
                    <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
