import { Link } from 'react-router-dom';
import { BookOpen, Clock, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
   return (
      <div className="min-h-screen relative overflow-hidden">
         {/* Ambient Background Glows */}
         <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none z-[-1]">
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary-500/20 dark:bg-primary-500/10 rounded-full blur-[100px] animate-pulse"></div>
            <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-gold-400/20 dark:bg-gold-500/10 rounded-full blur-[100px] delay-1000"></div>
         </div>

         <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
            {/* Hero Section */}
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, ease: "easeOut" }}
               className="text-center max-w-4xl mx-auto"
            >
               <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-primary-50 dark:bg-primary-900/30 border border-primary-100 dark:border-primary-800 backdrop-blur-sm">
                  <span className="text-sm font-medium text-primary-600 dark:text-primary-300"> ✨ Platform Al-Qur'an Digital Terbaik</span>
               </div>

               <h1 className="text-6xl md:text-8xl font-serif font-black tracking-tight text-slate-900 dark:text-white mb-6 leading-tight">
                  Al-Qur'an<span className="text-gradient">ID</span>
               </h1>

               <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
                  Temukan ketenangan jiwa dengan membaca <span className="font-semibold text-primary-600 dark:text-primary-400">Kitab Suci</span> dimana saja, kapan saja. Desain premium yang nyaman di mata.
               </p>

               <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
                  <Link to="/quran" className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white rounded-2xl font-semibold shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3">
                     <BookOpen size={22} className="text-white" />
                     <span>Mulai Membaca</span>
                  </Link>
                  <Link to="/jadwal-shalat" className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-2xl font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 shadow-md">
                     <Clock size={22} />
                     <span>Jadwal Shalat</span>
                  </Link>
               </div>
            </motion.div>

            {/* Features Grid */}
            <motion.div
               initial={{ opacity: 0, y: 40 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, delay: 0.2 }}
               viewport={{ once: true }}
               className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24"
            >
               <FeatureCard
                  to="/quran"
                  icon={<BookOpen className="w-8 h-8 text-primary-500" />}
                  title="Al-Qur'an Digital"
                  description="Akses 30 Juz Al-Qur'an dengan terjemahan Indonesia dan audio murottal jernih."
                  delay={0.1}
               />
               <FeatureCard
                  to="/doa"
                  icon={<Heart className="w-8 h-8 text-rose-500" />}
                  title="Kumpulan Doa"
                  description="Koleksi doa harian dan dzikir pilihan sesuai sunnah untuk amalan sehari-hari."
                  delay={0.2}
               />
               <FeatureCard
                  to="/jadwal-shalat"
                  icon={<Clock className="w-8 h-8 text-gold-500" />}
                  title="Jadwal Shalat"
                  description="Jadwal shalat akurat otomatis sesuai lokasi Anda dengan countdown waktu."
                  delay={0.3}
               />
            </motion.div>
         </div>
      </div>
   );
}

function FeatureCard({ icon, title, description, to, delay }) {
   return (
      <Link to={to} className="group relative block h-full">
         <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 rounded-3xl transform group-hover:scale-105 transition-transform duration-500"></div>
         <div className="relative h-full p-8 glass-effect rounded-3xl border border-slate-200/50 dark:border-slate-700/50 group-hover:border-primary-500/30 dark:group-hover:border-primary-400/30 transition-all duration-300 shadow-sm group-hover:shadow-glow">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 dark:bg-slate-800/80 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300">
               {icon}
            </div>
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors font-serif">
               {title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
               {description}
            </p>
            <div className="mt-6 flex items-center text-primary-600 dark:text-primary-400 font-medium group-hover:translate-x-2 transition-transform">
               <span>Akses Fitur</span>
               <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </div>
         </div>
      </Link>
   );
}
