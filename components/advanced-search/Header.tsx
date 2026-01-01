'use client';

import Link from 'next/link';

export default function Header() {
    return (
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#dbdfe6] dark:border-gray-800 bg-white dark:bg-[#1a2233] px-6 py-3 shadow-sm sticky top-0 z-50">
            <div className="flex items-center gap-4 text-[#111318] dark:text-white">
                <div className="size-8 flex items-center justify-center bg-primary rounded-lg text-white">
                    <span className="material-symbols-outlined text-[20px]">gavel</span>
                </div>
                <h2 className="text-[#111318] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">LegisManager</h2>
            </div>
            <div className="flex flex-1 justify-end gap-8">
                <nav className="hidden md:flex items-center gap-9">
                    <Link href="#" className="text-[#616f89] dark:text-gray-400 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal transition-colors">Dashboard</Link>
                    <Link href="/recherche" className="text-primary text-sm font-bold leading-normal">Recherche</Link>
                    <Link href="#" className="text-[#616f89] dark:text-gray-400 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal transition-colors">Dossiers</Link>
                    <Link href="#" className="text-[#616f89] dark:text-gray-400 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal transition-colors">Profils</Link>
                </nav>
                <div className="flex gap-3 items-center">
                    <button className="flex size-10 cursor-pointer items-center justify-center overflow-hidden rounded-full hover:bg-[#f0f2f4] dark:hover:bg-gray-700 transition-colors text-[#616f89] dark:text-gray-300">
                        <span className="material-symbols-outlined text-[20px]">notifications</span>
                    </button>
                    <button className="flex size-10 cursor-pointer items-center justify-center overflow-hidden rounded-full hover:bg-[#f0f2f4] dark:hover:bg-gray-700 transition-colors text-[#616f89] dark:text-gray-300">
                        <span className="material-symbols-outlined text-[20px]">settings</span>
                    </button>
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border border-[#dbdfe6] dark:border-gray-700 ml-2" data-alt="User profile picture showing a professional man in a suit" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAZ3p91OQmh04AEIwWgJQXMGuahvbIdJaw5VvtNg0j6Tfm1TWqS1UbrJ4lLhSyO7Z27RFOJ_qtr-HhbiEreIvfTJD5V7VcBZ78usXKm1FoD_0gTLels2aFPopYevKAC617HwAP2WNgGN6GDkyKjXgQT9LEGK6yRDFvYp5Uhu51ekVm7MU-pqXgG0ioHwype0P4zoTIWQKYt30jTTfwwv3RQLYT9LSjb07qkMLR2qPSu8dUZdEI1QiKMbTBmbGv6Hu6Pde-kM790LnOS")' }}></div>
                </div>
            </div>
        </header>
    );
}
