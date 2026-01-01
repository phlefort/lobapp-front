import React from 'react';

interface Activity {
    type: string; // e.g., "Question au Gouvernement", "Amendement Déposé"
    date: string; // e.g., "Aujourd'hui, 10:30"
    title: string;
    description: string;
    link?: {
        text: string;
        url: string;
    };
    color: string; // Tailwind color class for the dot, e.g., "bg-primary"
}

interface ActivityTimelineProps {
    activities: Activity[];
}

export default function ActivityTimeline({ activities }: ActivityTimelineProps) {
    return (
        <div className="bg-white dark:bg-surface-dark p-6 rounded-lg border border-border-light dark:border-border-dark shadow-sm h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-slate-900 dark:text-white text-lg font-bold">Activité Récente</h3>
                <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-500">
                    <span className="material-symbols-outlined text-[20px]">filter_list</span>
                </button>
            </div>
            <div className="relative border-l-2 border-slate-100 dark:border-slate-800 ml-3 space-y-8 pb-4">
                {activities.map((activity, index) => (
                    <div key={index} className="relative pl-8">
                        <div className="absolute -left-[9px] top-1 bg-white dark:bg-surface-dark p-0.5">
                            <div className={`size-4 rounded-full ${activity.color} border-2 border-white dark:border-surface-dark`}></div>
                        </div>
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{activity.date}</span>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-1">{activity.type}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                            {activity.description}
                        </p>
                        {activity.link && (
                            <a className="text-primary text-xs font-bold mt-2 inline-block hover:underline" href={activity.link.url}>
                                {activity.link.text}
                            </a>
                        )}
                    </div>
                ))}
            </div>
            <button className="w-full mt-2 py-2 text-sm text-slate-500 font-medium border border-border-light dark:border-border-dark rounded hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                Voir plus d'activité
            </button>
        </div>
    );
}
