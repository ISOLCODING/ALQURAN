import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, BookOpen, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
   const { theme, toggleTheme } = useTheme();
   const [isMenuOpen, setIsMenuOpen] = useState(false);
   const [scrolled, setScrolled] = useState(false);

   // Handle scroll effect
   if (typeof window !== 'undefined') {
      window.onscroll = () => setScrolled(window.scrollY > 20);
   }

   return (
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
         ? 'bg-white/90 dark:bg-quran-midnight/90 backdrop-blur-md shadow-lg border-b border-gray-100 dark:border-gray-800'
         : 'bg-transparent py-4'
         }`}>
         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
               {/* Logo */}
               <Link to="/" className="flex items-center gap-3 group">
                  <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary-600 to-primary-500 rounded-xl shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-transform duration-300">
                     <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-serif text-2xl font-bold text-gray-800 dark:text-white tracking-tight">
                     Al-Qur'an<span className="text-primary-600 dark:text-primary-400">ID</span>
                  </span>
               </Link>

               {/* Desktop Navigation */}
               <div className="hidden md:flex items-center gap-2">
                  <NavItem to="/" label="Beranda" />
                  <NavItem to="/quran" label="Baca Qur'an" />
                  <NavItem to="/jadwal-shalat" label="Jadwal Shalat" />
                  <NavItem to="/doa" label="Doa" />

                  <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-4"></div>

                  <button
                     onClick={toggleTheme}
                     className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
                     aria-label="Toggle Theme"
                  >
                     {theme === 'dark' ? <Sun size={20} className="text-secondary-400" /> : <Moon size={20} />}
                  </button>

                  <Link to="/login" className="ml-2 px-6 py-2.5 text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 rounded-xl shadow-lg shadow-primary-500/30 transition-all hover:-translate-y-0.5 active:translate-y-0">
                     Masuk
                  </Link>
               </div>

               {/* Mobile Menu Button */}
               <div className="md:hidden flex items-center gap-4">
                  <button
                     onClick={toggleTheme}
                     className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                     {theme === 'dark' ? <Sun size={20} className="text-secondary-400" /> : <Moon size={20} />}
                  </button>
                  <button
                     onClick={() => setIsMenuOpen(!isMenuOpen)}
                     className="p-2 text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
                  >
                     <Menu size={24} />
                  </button>
               </div>
            </div>
         </div>

         {/* Mobile Menu */}
         {isMenuOpen && (
            <div className="md:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-quran-midnight">
               <div className="px-4 py-6 space-y-2">
                  <MobileNavItem to="/" label="Beranda" onClick={() => setIsMenuOpen(false)} />
                  <MobileNavItem to="/quran" label="Baca Qur'an" onClick={() => setIsMenuOpen(false)} />
                  <MobileNavItem to="/jadwal-shalat" label="Jadwal Shalat" onClick={() => setIsMenuOpen(false)} />
                  <MobileNavItem to="/doa" label="Kumpulan Doa" onClick={() => setIsMenuOpen(false)} />

                  <div className="pt-4 mt-4 border-t border-gray-100 dark:border-gray-800">
                     <Link to="/login" className="block w-full py-3 text-center text-white bg-primary-600 rounded-xl font-bold shadow-lg shadow-primary-500/20">
                        Masuk Akun
                     </Link>
                  </div>
               </div>
            </div>
         )}
      </nav>
   );
}

function NavItem({ to, label }) {
   return (
      <Link to={to} className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-white/5 rounded-lg transition-all">
         {label}
      </Link>
   );
}

function MobileNavItem({ to, label, onClick }) {
   return (
      <Link to={to} onClick={onClick} className="block px-4 py-3 text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-primary-50 dark:hover:bg-white/5 hover:text-primary-600 dark:hover:text-primary-400 rounded-xl transition-colors">
         {label}
      </Link>
   );
}
