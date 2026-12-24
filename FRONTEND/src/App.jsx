import { useState, useEffect } from 'react';
import { SiteConfigProvider } from './context/SiteConfigContext';
import LoadingScreen from './components/LoadingScreen';
import AdminPanel from './components/AdminPanel';
import MusicPlayer from './components/MusicPlayer';
import Home from './pages/Home';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SiteConfigProvider>
      <LoadingScreen isVisible={loading} />
      <AdminPanel />
      <MusicPlayer />
      <Home />
    </SiteConfigProvider>
  );
}
