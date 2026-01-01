'use client';

export default function Header({ title }: { title: string }) {
    return (
        <header className="flex items-center justify-between whitespace-nowrap bg-white dark:bg-[#1a202c] border-b border-solid border-slate-200 dark:border-slate-800 px-8 py-3 shrink-0 z-10 sticky top-0">
            <div className="flex items-center gap-4">
                <div className="text-primary p-1 bg-primary/10 rounded-lg">
                    <svg className="size-6" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m-9-12V10a6 6 0 0 0 3 3h6a6 6 0 0 0 3-3V5.25m-12 0a2.25 2.25 0 0 1 2.25-2.25H12m-3 2.25V4.5m3.75 6.75a2.25 2.25 0 1 0-4.5 0 2.25 2.25 0 0 0 4.5 0Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                    </svg>
                </div>
                <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight">{title}</h2>
            </div>
            <div className="flex items-center gap-6">
                {/* Search */}
                <div className="relative hidden md:block">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                        <span className="material-symbols-outlined text-xl">search</span>
                    </span>
                    <input className="w-64 lg:w-96 pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-500 focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-slate-700 transition-all focus:outline-none" placeholder="Recherche globale..." type="text" />
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center justify-center rounded-lg size-10 bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-colors relative">
                        <span className="material-symbols-outlined text-[20px]">notifications</span>
                        <span className="absolute top-2 right-2.5 size-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-800"></span>
                    </button>
                    <button className="flex items-center justify-center rounded-lg size-10 bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-colors">
                        <span className="material-symbols-outlined text-[20px]">help</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
