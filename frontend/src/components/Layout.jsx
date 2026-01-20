import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children }) {
   return (
      <div className="flex flex-col min-h-screen">
         <Navbar />
         <main className="flex-grow pt-16 bg-slate-50 dark:bg-dark-bg text-slate-900 dark:text-gray-100 transition-colors duration-300">
            {children}
         </main>
         <Footer />
      </div>
   );
}
