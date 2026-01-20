import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import { ThemeProvider } from './context/ThemeContext';
import Home from './pages/Home';
import QuranList from './pages/QuranList';
import SuratDetail from './pages/SuratDetail';
import JadwalShalat from './pages/JadwalShalat';
import DoaList from './pages/DoaList';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quran" element={<QuranList />} />
            <Route path="/quran/:nomor" element={<SuratDetail />} />
            <Route path="/jadwal-shalat" element={<JadwalShalat />} />
            <Route path="/doa" element={<DoaList />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
