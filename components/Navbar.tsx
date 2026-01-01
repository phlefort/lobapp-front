'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getAlerts } from '@/lib/api';

export default function Navbar() {
    const [alerts, setAlerts] = useState<number>(0);

    useEffect(() => {
        getAlerts().then(data => {
            if (data && data.alerts) {
                setAlerts(data.alerts.new_dossiers + data.alerts.new_amendments);
            }
        });
    }, []);

    return (
        <nav className="bg-white border-b border-gray-200 dark:bg-gray-900 dark:border-gray-800 sticky top-0 z-50">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                    <span className="self-center text-2xl font-bold whitespace-nowrap dark:text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">Lobapp</span>
                </Link>
                <div className="hidden w-full md:block md:w-auto" id="navbar-default">
                    <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
                        <li>
                            <Link href="/" className="block py-2 px-3 text-white bg-blue-700 rounded md:bg-transparent md:text-blue-700 md:p-0 dark:text-white md:dark:text-blue-500" aria-current="page">Cockpit</Link>
                        </li>
                        <li>
                            <Link href="/search" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">Recherche</Link>
                        </li>
                        {alerts > 0 && (
                            <li>
                                <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
                                    {alerts} Nouveaux
                                </span>
                            </li>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
}
