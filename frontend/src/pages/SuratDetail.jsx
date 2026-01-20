import { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, Pause, ChevronLeft, Info } from 'lucide-react';
import quranApi from '../services/quranApi';
import { motion } from 'framer-motion';

export default function SuratDetail() {
   const { nomor } = useParams();
   const [surat, setSurat] = useState(null);
   const [loading, setLoading] = useState(true);
   const [playingAyat, setPlayingAyat] = useState(null);
   const audioRef = useRef(new Audio());

   useEffect(() => {
      const fetchDetail = async () => {
         try {
            const data = await quranApi.getSuratDetail(nomor);
            setSurat(data);
         } catch (error) {
            console.error('Failed to fetch surat detail', error);
         } finally {
            setLoading(false);
         }
      };
      fetchDetail();

      return () => {
         audioRef.current.pause();
      };
   }, [nomor]);

   const playAudio = (audioUrl, ayatNomor) => {
      if (playingAyat === ayatNomor) {
         audioRef.current.pause();
         setPlayingAyat(null);
      } else {
         audioRef.current.src = audioUrl;
         audioRef.current.play();
         setPlayingAyat(ayatNomor);
         audioRef.current.onended = () => setPlayingAyat(null);
      }
   };

   if (loading) return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
         <div className="h-40 bg-gray-100 dark:bg-dark-surface rounded-2xl animate-pulse mb-8"></div>
         <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
               <div key={i} className="h-32 bg-gray-100 dark:bg-dark-surface rounded-xl animate-pulse"></div>
            ))}
         </div>
      </div>
   );

   if (!surat) return <div className="text-center py-20">Surat tidak ditemukan</div>;

   return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
         <Link to="/quran" className="inline-flex items-center text-gray-500 hover:text-primary-600 mb-6 transition-colors">
            <ChevronLeft size={20} /> Kembali ke Daftar
         </Link>

         {/* Header Surat */}
         <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-primary-600 text-white rounded-3xl p-8 text-center shadow-xl mb-10 overflow-hidden relative"
         >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>

            <h1 className="font-serif text-4xl mb-2 font-arabic">{surat.nama_arab}</h1>
            <h2 className="text-2xl font-bold mb-4">{surat.nama_latin}</h2>
            <p className="text-primary-100 mb-6">
               {surat.arti} • {surat.jumlah_ayat} Ayat • {surat.tempat_turun}
            </p>

            {surat.nomor !== 1 && surat.nomor !== 9 && (
               <div className="font-serif text-3xl font-arabic mt-8 text-white/90">
                  بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
               </div>
            )}
         </motion.div>

         {/* List Ayat */}
         <div className="space-y-6">
            {/* Note: Controller returns 'ayat' (mapped from 'ayats') */}
            {surat.ayat && surat.ayat.map((ayat, index) => (
               <motion.div
                  key={ayat.nomor_ayat}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`p-6 rounded-2xl border-b-2 bg-white dark:bg-dark-surface transition-colors ${playingAyat === ayat.nomor_ayat
                     ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10'
                     : 'border-gray-100 dark:border-primary-900/30'
                     }`}
               >
                  <div className="flex justify-between items-start mb-6">
                     <div className="flex items-center gap-3">
                        <span className="w-10 h-10 flex items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 font-bold text-sm">
                           {ayat.nomor_ayat}
                        </span>
                        {/* Audio disabled temporarily until MP3 urls are migrated to DB */}
                        {/* 
                        <button
                           onClick={() => playAudio(ayat.audio?.['05'] || ayat.audio?.['01'], ayat.nomor_ayat)}
                           className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-primary-900/30 text-gray-500 transition-colors"
                        >
                           {playingAyat === ayat.nomor_ayat ? <Pause size={20} className="text-primary-600" /> : <Play size={20} />}
                        </button>
                        */}
                     </div>
                  </div>

                  <div className="text-right mb-6">
                     <p className="font-serif text-3xl md:text-4xl text-gray-800 dark:text-gray-100 leading-loose font-arabic">
                        {ayat.teks_arab}
                     </p>
                  </div>

                  <div className="space-y-2">
                     <p className="text-emerald-700 dark:text-emerald-400 italic text-lg mb-2">
                        {ayat.teks_latin}
                     </p>
                     <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {ayat.teks_terjemah}
                     </p>
                  </div>
               </motion.div>
            ))}
         </div>
      </div>
   );
}
