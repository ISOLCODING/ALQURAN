import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import quranApi from '../services/quranApi';
import { motion } from 'framer-motion';

export default function QuranList() {
   const [suratList, setSuratList] = useState([]);
   const [loading, setLoading] = useState(true);
   const [searchTerm, setSearchTerm] = useState('');

   useEffect(() => {
      const fetchSurat = async () => {
         try {
            const data = await quranApi.getAllSurat();
            setSuratList(data);
         } catch (error) {
            console.error('Failed to fetch surat list', error);
         } finally {
            setLoading(false);
         }
      };

      fetchSurat();
   }, []);

   const filteredSurat = suratList.filter(surat =>
      surat.nama_latin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      surat.arti.toLowerCase().includes(searchTerm.toLowerCase())
   );

   return (
      <div className="container mx-auto px-4 py-8">
         {/* Header & Search */}
         <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 dark:text-primary-50 mb-4">
               Daftar Surat
            </h1>
            <div className="max-w-md mx-auto relative">
               <input
                  type="text"
                  placeholder="Cari surat..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-primary-900/50 bg-white dark:bg-dark-surface text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 shadow-sm transition-all"
               />
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            </div>
         </div>

         {/* Loading State */}
         {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
               {[...Array(9)].map((_, i) => (
                  <div key={i} className="h-24 bg-gray-100 dark:bg-dark-surface rounded-xl animate-pulse"></div>
               ))}
            </div>
         ) : (
            /* Surat Grid */
            <motion.div
               className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
            >
               {filteredSurat.map((surat, index) => (
                  <Link
                     key={surat.nomor}
                     to={`/quran/${surat.nomor}`}
                     className="group flex items-center p-4 bg-white dark:bg-dark-surface rounded-xl border border-gray-100 dark:border-primary-900/30 hover:border-primary-500 dark:hover:border-primary-500 hover:shadow-lg transition-all"
                  >
                     <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-gray-50 dark:bg-primary-900/20 rounded-lg group-hover:bg-primary-600 dark:group-hover:bg-primary-600 transition-colors">
                        <span className="font-bold text-gray-400 dark:text-primary-400 group-hover:text-white">
                           {surat.nomor}
                        </span>
                     </div>

                     <div className="ml-4 flex-grow">
                        <h3 className="font-bold text-gray-800 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                           {surat.nama_latin}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                           {surat.arti} • {surat.jumlah_ayat} Ayat
                        </p>
                     </div>

                     <div className="text-right">
                        <span className="font-serif text-2xl text-gray-800 dark:text-gray-200 font-arabic">
                           {surat.nama_arab}
                        </span>
                     </div>
                  </Link>
               ))}
            </motion.div>
         )}
      </div>
   );
}
