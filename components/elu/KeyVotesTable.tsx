import React from 'react';

interface Vote {
    date: string;
    bill: string;
    vote: 'POUR' | 'CONTRE' | 'ABST.';
}

interface KeyVotesTableProps {
    votes: Vote[];
}

export default function KeyVotesTable({ votes }: KeyVotesTableProps) {
    const getVoteStyle = (vote: Vote['vote']) => {
        switch (vote) {
            case 'POUR':
                return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
            case 'CONTRE':
                return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
            case 'ABST.':
                return 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300';
            default:
                return 'bg-slate-100 text-slate-700';
        }
    };

    return (
        <div className="bg-white dark:bg-surface-dark p-6 rounded-lg border border-border-light dark:border-border-dark shadow-sm flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-slate-900 dark:text-white text-lg font-bold">Votes Clés</h3>
                <button className="text-primary text-xs font-bold hover:underline">Historique complet</button>
            </div>
            <div className="flex-1 overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-800/50">
                        <tr>
                            <th className="px-3 py-2 rounded-l-md">Date</th>
                            <th className="px-3 py-2">Projet de loi</th>
                            <th className="px-3 py-2 text-right rounded-r-md">Vote</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {votes.map((vote, index) => (
                            <tr key={index}>
                                <td className="px-3 py-3 font-medium text-slate-900 dark:text-slate-200">{vote.date}</td>
                                <td className="px-3 py-3 text-slate-900 dark:text-slate-300 max-w-[150px] truncate" title={vote.bill}>
                                    {vote.bill}
                                </td>
                                <td className="px-3 py-3 text-right">
                                    <span className={`${getVoteStyle(vote.vote)} px-2 py-1 rounded text-xs font-bold`}>
                                        {vote.vote}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
