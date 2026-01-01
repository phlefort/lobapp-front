import React from 'react';

export default function Home() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-2">Bonjour, Maître Delacroix</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl">Voici votre briefing législatif et client pour aujourd'hui. Vous avez <span className="text-primary font-bold">5 tâches urgentes</span> à traiter avant 18h.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm transition-all">
            <span className="material-symbols-outlined text-[20px]">tune</span>
            Personnaliser
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-blue-700 text-white rounded-lg text-sm font-medium shadow-md shadow-blue-500/20 transition-all">
            <span className="material-symbols-outlined text-[20px]">add</span>
            Nouveau Dossier
          </button>
        </div>
      </div>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat Card 1 */}
        <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-xl border border-border-light dark:border-border-dark shadow-sm hover:shadow-md transition-shadow group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-primary">
              <span className="material-symbols-outlined">gavel</span>
            </div>
            <span className="flex items-center text-xs font-bold text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
              +12%
              <span className="material-symbols-outlined text-[14px] ml-1">trending_up</span>
            </span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Projets de loi suivis</p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">12</h3>
          <p className="text-xs text-slate-400 mt-2">2 amendements critiques</p>
        </div>
        {/* Stat Card 2 */}
        <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-xl border border-border-light dark:border-border-dark shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-indigo-600">
              <span className="material-symbols-outlined">folder</span>
            </div>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Dossiers actifs</p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">24</h3>
          <p className="text-xs text-slate-400 mt-2">3 en attente de signature</p>
        </div>
        {/* Stat Card 3 */}
        <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-xl border border-border-light dark:border-border-dark shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-amber-50 dark:bg-amber-900/20 rounded-lg text-amber-600">
              <span className="material-symbols-outlined">person_search</span>
            </div>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Élus surveillés</p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">8</h3>
          <p className="text-xs text-slate-400 mt-2">1 nouvelle prise de parole</p>
        </div>
        {/* Stat Card 4 */}
        <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-xl border border-border-light dark:border-border-dark shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-rose-50 dark:bg-rose-900/20 rounded-lg text-rose-600">
              <span className="material-symbols-outlined">priority_high</span>
            </div>
            <span className="flex items-center text-xs font-bold text-rose-600 bg-rose-50 dark:bg-rose-900/20 px-2 py-1 rounded-full">
              Urgent
            </span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Tâches prioritaires</p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">5</h3>
          <p className="text-xs text-slate-400 mt-2">À traiter avant 18h</p>
        </div>
      </div>
      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column (2/3 width) */}
        <div className="xl:col-span-2 space-y-6">
          {/* Legislative Activity Chart */}
          <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Activité législative</h3>
              <select className="bg-background-light dark:bg-background-dark border-none text-sm rounded-lg px-3 py-1 text-slate-600 dark:text-slate-300 focus:ring-1 focus:ring-primary">
                <option>Cette année</option>
                <option>Dernier semestre</option>
              </select>
            </div>
            {/* Visual Chart Representation */}
            <div className="h-64 flex items-end justify-between gap-2 sm:gap-4 px-2">
              {/* Month Bars Loop */}
              <div className="w-full flex flex-col items-center gap-2 group cursor-pointer">
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-48 relative overflow-hidden">
                  <div className="absolute bottom-0 w-full bg-primary/80 group-hover:bg-primary transition-all duration-300" style={{ height: "45%" }}></div>
                </div>
                <span className="text-xs font-medium text-slate-500">Jan</span>
              </div>
              <div className="w-full flex flex-col items-center gap-2 group cursor-pointer">
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-48 relative overflow-hidden">
                  <div className="absolute bottom-0 w-full bg-primary/80 group-hover:bg-primary transition-all duration-300" style={{ height: "65%" }}></div>
                </div>
                <span className="text-xs font-medium text-slate-500">Fév</span>
              </div>
              <div className="w-full flex flex-col items-center gap-2 group cursor-pointer">
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-48 relative overflow-hidden">
                  <div className="absolute bottom-0 w-full bg-primary/80 group-hover:bg-primary transition-all duration-300" style={{ height: "35%" }}></div>
                </div>
                <span className="text-xs font-medium text-slate-500">Mar</span>
              </div>
              <div className="w-full flex flex-col items-center gap-2 group cursor-pointer">
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-48 relative overflow-hidden">
                  <div className="absolute bottom-0 w-full bg-primary/80 group-hover:bg-primary transition-all duration-300" style={{ height: "85%" }}></div>
                </div>
                <span className="text-xs font-medium text-slate-500 font-bold text-primary">Avr</span>
              </div>
              <div className="w-full flex flex-col items-center gap-2 group cursor-pointer">
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-48 relative overflow-hidden">
                  <div className="absolute bottom-0 w-full bg-primary/80 group-hover:bg-primary transition-all duration-300" style={{ height: "55%" }}></div>
                </div>
                <span className="text-xs font-medium text-slate-500">Mai</span>
              </div>
              <div className="w-full flex flex-col items-center gap-2 group cursor-pointer">
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-48 relative overflow-hidden">
                  <div className="absolute bottom-0 w-full bg-slate-300 dark:bg-slate-700 transition-all duration-300" style={{ height: "20%" }}></div>
                </div>
                <span className="text-xs font-medium text-slate-500">Juin</span>
              </div>
            </div>
          </div>
          {/* Legislative Tracker Table */}
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark shadow-sm overflow-hidden">
            <div className="p-6 border-b border-border-light dark:border-border-dark flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Suivi des Textes</h3>
                <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold px-2 py-0.5 rounded-full">4 Nouveaux</span>
              </div>
              <button className="text-primary text-sm font-medium hover:underline">Voir tout</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 dark:text-slate-400">
                <thead className="bg-background-light dark:bg-background-dark text-slate-700 dark:text-slate-200 uppercase text-xs font-semibold">
                  <tr>
                    <th className="px-6 py-4" scope="col">Titre du projet</th>
                    <th className="px-6 py-4" scope="col">Status</th>
                    <th className="px-6 py-4" scope="col">Dernière maj</th>
                    <th className="px-6 py-4 text-right" scope="col">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light dark:divide-border-dark">
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                      Loi Climat & Résilience
                      <div className="text-xs font-normal text-slate-400 mt-0.5">Réf: 2023-458</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
                        En débat
                      </span>
                    </td>
                    <td className="px-6 py-4">Aujourd'hui, 10:30</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">visibility</span></button>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                      Réforme Numérique
                      <div className="text-xs font-normal text-slate-400 mt-0.5">Réf: 2023-490</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                        Adopté
                      </span>
                    </td>
                    <td className="px-6 py-4">Hier, 14:15</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">visibility</span></button>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                      Sécurité des Données
                      <div className="text-xs font-normal text-slate-400 mt-0.5">Réf: 2023-512</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300">
                        Commission
                      </span>
                    </td>
                    <td className="px-6 py-4">22 Oct, 09:00</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">visibility</span></button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {/* Right Column (1/3 width) */}
        <div className="space-y-6">
          {/* Watchlist / Officials */}
          <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Annuaire Clé</h3>
              <button className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"><span className="material-symbols-outlined">more_horiz</span></button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-background-light dark:bg-background-dark border border-transparent hover:border-border-light dark:hover:border-border-dark transition-all cursor-pointer">
                <div className="h-10 w-10 rounded-full bg-cover bg-center flex-shrink-0" data-alt="Female politician portrait" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCMyvpMa0aPMqgyudsukF_80xCod-cTBH_u7PRcw6w6RlDAMgg-_XKO420MApKnq9gwoa5BpqZkR2zWeNmHhdTJP4pRNIOm-FyQKm7Drq5fGvl2qH0Jm1pXZgeXX85e5VUtNDbs8LOqNDML9Sig0X3WugoUjvTMyhRjUCV5YDuUGoGdpVR759xHjf4njo4C9G9UQpWQ2VHDmGyFjFAoFTO5rO3t8xAA-2YU2qiFlA_XUuTMI_jgQczGhgBDxE2jdO8ZgbUa5RKHFnkd')" }}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">Sophie Dubois</p>
                  <p className="text-xs text-slate-500 truncate">Députée, Commission Lois</p>
                </div>
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-background-light dark:bg-background-dark border border-transparent hover:border-border-light dark:hover:border-border-dark transition-all cursor-pointer">
                <div className="h-10 w-10 rounded-full bg-cover bg-center flex-shrink-0" data-alt="Male politician portrait" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBSexLvUyYzkl8OFvo6qc9j-wRdvkxo4qFwuyAAJBbeXSq9AKcg7Ts9arfz0QbdmEyDPevFAKOBehnu-7497e59-VhbG9kljnoE_OqmGlj3ZJz9qM6gyVvHCv7lyPOJbLWJvhsMxQSwvPH8ElC8v_B63ypI9Gi0cyZtCsk3SCiJKhgbd_FN6ELGHe5SD_DqCNSIYEPeTU0_peNDqMPrFxLKpidotajz1T57v5BXQQiA1Mw1dBkhbXlWJi3rJmpd8SKko91iiIMLLVSP')" }}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">Jean Moreau</p>
                  <p className="text-xs text-slate-500 truncate">Sénateur</p>
                </div>
                <div className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-600"></div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-background-light dark:bg-background-dark border border-transparent hover:border-border-light dark:hover:border-border-dark transition-all cursor-pointer">
                <div className="h-10 w-10 rounded-full bg-cover bg-center flex-shrink-0" data-alt="Female official portrait" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDk5emM7CaYWViFw7tWgmOaTqGl8SHkEsmRwf0eSwZMpTT5SO9kUcSjN6t9R4xWQWp1XR0klgoN0RX9xwfzcSQ7mDa_GMFMkbEQsrvcVi3XMShL-OzYghZX1tf9BJwar0X-HvHKuPpmbW6JcaqVaPtmkkdFmjIJ7187wtz7PiFghpwmBZY3Fa1gce4O7XWZzbGi88TQqUeszUjV9xc8dby7izPHweIsMWa1ZGDPftHPX6JA2oiswMbfcp-eMeYQlKvBotqMBoaw_kSu')" }}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">Claire Bennet</p>
                  <p className="text-xs text-slate-500 truncate">Ministère de la Justice</p>
                </div>
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
              </div>
            </div>
            <button className="w-full mt-4 py-2 text-sm text-primary font-medium hover:bg-primary/5 rounded-lg transition-colors">Voir l'annuaire complet</button>
          </div>
          {/* Client Activity Timeline */}
          <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-5">Activité Clients</h3>
            <div className="relative border-l border-border-light dark:border-border-dark ml-3 space-y-6 pb-2">
              <div className="relative pl-6 group">
                <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-white dark:ring-surface-dark group-hover:scale-110 transition-transform"></span>
                <p className="text-xs text-slate-400 mb-0.5">Il y a 2 heures</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">Cabinet Martin & Co</p>
                <p className="text-sm text-slate-500">Nouveau document ajouté au dossier "Fusion-Acquisition".</p>
              </div>
              <div className="relative pl-6 group">
                <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600 ring-4 ring-white dark:ring-surface-dark group-hover:scale-110 transition-transform"></span>
                <p className="text-xs text-slate-400 mb-0.5">Hier, 16:30</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">Ville de Lyon</p>
                <p className="text-sm text-slate-500">Réunion de debriefing planifiée pour le 25 Oct.</p>
              </div>
              <div className="relative pl-6 group">
                <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600 ring-4 ring-white dark:ring-surface-dark group-hover:scale-110 transition-transform"></span>
                <p className="text-xs text-slate-400 mb-0.5">22 Oct</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">TechSolution SA</p>
                <p className="text-sm text-slate-500">Facture #4920 réglée.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Widgets Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8">
        {/* Quick Tasks */}
        <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Tâches Rapides</h3>
            <button className="text-primary hover:bg-primary/10 rounded p-1"><span className="material-symbols-outlined">add</span></button>
          </div>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <input className="mt-1 rounded border-slate-300 text-primary focus:ring-primary bg-transparent" type="checkbox" />
              <label className="text-sm text-slate-700 dark:text-slate-200">Relire l'amendement 402 avant la séance de 14h</label>
            </li>
            <li className="flex items-start gap-3">
              <input checked readOnly className="mt-1 rounded border-slate-300 text-primary focus:ring-primary bg-transparent" type="checkbox" />
              <label className="text-sm text-slate-400 line-through">Envoyer le compte-rendu à M. le Maire</label>
            </li>
            <li className="flex items-start gap-3">
              <input className="mt-1 rounded border-slate-300 text-primary focus:ring-primary bg-transparent" type="checkbox" />
              <label className="text-sm text-slate-700 dark:text-slate-200">Préparer le dossier pour la Commission des Finances</label>
            </li>
          </ul>
        </div>
        {/* Upcoming Events / Mini Calendar */}
        <div className="bg-primary text-white p-6 rounded-xl shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 opacity-10">
            <span className="material-symbols-outlined text-[150px]">calendar_month</span>
          </div>
          <div className="relative z-10">
            <h3 className="text-lg font-bold mb-4">Prochain Événement</h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-center min-w-[70px]">
                <span className="block text-xs uppercase opacity-80">OCT</span>
                <span className="block text-2xl font-black">25</span>
              </div>
              <div>
                <h4 className="font-bold text-xl">Audition Sénat</h4>
                <p className="opacity-80 text-sm flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-[16px]">schedule</span> 14:00 - 16:00
                </p>
                <p className="opacity-80 text-sm flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">location_on</span> Palais du Luxembourg
                </p>
              </div>
            </div>
            <button className="w-full bg-white text-primary font-bold py-2 rounded-lg hover:bg-blue-50 transition-colors">Voir l'agenda complet</button>
          </div>
        </div>
      </div>
    </div>
  );
}
