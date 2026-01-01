'use client';

import Link from 'next/link';

interface ActorCardProps {
    actor: {
        uid: string;
        nom: string;
        prenom: string;
        civ: string | null;
    };
}

export default function ActorCard({ actor }: ActorCardProps) {
    const displayName = `${actor.civ ? actor.civ + ' ' : ''}${actor.prenom} ${actor.nom}`;

    return (
        <Link
            href={`/acteurs/${actor.uid}`}
            className="block bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg hover:border-primary/50 dark:hover:border-primary/50 transition-all group"
        >
            <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-primary text-2xl">person</span>
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-white group-hover:text-primary dark:group-hover:text-primary transition-colors truncate">
                        {displayName}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                        UID: {actor.uid}
                    </p>
                </div>
                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">
                    chevron_right
                </span>
            </div>
        </Link>
    );
}
