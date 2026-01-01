'use client';

export default function Sidebar() {
    return (
        <aside className="hidden lg:flex flex-col w-72 border-r border-[#dbdfe6] dark:border-gray-800 bg-white dark:bg-[#1a2233] h-full overflow-y-auto">
            <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-base font-bold text-[#111318] dark:text-white">Filtres</h3>
                    <button className="text-xs font-medium text-primary hover:text-blue-700">Réinitialiser</button>
                </div>
                {/* Date Range */}
                <div className="mb-6">
                    <label className="block text-sm font-semibold mb-3 text-[#111318] dark:text-gray-200">Période</label>
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <input defaultChecked className="text-primary focus:ring-primary h-4 w-4 border-gray-300" id="all-time" name="period" type="radio" />
                            <label className="text-sm text-[#616f89] dark:text-gray-400" htmlFor="all-time">Tout le temps</label>
                        </div>
                        <div className="flex items-center gap-2">
                            <input className="text-primary focus:ring-primary h-4 w-4 border-gray-300" id="last-year" name="period" type="radio" />
                            <label className="text-sm text-[#616f89] dark:text-gray-400" htmlFor="last-year">Dernière année</label>
                        </div>
                        <div className="flex items-center gap-2">
                            <input className="text-primary focus:ring-primary h-4 w-4 border-gray-300" id="session" name="period" type="radio" />
                            <label className="text-sm text-[#616f89] dark:text-gray-400" htmlFor="session">Session en cours</label>
                        </div>
                    </div>
                </div>
                <hr className="border-[#dbdfe6] dark:border-gray-800 mb-6" />
                {/* Categories */}
                <div className="mb-6">
                    <label className="block text-sm font-semibold mb-3 text-[#111318] dark:text-gray-200">Juridiction</label>
                    <div className="space-y-2">
                        <label className="flex items-center space-x-2 cursor-pointer group">
                            <input defaultChecked className="rounded text-primary focus:ring-primary border-gray-300 h-4 w-4" type="checkbox" />
                            <span className="text-sm text-[#616f89] dark:text-gray-400 group-hover:text-[#111318] dark:group-hover:text-white transition-colors">Nationale</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer group">
                            <input className="rounded text-primary focus:ring-primary border-gray-300 h-4 w-4" type="checkbox" />
                            <span className="text-sm text-[#616f89] dark:text-gray-400 group-hover:text-[#111318] dark:group-hover:text-white transition-colors">Européenne</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer group">
                            <input className="rounded text-primary focus:ring-primary border-gray-300 h-4 w-4" type="checkbox" />
                            <span className="text-sm text-[#616f89] dark:text-gray-400 group-hover:text-[#111318] dark:group-hover:text-white transition-colors">Locale</span>
                        </label>
                    </div>
                </div>
                <hr className="border-[#dbdfe6] dark:border-gray-800 mb-6" />
                {/* Tags / Themes */}
                <div className="mb-6">
                    <label className="block text-sm font-semibold mb-3 text-[#111318] dark:text-gray-200">Thèmes</label>
                    <div className="flex flex-wrap gap-2">
                        <button className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors">Fiscalité</button>
                        <button className="px-3 py-1 rounded-full bg-[#f0f2f4] dark:bg-gray-800 text-[#616f89] dark:text-gray-400 text-xs font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">Environnement</button>
                        <button className="px-3 py-1 rounded-full bg-[#f0f2f4] dark:bg-gray-800 text-[#616f89] dark:text-gray-400 text-xs font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">Santé</button>
                        <button className="px-3 py-1 rounded-full bg-[#f0f2f4] dark:bg-gray-800 text-[#616f89] dark:text-gray-400 text-xs font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">Numérique</button>
                    </div>
                </div>
                {/* Urgent Toggle */}
                <div className="mt-auto pt-6 border-t border-[#dbdfe6] dark:border-gray-800">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-[#111318] dark:text-white">Afficher urgents uniquement</span>
                        <button aria-checked="false" className="bg-gray-200 dark:bg-gray-700 relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2" role="switch" type="button">
                            <span aria-hidden="true" className="translate-x-0 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"></span>
                        </button>
                    </div>
                </div>
            </div>
        </aside>
    );
}
