import React from 'react';

interface BioSectionProps {
    bio: string;
    tags: string[];
}

export default function BioSection({ bio, tags }: BioSectionProps) {
    return (
        <div className="bg-white dark:bg-surface-dark p-6 rounded-lg border border-border-light dark:border-border-dark shadow-sm">
            <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">person_book</span>
                <h3 className="text-slate-900 dark:text-white text-lg font-bold">Biographie & Thèmes</h3>
            </div>
            <p className="text-slate-900 dark:text-slate-300 text-sm leading-relaxed mb-6">
                {bio}
            </p>
            <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                    <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-secondary dark:bg-slate-800 text-slate-900 dark:text-slate-300">
                        {tag}
                    </span>
                ))}
            </div>
        </div>
    );
}
