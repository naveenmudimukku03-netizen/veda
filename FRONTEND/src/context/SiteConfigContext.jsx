import { createContext, useContext, useState, useEffect, useRef } from 'react';
import {
  BABY_PROFILE,
  MILESTONES,
  GALLERY_PHOTOS,
  BALLOON_WISHES,
  INITIAL_WISHES,
  EVENT_SCHEDULE,
} from '../data/babyData';
import { saveSongToDb, loadSongFromDb, clearSongFromDb } from '../utils/audioStore';

const STORAGE_KEY = 'little_star_site_config_v1';

const DEFAULT_THEME = {
  pastelPink: '#F8DDE5',
  cream: '#FFF8EF',
  softPeach: '#F6C9AE',
  lightLavender: '#E9E0F5',
  warmBrown: '#8B6855',
  goldAccent: '#D9B76E',
};

const DEFAULT_CONFIG = {
  profile: {
    ...BABY_PROFILE,
    heroPortraitX: 50,
    heroPortraitY: 12,
    heroPortraitZoom: 1,
    heroBgImage: '/hero-bg.jpg',
    heroBgImages: ['/hero-bg.jpg', '/hero-bg-2.jpg'],
    heroBgOpacity: 0.95,
    heroBgZoom: 1,
    heroBgY: 25,
    heroBgFit: 'cover',
  },
  milestones: MILESTONES,
  gallery: GALLERY_PHOTOS,
  balloonWishes: BALLOON_WISHES,
  wishes: INITIAL_WISHES,
  schedule: EVENT_SCHEDULE,
  theme: DEFAULT_THEME,
};

const SiteConfigContext = createContext(null);

export function SiteConfigProvider({ children }) {
  const [config, setConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const mergedProfile = { ...DEFAULT_CONFIG.profile, ...(parsed.profile || {}) };
        if (mergedProfile.heroBgOpacity === 0.28 || mergedProfile.heroBgOpacity === 0.72) {
          mergedProfile.heroBgOpacity = 0.95;
        }
        if (!Array.isArray(parsed.profile?.heroBgImages)) {
          mergedProfile.heroBgImages = ['/hero-bg.jpg', '/hero-bg-2.jpg'];
        }
        return {
          ...DEFAULT_CONFIG,
          ...parsed,
          profile: mergedProfile,
          theme: { ...DEFAULT_THEME, ...(parsed.theme || {}) },
        };
      }
    } catch {
      // Fallback to defaults if localStorage is corrupted
    }
    return DEFAULT_CONFIG;
  });

  const [adminOpen, setAdminOpen] = useState(false);
  const [songUrl, setSongUrl] = useState('/birthday-song.mpeg');
  const [songName, setSongName] = useState('Birthday Song');
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    let active = true;
    if (localStorage.getItem('little_star_song_removed') === '1') {
      setSongUrl('');
      setSongName('');
      return;
    }
    loadSongFromDb()
      .then((record) => {
        if (active && record?.blob) {
          const url = URL.createObjectURL(record.blob);
          setSongUrl(url);
          setSongName(record.name || 'Birthday Song');
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const uploadSong = async (file) => {
    localStorage.removeItem('little_star_song_removed');
    const safeType =
      file.type && file.type !== 'application/octet-stream' ? file.type : 'audio/mpeg';
    const playableBlob = new Blob([file], { type: safeType });
    await saveSongToDb(playableBlob);
    if (songUrl && songUrl.startsWith('blob:')) URL.revokeObjectURL(songUrl);
    const url = URL.createObjectURL(playableBlob);
    setSongUrl(url);
    setSongName(file.name);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }, 80);
  };

  const removeSong = async () => {
    localStorage.setItem('little_star_song_removed', '1');
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
    if (songUrl && songUrl.startsWith('blob:')) URL.revokeObjectURL(songUrl);
    setSongUrl('');
    setSongName('');
    await clearSongFromDb().catch(() => {});
  };

  const togglePlaySong = () => {
    if (!audioRef.current || !songUrl) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore quota errors on large base64 images
    }
  }, [config]);

  const updateProfile = (patch) => {
    setConfig((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const updateTheme = (patch) => {
    setConfig((prev) => ({
      ...prev,
      theme: { ...prev.theme, ...patch },
    }));
  };

  const updateMilestone = (id, patch) => {
    setConfig((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
  };

  const addGalleryPhoto = (photo) => {
    setConfig((prev) => ({
      ...prev,
      gallery: [{ ...photo, id: `g-${Date.now()}` }, ...prev.gallery],
    }));
  };

  const updateGalleryPhoto = (id, patch) => {
    setConfig((prev) => ({
      ...prev,
      gallery: prev.gallery.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const deleteGalleryPhoto = (id) => {
    setConfig((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((p) => p.id !== id),
    }));
  };

  const addWish = (wish) => {
    setConfig((prev) => ({
      ...prev,
      wishes: [wish, ...prev.wishes],
    }));
  };

  const deleteWish = (id) => {
    setConfig((prev) => ({
      ...prev,
      wishes: prev.wishes.filter((w) => w.id !== id),
    }));
  };

  const setBalloonWishes = (list) => {
    setConfig((prev) => ({ ...prev, balloonWishes: list }));
  };

  const setSchedule = (list) => {
    setConfig((prev) => ({ ...prev, schedule: list }));
  };

  const resetAll = () => {
    localStorage.removeItem(STORAGE_KEY);
    setConfig(DEFAULT_CONFIG);
  };

  const importConfig = (newConfig) => {
    setConfig({
      ...DEFAULT_CONFIG,
      ...newConfig,
      profile: { ...DEFAULT_CONFIG.profile, ...(newConfig.profile || {}) },
      theme: { ...DEFAULT_THEME, ...(newConfig.theme || {}) },
    });
  };

  return (
    <SiteConfigContext.Provider
      value={{
        config,
        adminOpen,
        setAdminOpen,
        updateProfile,
        updateTheme,
        updateMilestone,
        addGalleryPhoto,
        updateGalleryPhoto,
        deleteGalleryPhoto,
        addWish,
        deleteWish,
        setBalloonWishes,
        setSchedule,
        resetAll,
        importConfig,
        songUrl,
        songName,
        isPlaying,
        uploadSong,
        removeSong,
        togglePlaySong,
      }}
    >
      {songUrl && (
        <audio
          ref={audioRef}
          src={songUrl}
          loop
          onEnded={() => setIsPlaying(false)}
          onPause={() => setIsPlaying(false)}
          onPlay={() => setIsPlaying(true)}
        />
      )}
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig() {
  const ctx = useContext(SiteConfigContext);
  if (!ctx) throw new Error('useSiteConfig must be used inside SiteConfigProvider');
  return ctx;
}

export function readFileAsDataUrl(file, maxSize = 1100, quality = 0.84) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
