import React from 'react';
import Link from 'next/link';

export default async function AmendmentDetailsPage({
    params,
}: {
    params: Promise<{ textId: string; amendmentId: string }>;
}) {
    const { textId, amendmentId } = await params;

    return (
        <div className="flex flex-col gap-6">
            {/* Breadcrumbs */}
            <nav className="flex flex-wrap gap-2 text-sm">
                <Link className="text-[#616f89] hover:text-primary transition-colors" href="/manager">Home</Link>
                <span className="text-[#616f89] text-sm">/</span>
                <Link className="text-[#616f89] hover:text-primary transition-colors" href="#">Session 2024</Link>
                <span className="text-[#616f89] text-sm">/</span>
                <Link className="text-[#616f89] hover:text-primary transition-colors" href="#">Bill {textId} (Cybersecurity)</Link>
                <span className="text-[#616f89] text-sm">/</span>
                <span className="text-[#111318] dark:text-white font-medium">Amendment {amendmentId}</span>
            </nav>

            {/* Header & Actions */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="flex flex-col gap-2 max-w-3xl">
                    <div className="flex items-center gap-3 mb-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-yellow-100 text-yellow-800 text-xs font-bold uppercase tracking-wide border border-yellow-200">Under Review</span>
                        <span className="text-[#616f89] text-sm">Ref: #AMD-2024-889</span>
                    </div>
                    <h2 className="text-[#111318] dark:text-white text-3xl font-bold leading-tight tracking-tight">
                        Amendment {amendmentId} to Article 4 - Cybersecurity Act
                    </h2>
                    <p className="text-[#616f89] dark:text-gray-400 text-base">
                        Proposed modification regarding data retention periods for ISPs and mandatory reporting windows.
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button className="flex items-center gap-2 px-4 h-10 rounded-lg bg-white dark:bg-[#1A202C] border border-[#dce0e5] dark:border-gray-700 text-[#111318] dark:text-white text-sm font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors shadow-sm cursor-pointer">
                        <span className="material-symbols-outlined text-[18px]">picture_as_pdf</span>
                        Export PDF
                    </button>
                    <button className="flex items-center gap-2 px-4 h-10 rounded-lg bg-white dark:bg-[#1A202C] border border-[#dce0e5] dark:border-gray-700 text-red-600 dark:text-red-400 text-sm font-semibold hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors shadow-sm cursor-pointer">
                        <span className="material-symbols-outlined text-[18px]">close</span>
                        Reject
                    </button>
                    <button className="flex items-center gap-2 px-6 h-10 rounded-lg bg-primary text-white text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm cursor-pointer">
                        <span className="material-symbols-outlined text-[18px]">check</span>
                        Approve Amendment
                    </button>
                </div>
            </div>

            {/* Main Grid Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 h-full min-h-[600px]">
                {/* Left Column: Text Analysis (Approx 2/3 width) */}
                <div className="xl:col-span-2 flex flex-col bg-white dark:bg-[#1A202C] rounded-xl shadow-sm border border-[#f0f2f4] dark:border-gray-800 overflow-hidden h-[800px]">
                    {/* Tabs Toolbar */}
                    <div className="flex flex-col border-b border-[#f0f2f4] dark:border-gray-800">
                        <div className="flex items-center justify-between px-4 pt-2">
                            <div className="flex gap-6">
                                <button className="pb-3 border-b-2 border-transparent text-[#616f89] dark:text-gray-400 font-medium text-sm hover:text-primary transition-colors">
                                    Current Text
                                </button>
                                <button className="pb-3 border-b-2 border-transparent text-[#616f89] dark:text-gray-400 font-medium text-sm hover:text-primary transition-colors">
                                    Proposed Version
                                </button>
                                <button className="pb-3 border-b-2 border-primary text-primary font-bold text-sm">
                                    Diff View
                                </button>
                            </div>
                            <div className="flex items-center gap-2 pb-2">
                                <button className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-[#616f89]" title="Highlight">
                                    <span className="material-symbols-outlined text-[20px]">ink_highlighter</span>
                                </button>
                                <button className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-[#616f89]" title="Comment">
                                    <span className="material-symbols-outlined text-[20px]">add_comment</span>
                                </button>
                                <div className="h-4 w-px bg-gray-300 dark:bg-gray-600 mx-1"></div>
                                <button className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-[#616f89]" title="Zoom Out">
                                    <span className="material-symbols-outlined text-[20px]">remove</span>
                                </button>
                                <span className="text-xs font-medium text-[#616f89]">100%</span>
                                <button className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-[#616f89]" title="Zoom In">
                                    <span className="material-symbols-outlined text-[20px]">add</span>
                                </button>
                            </div>
                        </div>
                        {/* Legend for Diff View */}
                        <div className="bg-gray-50 dark:bg-gray-800/50 px-6 py-2 flex items-center gap-4 text-xs border-t border-[#f0f2f4] dark:border-gray-800">
                            <span className="flex items-center gap-1.5">
                                <span className="w-3 h-3 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-sm"></span>
                                <span className="text-gray-600 dark:text-gray-400">Removed</span>
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span className="w-3 h-3 bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-sm"></span>
                                <span className="text-gray-600 dark:text-gray-400">Added</span>
                            </span>
                        </div>
                    </div>
                    {/* Text Content */}
                    <div className="relative flex-1 overflow-y-auto p-8 lg:p-12 text-scroll bg-white dark:bg-[#1A202C]">
                        <article className="prose dark:prose-invert max-w-none text-[#111318] dark:text-gray-200">
                            <h4 className="text-lg font-bold uppercase tracking-wide mb-6">Article 4 - Data Retention Obligations</h4>
                            <p className="leading-loose mb-6 text-base">
                                1. Providers of publicly available electronic communications services or of public communications networks shall retain{' '}
                                <span className="bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300 line-through decoration-red-500 mx-1 rounded px-0.5">metadata strictly necessary</span>
                                <span className="bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300 font-medium mx-1 rounded px-0.5">traffic and location data</span>
                                to identify the source of a communication and the destination of a communication.
                            </p>
                            <p className="leading-loose mb-6 text-base">
                                2. The retention period for the data categories referred to in paragraph 1 shall be{' '}
                                <span className="bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300 line-through decoration-red-500 mx-1 rounded px-0.5">no less than six months and no more than two years</span>
                                <span className="bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300 font-medium mx-1 rounded px-0.5">established at exactly 12 months</span>{' '}
                                from the date of the communication.
                            </p>
                            <p className="leading-loose mb-6 text-base">
                                3. <span className="bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300 font-medium mx-1 rounded px-0.5">NEW: In cases of identified immediate cyber threats, the retention period may be extended by an additional 6 months upon judicial authorization.</span>
                            </p>
                            <p className="leading-loose mb-6 text-base">
                                4. The retained data must be stored within the territory of the European Union. Transfer of such data to third countries is strictly prohibited unless{' '}
                                <span className="bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300 line-through decoration-red-500 mx-1 rounded px-0.5">an adequacy decision exists</span>
                                <span className="bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300 font-medium mx-1 rounded px-0.5">specific adequacy agreements explicitly covering national security data are in place</span>.
                            </p>
                            <div className="my-8 border-t border-dashed border-gray-300 dark:border-gray-700"></div>
                            <h5 className="text-md font-bold uppercase tracking-wide mb-4 text-gray-500">Explanatory Memorandum</h5>
                            <p className="leading-relaxed text-gray-600 dark:text-gray-400 italic">
                                This amendment seeks to balance the needs of law enforcement agencies with the fundamental rights to privacy and data protection, following the recent ECJ ruling. By fixing the retention period to 12 months, we aim to provide legal certainty to service providers.
                            </p>
                        </article>
                        {/* Floating Action Button inside Text (Simulated) */}
                        <div className="absolute bottom-8 right-8">
                            <button className="shadow-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full p-3 text-primary hover:bg-gray-50 dark:hover:bg-gray-700 transition-all group tooltip-container">
                                <span className="material-symbols-outlined">vertical_align_top</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Column: Context & Metadata (Approx 1/3 width) */}
                <div className="flex flex-col gap-6">
                    {/* Author / Origin Card */}
                    <div className="bg-white dark:bg-[#1A202C] rounded-xl shadow-sm border border-[#f0f2f4] dark:border-gray-800 p-5">
                        <h3 className="text-xs font-bold text-[#616f89] uppercase tracking-wider mb-4">Proposed By</h3>
                        <div className="flex items-center gap-4">
                            <div className="bg-center bg-no-repeat bg-cover rounded-full size-12 shadow-sm bg-gray-200" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAiSECEpOW_IrVP7Kop8XKIvgOhlG7xilqMdEjog9pWCXFw2DJRn1PfxMdfwyBk3iy8GQh3Y8N_x9tCFMg857h0XMzz1H6BiMLjwYJFKk72T5Jj_nIlHSDfZ5fbnrMNAaoIGYGo_OovYU7wT74cibOi_7K0NSnf3ojwvrp5BJYN-AhbgyCKV6NJqHeBXGzvMI6nWGBYf9Cq3TW3kDmyzJMKYusOPltdQrV_bHHZXzoJZvprmjlO9GBLX4cEQhQVGLGvLqeNo4R6C8A-")' }}></div>
                            <div className="flex flex-col">
                                <p className="text-[#111318] dark:text-white font-bold text-base">Jean-Luc Martin</p>
                                <p className="text-primary text-sm font-medium">MP, Digital Affairs Committee</p>
                            </div>
                        </div>
                        <div className="mt-4 flex gap-2">
                            <button className="flex-1 py-2 rounded-lg bg-[#f0f2f4] dark:bg-gray-800 text-sm font-semibold text-[#111318] dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                                View Profile
                            </button>
                            <button className="flex items-center justify-center px-3 rounded-lg bg-[#f0f2f4] dark:bg-gray-800 text-[#111318] dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                                <span className="material-symbols-outlined text-[20px]">mail</span>
                            </button>
                        </div>
                    </div>
                    {/* Timeline / History */}
                    <div className="bg-white dark:bg-[#1A202C] rounded-xl shadow-sm border border-[#f0f2f4] dark:border-gray-800 p-5">
                        <h3 className="text-xs font-bold text-[#616f89] uppercase tracking-wider mb-4">Timeline</h3>
                        <div className="relative pl-2">
                            {/* Line */}
                            <div className="absolute left-[11px] top-2 bottom-4 w-0.5 bg-gray-200 dark:bg-gray-700"></div>
                            {/* Step 1 */}
                            <div className="relative flex gap-4 mb-6">
                                <div className="mt-1 size-6 rounded-full bg-green-100 dark:bg-green-900/30 border-2 border-green-500 flex items-center justify-center z-10 shrink-0">
                                    <span className="material-symbols-outlined text-[14px] text-green-700 dark:text-green-400">check</span>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-[#111318] dark:text-white">Submitted</p>
                                    <p className="text-xs text-[#616f89]">Oct 24, 2024 • 09:30 AM</p>
                                </div>
                            </div>
                            {/* Step 2 */}
                            <div className="relative flex gap-4 mb-6">
                                <div className="mt-1 size-6 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center z-10 shrink-0">
                                    <div className="size-2 rounded-full bg-primary"></div>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-[#111318] dark:text-white">Committee Review</p>
                                    <p className="text-xs text-[#616f89]">In Progress</p>
                                </div>
                            </div>
                            {/* Step 3 */}
                            <div className="relative flex gap-4">
                                <div className="mt-1 size-6 rounded-full bg-gray-100 dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 flex items-center justify-center z-10 shrink-0">
                                    <div className="size-2 rounded-full bg-gray-300 dark:bg-gray-600"></div>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Plenary Vote</p>
                                    <p className="text-xs text-[#616f89]">Scheduled: Nov 02, 2024</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Tags */}
                    <div className="bg-white dark:bg-[#1A202C] rounded-xl shadow-sm border border-[#f0f2f4] dark:border-gray-800 p-5">
                        <h3 className="text-xs font-bold text-[#616f89] uppercase tracking-wider mb-4">Tags & Topics</h3>
                        <div className="flex flex-wrap gap-2">
                            <span className="flex items-center px-3 py-1.5 rounded-lg bg-[#f0f2f4] dark:bg-gray-800 text-xs font-medium text-[#111318] dark:text-gray-300">#Cybersecurity</span>
                            <span className="flex items-center px-3 py-1.5 rounded-lg bg-[#f0f2f4] dark:bg-gray-800 text-xs font-medium text-[#111318] dark:text-gray-300">#DataPrivacy</span>
                            <span className="flex items-center px-3 py-1.5 rounded-lg bg-[#f0f2f4] dark:bg-gray-800 text-xs font-medium text-[#111318] dark:text-gray-300">#GDPR</span>
                            <span className="flex items-center px-3 py-1.5 rounded-lg bg-[#f0f2f4] dark:bg-gray-800 text-xs font-medium text-[#111318] dark:text-gray-300">#Urgent</span>
                        </div>
                    </div>
                    {/* Impacted Clients */}
                    <div className="bg-white dark:bg-[#1A202C] rounded-xl shadow-sm border border-[#f0f2f4] dark:border-gray-800 p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xs font-bold text-[#616f89] uppercase tracking-wider">Impacted Clients</h3>
                            <button className="text-primary text-xs font-bold hover:underline">View All</button>
                        </div>
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#f0f2f4] dark:bg-gray-800 transition-colors cursor-pointer group">
                                <div className="bg-blue-100 text-blue-700 flex items-center justify-center rounded size-8 shrink-0 font-bold text-xs">TN</div>
                                <div className="flex flex-col overflow-hidden">
                                    <p className="text-sm font-medium text-[#111318] dark:text-white truncate">TechNet ISP Assoc.</p>
                                    <p className="text-xs text-[#616f89] truncate">High Impact</p>
                                </div>
                                <span className="material-symbols-outlined text-[16px] text-gray-400 ml-auto group-hover:text-primary">chevron_right</span>
                            </div>
                            <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#f0f2f4] dark:bg-gray-800 transition-colors cursor-pointer group">
                                <div className="bg-purple-100 text-purple-700 flex items-center justify-center rounded size-8 shrink-0 font-bold text-xs">GF</div>
                                <div className="flex flex-col overflow-hidden">
                                    <p className="text-sm font-medium text-[#111318] dark:text-white truncate">Global Fiber Ltd.</p>
                                    <p className="text-xs text-[#616f89] truncate">Medium Impact</p>
                                </div>
                                <span className="material-symbols-outlined text-[16px] text-gray-400 ml-auto group-hover:text-primary">chevron_right</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
