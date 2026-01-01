'use client';

// Define types for the props based on what the card displays
interface ResultCardProps {
    status: string;
    statusColor: 'green' | 'yellow' | 'red' | 'gray';
    date: string;
    code?: string;
    type?: string;
    title: string;
    snippet: string;
    tags: string[];
}

export default function ResultCard({ status, statusColor, date, code, type, title, snippet, tags }: ResultCardProps) {
    // Map status colors to Tailwind classes
    const statusClasses = {
        green: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
        yellow: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-500",
        red: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400",
        gray: "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400",
    };

    return (
        <div className="bg-white dark:bg-[#1a2233] p-5 rounded-xl border border-[#dbdfe6] dark:border-gray-800 shadow-sm hover:shadow-md hover:border-primary/30 dark:hover:border-primary/50 transition-all cursor-pointer group">
            <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                        <span className={`${statusClasses[statusColor]} text-xs px-2 py-0.5 rounded font-bold uppercase tracking-wide`}>{status}</span>
                        <span className="text-xs text-[#616f89] dark:text-gray-400 flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                            {date}
                        </span>
                        {(code || type) && (
                            <span className="text-xs text-[#616f89] dark:text-gray-400">{code || type}</span>
                        )}
                    </div>
                    <h3 className="text-lg font-bold text-[#111318] dark:text-white group-hover:text-primary mb-2 text-balance">{title}</h3>
                    <div className="text-sm text-[#616f89] dark:text-gray-300 line-clamp-2 leading-relaxed" dangerouslySetInnerHTML={{ __html: snippet }}></div>
                    <div className="flex flex-wrap gap-2 mt-4">
                        {tags.map((tag, index) => (
                            <span key={index} className="inline-flex items-center px-2 py-1 rounded bg-[#f0f2f4] dark:bg-gray-800 text-xs text-[#616f89] dark:text-gray-400 font-medium">#{tag}</span>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                    <button className="size-8 flex items-center justify-center rounded-full hover:bg-[#f0f2f4] dark:hover:bg-gray-700 text-[#616f89] dark:text-gray-400">
                        <span className="material-symbols-outlined text-[20px]">bookmark_border</span>
                    </button>
                    <button className="size-8 flex items-center justify-center rounded-full hover:bg-[#f0f2f4] dark:hover:bg-gray-700 text-[#616f89] dark:text-gray-400">
                        <span className="material-symbols-outlined text-[20px]">more_vert</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
