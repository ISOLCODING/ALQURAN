import { Github, Heart } from 'lucide-react';

export default function Footer() {
   return (
      <footer className="bg-white dark:bg-dark-surface border-t border-gray-100 dark:border-emerald-900/30 py-12">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
               <div className="md:col-span-2">
                  <h3 className="font-serif text-xl font-bold text-gray-800 dark:text-emerald-50 mb-4">
                     Al-Qur'an<span className="text-emerald-600 dark:text-emerald-400">ID</span>
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 leading-relaxed max-w-sm">
                     Platform digital Islami yang dirancang untuk memudahkan umat Muslim di Indonesia dalam beribadah, membaca Al-Qur'an, dan mengakses doa harian dengan antarmuka yang tenang dan bebas iklan.
                  </p>
               </div>

               <div>
                  <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-4">Fitur Utama</h4>
                  <ul className="space-y-2 text-gray-500 dark:text-gray-400">
                     <li><a href="/quran" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Al-Qur'an Digital</a></li>
                     <li><a href="/jadwal-shalat" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Jadwal Shalat</a></li>
                     <li><a href="/doa" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Kumpulan Doa</a></li>
                     <li><a href="/audio" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Audio Tilawah</a></li>
                  </ul>
               </div>

               <div>
                  <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-4">Tautan</h4>
                  <ul className="space-y-2 text-gray-500 dark:text-gray-400">
                     <li><a href="/about" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Tentang Kami</a></li>
                     <li><a href="/privacy" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Privasi & Keamanan</a></li>
                     <li><a href="https://github.com/your-repo" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                        <Github size={16} /> GitHub
                     </a></li>
                  </ul>
               </div>
            </div>

            <div className="pt-8 border-t border-gray-100 dark:border-emerald-900/30 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400 dark:text-gray-500">
               <p>&copy; {new Date().getFullYear()} Al-Qur'an ID. All rights reserved.</p>
               <div className="flex items-center gap-1">
                  <span>Dibuat dengan</span>
                  <Heart size={14} className="text-red-500 fill-red-500" />
                  <span>untuk Ummat</span>
               </div>
            </div>
         </div>
      </footer>
   );
}
