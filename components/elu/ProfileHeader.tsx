import React from 'react';

interface ProfileHeaderProps {
    actor: {
        prenom: string;
        nom: string;
        civ: string;
        mandat: string; // e.g., "Député"
        active_mandat: boolean;
        circonscription: string; // e.g., "3ème circonscription de la Gironde"
        groupe: string; // e.g., "Groupe Écologie et Solidarité"
        photoUrl: string;
    };
}

export default function ProfileHeader({ actor }: ProfileHeaderProps) {
    return (
        <div className="bg-white dark:bg-surface-dark rounded-lg border border-border-light dark:border-border-dark p-6 shadow-sm">
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                <div className="flex gap-5 items-center">
                    <div className="relative">
                        <div
                            className="bg-center bg-no-repeat bg-cover rounded-full h-24 w-24 border-4 border-white dark:border-surface-dark shadow-md"
                            data-alt={`Portrait of ${actor.prenom} ${actor.nom}`}
                            style={{ backgroundImage: `url("${actor.photoUrl}")` }}
                        ></div>
                        {actor.active_mandat && (
                            <div
                                className="absolute bottom-1 right-1 bg-green-500 border-2 border-white dark:border-surface-dark rounded-full w-5 h-5"
                                title="En mandat"
                            ></div>
                        )}
                    </div>
                    <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                            <h1 className="text-slate-900 dark:text-white text-2xl font-bold leading-tight">
                                {actor.prenom} {actor.nom}
                            </h1>
                            <span className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs px-2 py-0.5 rounded-full font-bold">
                                {actor.mandat}
                            </span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 text-base font-normal mt-1">
                            {actor.circonscription}
                        </p>
                        <p className="text-primary dark:text-blue-400 text-sm font-medium mt-1 flex items-center gap-1">
                            <span className="material-symbols-outlined text-base">eco</span>
                            {actor.groupe}
                        </p>
                    </div>
                </div>
                <div className="flex flex-wrap gap-3 w-full md:w-auto">
                    <button className="flex items-center justify-center gap-2 px-4 h-10 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark text-slate-900 dark:text-white text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex-1 md:flex-none">
                        <span className="material-symbols-outlined text-[18px]">mail</span>
                        <span>Contacter</span>
                    </button>
                    <button className="flex items-center justify-center gap-2 px-4 h-10 rounded-lg bg-primary text-white text-sm font-bold hover:bg-blue-700 transition-colors flex-1 md:flex-none shadow-md shadow-blue-500/20">
                        <span className="material-symbols-outlined text-[18px]">bookmark</span>
                        <span>Suivre</span>
                    </button>
                    <button className="flex items-center justify-center size-10 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                        <span className="material-symbols-outlined text-[18px]">ios_share</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
