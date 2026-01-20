import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, MapPin, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function JadwalShalat() {
   const [cities, setCities] = useState([]);
   const [search, setSearch] = useState('');
   const [selectedCity, setSelectedCity] = useState(null);
   const [schedule, setSchedule] = useState(null);
   const [loading, setLoading] = useState(false);

   // Default to Jakarta just for initial view or empty
   const [nextPrayer, setNextPrayer] = useState(null);

   useEffect(() => {
      // In a real app, use the API service.
      // fetchCities();
   }, []);

   const searchCity = async (e) => {
      e.preventDefault();
      setLoading(true);
      try {
         // Direct call or use service
         const response = await axios.get(`http://localhost:8000/api/prayer/cities?keyword=${search}`);
         setCities(response.data.data);
      } catch (error) {
         console.error(error);
      } finally {
         setLoading(false);
      }
   };

   const selectCity = async (city) => {
      setSelectedCity(city);
      setCities([]);
      setSearch(city.lokasi);

      // Fetch schedule
      try {
         const today = new Date().toISOString().slice(0, 10);
         const response = await axios.get(`http://localhost:8000/api/prayer/schedule/${city.id}?date=${today}`);
         setSchedule(response.data.data.jadwal);
      } catch (error) {
         console.error(error);
      }
   };

   return (
      <div className="container mx-auto px-4 py-8 max-w-2xl">
         <div className="text-center mb-12">
            <h1 className="text-3xl font-serif font-bold text-gray-800 dark:text-primary-50 mb-4">
               Jadwal Shalat
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
               Cari kota Anda untuk melihat jadwal shalat hari ini
            </p>
         </div>

         <div className="relative mb-8">
            <form onSubmit={searchCity} className="relative">
               <input
                  type="text"
                  placeholder="Cari Kota / Kabupaten..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 dark:border-primary-900/50 bg-white dark:bg-dark-surface shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
               />
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
               <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 bg-primary-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
                  Cari
               </button>
            </form>

            {cities.length > 0 && (
               <div className="absolute top-full left-0 right-0 bg-white dark:bg-dark-surface mt-2 rounded-xl shadow-xl border border-gray-100 dark:border-primary-900/30 z-10 max-h-60 overflow-y-auto">
                  {cities.map((city) => (
                     <button
                        key={city.id}
                        onClick={() => selectCity(city)}
                        className="w-full text-left px-4 py-3 hover:bg-primary-50 dark:hover:bg-primary-900/20 flex items-center gap-2 border-b border-gray-50 dark:border-gray-800 last:border-0"
                     >
                        <MapPin size={16} className="text-primary-500" />
                        <span className="text-gray-700 dark:text-gray-200">{city.lokasi}</span>
                     </button>
                  ))}
               </div>
            )}
         </div>

         {schedule && (
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="bg-white dark:bg-dark-surface rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-primary-900/30"
            >
               <div className="bg-primary-600 p-6 text-white text-center">
                  <h2 className="text-2xl font-bold mb-1">{selectedCity.lokasi}</h2>
                  <p className="opacity-90">{schedule.tanggal}</p>
               </div>

               <div className="p-6 grid gap-4">
                  <PrayerItem name="Subuh" time={schedule.subuh} />
                  <PrayerItem name="Dzuhur" time={schedule.dzuhur} />
                  <PrayerItem name="Ashar" time={schedule.ashar} />
                  <PrayerItem name="Maghrib" time={schedule.maghrib} isActive />
                  <PrayerItem name="Isya" time={schedule.isya} />
               </div>
            </motion.div>
         )}
      </div>
   );
}

function PrayerItem({ name, time, isActive }) {
   return (
      <div className={`flex justify-between items-center p-4 rounded-xl ${isActive ? 'bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800' : 'bg-gray-50 dark:bg-zinc-800/50'}`}>
         <div className="flex items-center gap-3">
            <Clock size={20} className={isActive ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400'} />
            <span className={`font-medium ${isActive ? 'text-primary-900 dark:text-primary-400' : 'text-gray-700 dark:text-gray-300'}`}>{name}</span>
         </div>
         <span className={`text-xl font-bold ${isActive ? 'text-primary-700 dark:text-primary-400' : 'text-gray-800 dark:text-gray-200'}`}>{time}</span>
      </div>
   );
}
