import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Home,
  Image as ImageIcon,
  CalendarHeart,
  MessageSquareHeart,
  Upload,
  Plus,
  Trash2,
  Download,
  RotateCcw,
  Sparkles,
  Check,
  Music,
  Play,
  Pause,
} from 'lucide-react';
import { GALLERY_CATEGORIES } from '../data/babyData';
import { useSiteConfig, readFileAsDataUrl } from '../context/SiteConfigContext';

const TABS = [
  { id: 'home', label: 'Home & Profile', icon: Home },
  { id: 'gallery', label: 'Photo Gallery', icon: ImageIcon },
  { id: 'journey', label: '12-Month Journey', icon: CalendarHeart },
  { id: 'wishes', label: 'Wishes & Backup', icon: MessageSquareHeart },
];

export default function AdminPanel() {
  const {
    config,
    adminOpen,
    setAdminOpen,
    updateProfile,
    updateMilestone,
    addGalleryPhoto,
    deleteGalleryPhoto,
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
  } = useSiteConfig();

  const [activeTab, setActiveTab] = useState('home');
  const [savedToast, setSavedToast] = useState('');

  // New Gallery Photo state
  const [newPhoto, setNewPhoto] = useState({
    url: '',
    caption: '',
    category: 'Memories',
    aspect: 'square',
    date: 'Jan 2027',
  });

  // Selected Milestone ID for editing
  const [selectedMonthId, setSelectedMonthId] = useState(1);

  // New Balloon Wish
  const [newBalloonWish, setNewBalloonWish] = useState('');

  // New Schedule Slot
  const [newSlot, setNewSlot] = useState({ time: '', title: '', description: '' });

  const notify = (msg) => {
    setSavedToast(msg);
    setTimeout(() => setSavedToast(''), 2200);
  };

  const handleHeroPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    updateProfile({ heroPortrait: dataUrl });
    notify('Hero portrait updated!');
  };

  const handleGalleryFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    setNewPhoto((prev) => ({ ...prev, url: dataUrl }));
  };

  const handleAddPhoto = (e) => {
    e.preventDefault();
    if (!newPhoto.url.trim()) return;
    addGalleryPhoto({
      ...newPhoto,
      caption: newPhoto.caption.trim() || 'Precious little star moment',
    });
    setNewPhoto({ url: '', caption: '', category: 'Memories', aspect: 'square', date: 'Jan 2027' });
    notify('Photo added to gallery!');
  };

  const handleMilestonePhotoUpload = async (id, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    updateMilestone(id, { photo: dataUrl });
    notify(`Month ${id} photo updated!`);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `little-star-config-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Backup exported!');
  };

  const handleImportJson = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      importConfig(parsed);
      notify('Backup restored!');
    } catch {
      notify('Invalid JSON file');
    }
  };

  const activeMilestone =
    config.milestones.find((m) => m.id === selectedMonthId) || config.milestones[0];

  const rsvps = (() => {
    try {
      return JSON.parse(localStorage.getItem('little_star_rsvps') || '[]');
    } catch {
      return [];
    }
  })();

  return (
    <AnimatePresence>
      {adminOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2921]/65 p-2 sm:p-5 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#D9B76E]/45 bg-[#FFF8EF] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#D9B76E]/30 bg-gradient-to-r from-[#F8DDE5]/65 via-[#FFF8EF] to-[#E9E0F5]/65 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D9B76E] text-white shadow-sm">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C4438]">
                    Little Star — Admin Customization Studio
                  </h2>
                  <p className="text-[11px] text-[#8B6855]">
                    Changes save automatically to your browser & update the site live
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {savedToast && (
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                    <Check className="h-3.5 w-3.5" /> {savedToast}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setAdminOpen(false)}
                  aria-label="Close Admin Studio"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#5C4438] shadow hover:bg-[#F8DDE5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1.5 overflow-x-auto border-b border-[#D9B76E]/25 bg-white/60 px-4 py-2.5">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[#8B6855] text-[#FFF8EF] shadow-sm'
                        : 'text-[#8B6855] hover:bg-[#F8DDE5]/50'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
              {/* TAB 1: HOME & PROFILE */}
              {activeTab === 'home' && (
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4 rounded-2xl border border-[#D9B76E]/30 bg-white/80 p-5">
                    <h3 className="font-serif text-lg font-bold text-[#5C4438]">
                      Baby & Hero Text
                    </h3>

                    <div>
                      <label className="block text-xs font-semibold text-[#5C4438]">Baby Full Name</label>
                      <input
                        type="text"
                        value={config.profile.name}
                        onChange={(e) => updateProfile({ name: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#5C4438]">Short / Nickname</label>
                      <input
                        type="text"
                        value={config.profile.shortName}
                        onChange={(e) => updateProfile({ shortName: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#5C4438]">Hero Eyebrow Tagline</label>
                      <input
                        type="text"
                        value={config.profile.tagline}
                        onChange={(e) => updateProfile({ tagline: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#5C4438]">Invitation Subtitle</label>
                      <input
                        type="text"
                        value={config.profile.invitationSubtitle}
                        onChange={(e) => updateProfile({ invitationSubtitle: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-sm"
                      />
                    </div>

                    {/* Birthday Song Upload */}
                    <div className="pt-2 border-t border-[#D9B76E]/25 space-y-2.5">
                      <label className="flex items-center gap-1.5 text-xs font-semibold text-[#5C4438]">
                        <Music className="h-3.5 w-3.5 text-[#D9B76E]" />
                        Birthday Background Song (MP3, MPEG, M4A, OGG, WAV, any audio)
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F8DDE5] px-4 py-2 text-xs font-semibold text-[#5C4438] hover:bg-[#F6C9AE]/70">
                          <Upload className="h-3.5 w-3.5" />
                          {songUrl ? 'Change Song' : 'Upload Song'}
                          <input
                            type="file"
                            accept="audio/*,video/mpeg,video/mp4,.mp3,.mpeg,.mpg,.m4a,.aac,.ogg,.opus,.wav,.flac,.webm,.mp4"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              await uploadSong(file);
                              notify('Birthday song uploaded & playing!');
                            }}
                            className="hidden"
                          />
                        </label>

                        {songUrl && (
                          <>
                            <button
                              type="button"
                              onClick={togglePlaySong}
                              className="inline-flex items-center gap-1 rounded-full border border-[#D9B76E]/50 bg-white px-3.5 py-2 text-xs font-semibold text-[#8B6855]"
                            >
                              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                              {isPlaying ? 'Pause' : 'Play'}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                removeSong();
                                notify('Song removed');
                              }}
                              className="text-xs font-semibold text-rose-500 hover:underline"
                            >
                              Remove
                            </button>
                          </>
                        )}
                      </div>
                      {songName && (
                        <p className="truncate text-[11px] font-medium text-[#8B6855]">
                          Loaded: {songName}
                        </p>
                      )}
                    </div>

                    {/* Hero Background Slideshow Images */}
                    <div className="pt-2 border-t border-[#D9B76E]/25 space-y-2.5">
                      <label className="block text-xs font-semibold text-[#5C4438]">
                        Hero Background Slideshow ({(config.profile.heroBgImages || []).length} photos)
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {(config.profile.heroBgImages || []).map((src, idx) => (
                          <div key={idx} className="relative h-14 w-14 overflow-hidden rounded-xl border border-[#D9B76E]/40">
                            <img src={src} alt={`Bg ${idx + 1}`} className="h-full w-full object-cover object-top" />
                            <button
                              type="button"
                              onClick={() =>
                                updateProfile({
                                  heroBgImages: (config.profile.heroBgImages || []).filter((_, i) => i !== idx),
                                })
                              }
                              className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] text-white"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center gap-3">
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#E9E0F5] px-3.5 py-1.5 text-xs font-semibold text-[#5C4438]">
                          <Upload className="h-3.5 w-3.5" />
                          Add Slideshow Photo
                          <input
                            type="file"
                            accept="image/*"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const dataUrl = await readFileAsDataUrl(file);
                              updateProfile({
                                heroBgImages: [...(config.profile.heroBgImages || []), dataUrl],
                              });
                              notify('Added to background slideshow!');
                            }}
                            className="hidden"
                          />
                        </label>
                      </div>
                      <div className="space-y-2 rounded-xl bg-[#FFF8EF] p-3 border border-[#D9B76E]/25">
                        <div className="flex items-center justify-between text-[11px] font-semibold text-[#5C4438]">
                          <span>Background Fit</span>
                          <button
                            type="button"
                            onClick={() =>
                              updateProfile({
                                heroBgFit: config.profile.heroBgFit === 'contain' ? 'cover' : 'contain',
                              })
                            }
                            className="rounded-full bg-white px-2.5 py-0.5 text-[10px] border border-[#D9B76E]/40 text-[#8B6855]"
                          >
                            {config.profile.heroBgFit === 'contain' ? 'Full Photo (No Crop)' : 'Fill Screen'}
                          </button>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <label className="block text-[10px] font-semibold text-[#5C4438]">
                              Visibility ({Math.round((config.profile.heroBgOpacity ?? 0.95) * 100)}%)
                            </label>
                            <input
                              type="range"
                              min="0.1"
                              max="1"
                              step="0.05"
                              value={config.profile.heroBgOpacity ?? 0.95}
                              onChange={(e) => updateProfile({ heroBgOpacity: Number(e.target.value) })}
                              className="w-full accent-[#8B6855]"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-semibold text-[#5C4438]">
                              Zoom ({(config.profile.heroBgZoom ?? 1).toFixed(2)}x)
                            </label>
                            <input
                              type="range"
                              min="0.6"
                              max="1.8"
                              step="0.05"
                              value={config.profile.heroBgZoom ?? 1}
                              onChange={(e) => updateProfile({ heroBgZoom: Number(e.target.value) })}
                              className="w-full accent-[#8B6855]"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-semibold text-[#5C4438]">
                              Vertical ({config.profile.heroBgY ?? 25}%)
                            </label>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={config.profile.heroBgY ?? 25}
                              onChange={(e) => updateProfile({ heroBgY: Number(e.target.value) })}
                              className="w-full accent-[#8B6855]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 rounded-2xl border border-[#D9B76E]/30 bg-white/80 p-5">
                    <h3 className="font-serif text-lg font-bold text-[#5C4438]">
                      Hero Portrait & Birthday Date
                    </h3>

                    <div className="flex items-center gap-4">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#D9B76E]">
                        <img
                          src={config.profile.heroPortrait}
                          alt="Hero preview"
                          style={{
                            objectPosition: `${config.profile.heroPortraitX ?? 50}% ${config.profile.heroPortraitY ?? 12}%`,
                            transform: `scale(${config.profile.heroPortraitZoom ?? 1})`,
                          }}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex-1 space-y-2">
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F8DDE5] px-4 py-2 text-xs font-semibold text-[#5C4438] hover:bg-[#F6C9AE]/70">
                          <Upload className="h-3.5 w-3.5" />
                          Upload Portrait Photo
                          <input type="file" accept="image/*" onChange={handleHeroPhotoUpload} className="hidden" />
                        </label>
                        <input
                          type="url"
                          value={config.profile.heroPortrait}
                          onChange={(e) => updateProfile({ heroPortrait: e.target.value })}
                          placeholder="Or paste image URL..."
                          className="w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-1.5 text-xs"
                        />
                      </div>
                    </div>

                    {/* Portrait Face Framing Sliders */}
                    <div className="grid grid-cols-3 gap-3 rounded-xl bg-[#FFF8EF] p-3 border border-[#D9B76E]/25">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#5C4438]">
                          Vertical ({config.profile.heroPortraitY ?? 12}%)
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={config.profile.heroPortraitY ?? 12}
                          onChange={(e) => updateProfile({ heroPortraitY: Number(e.target.value) })}
                          className="mt-1 w-full accent-[#8B6855]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#5C4438]">
                          Horizontal ({config.profile.heroPortraitX ?? 50}%)
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={config.profile.heroPortraitX ?? 50}
                          onChange={(e) => updateProfile({ heroPortraitX: Number(e.target.value) })}
                          className="mt-1 w-full accent-[#8B6855]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#5C4438]">
                          Zoom ({(config.profile.heroPortraitZoom ?? 1).toFixed(1)}x)
                        </label>
                        <input
                          type="range"
                          min="1"
                          max="1.8"
                          step="0.05"
                          value={config.profile.heroPortraitZoom ?? 1}
                          onChange={(e) => updateProfile({ heroPortraitZoom: Number(e.target.value) })}
                          className="mt-1 w-full accent-[#8B6855]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#5C4438]">
                        Countdown Target ISO Date
                      </label>
                      <input
                        type="text"
                        value={config.profile.birthdayDateISO}
                        onChange={(e) => updateProfile({ birthdayDateISO: e.target.value })}
                        placeholder="2027-01-24T17:00:00+05:30"
                        className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#5C4438]">Display Date</label>
                        <input
                          type="text"
                          value={config.profile.displayDate}
                          onChange={(e) => updateProfile({ displayDate: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#5C4438]">Short Date</label>
                        <input
                          type="text"
                          value={config.profile.shortDate}
                          onChange={(e) => updateProfile({ shortDate: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#5C4438]">Event Time</label>
                        <input
                          type="text"
                          value={config.profile.eventTime}
                          onChange={(e) => updateProfile({ eventTime: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#5C4438]">Dress Code</label>
                        <input
                          type="text"
                          value={config.profile.dressCode}
                          onChange={(e) => updateProfile({ dressCode: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: PHOTO GALLERY */}
              {activeTab === 'gallery' && (
                <div className="space-y-6">
                  <form
                    onSubmit={handleAddPhoto}
                    className="rounded-2xl border border-[#D9B76E]/35 bg-white/85 p-5 space-y-4"
                  >
                    <h3 className="font-serif text-lg font-bold text-[#5C4438]">
                      Add New Photo to Gallery
                    </h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F8DDE5] px-4 py-2 text-xs font-semibold text-[#5C4438]">
                          <Upload className="h-3.5 w-3.5" />
                          Choose Photo from Device
                          <input type="file" accept="image/*" onChange={handleGalleryFileUpload} className="hidden" />
                        </label>
                        <input
                          type="url"
                          value={newPhoto.url}
                          onChange={(e) => setNewPhoto({ ...newPhoto, url: e.target.value })}
                          placeholder="Or paste photo URL..."
                          className="w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-xs"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#5C4438]">Category</label>
                          <select
                            value={newPhoto.category}
                            onChange={(e) => setNewPhoto({ ...newPhoto, category: e.target.value })}
                            className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-xs"
                          >
                            {GALLERY_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#5C4438]">Size</label>
                          <select
                            value={newPhoto.aspect}
                            onChange={(e) => setNewPhoto({ ...newPhoto, aspect: e.target.value })}
                            className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-xs"
                          >
                            <option value="square">Square</option>
                            <option value="tall">Tall</option>
                            <option value="wide">Wide</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        value={newPhoto.caption}
                        onChange={(e) => setNewPhoto({ ...newPhoto, caption: e.target.value })}
                        placeholder="Photo caption..."
                        className="sm:col-span-2 rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        value={newPhoto.date}
                        onChange={(e) => setNewPhoto({ ...newPhoto, date: e.target.value })}
                        placeholder="Date (e.g. Jan 2027)"
                        className="rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-xs"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#8B6855] px-5 py-2.5 text-xs font-semibold text-white shadow hover:bg-[#5C4438]"
                    >
                      <Plus className="h-4 w-4" /> Add Photo
                    </button>
                  </form>

                  <div className="grid gap-4 sm:grid-cols-3">
                    {config.gallery.map((photo) => (
                      <div
                        key={photo.id}
                        className="flex items-center gap-3 rounded-2xl border border-[#D9B76E]/25 bg-white p-2.5"
                      >
                        <img
                          src={photo.url}
                          alt={photo.caption}
                          className="h-16 w-16 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="text-[10px] font-bold uppercase text-[#B88E44]">
                            {photo.category}
                          </span>
                          <p className="truncate text-xs font-medium text-[#5C4438]">
                            {photo.caption}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            deleteGalleryPhoto(photo.id);
                            notify('Photo removed');
                          }}
                          aria-label="Delete photo"
                          className="rounded-full p-2 text-rose-500 hover:bg-rose-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: 12-MONTH JOURNEY */}
              {activeTab === 'journey' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {config.milestones.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedMonthId(m.id)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          selectedMonthId === m.id
                            ? 'bg-[#8B6855] text-white'
                            : 'border border-[#D9B76E]/35 bg-white text-[#8B6855]'
                        }`}
                      >
                        Month {m.month}
                      </button>
                    ))}
                  </div>

                  {activeMilestone && (
                    <div className="grid gap-5 rounded-2xl border border-[#D9B76E]/35 bg-white/85 p-5 sm:grid-cols-3">
                      <div className="space-y-3">
                        <div className="h-48 w-full overflow-hidden rounded-2xl bg-[#FFF8EF] border border-[#D9B76E]/30">
                          <img
                            src={activeMilestone.photo}
                            alt={activeMilestone.title}
                            style={{
                              objectPosition: `${activeMilestone.photoX ?? 50}% ${activeMilestone.photoY ?? 20}%`,
                              transform: `scale(${activeMilestone.photoZoom ?? 1})`,
                            }}
                            className={`h-full w-full ${
                              activeMilestone.fitMode === 'contain' ? 'object-contain' : 'object-cover'
                            }`}
                          />
                        </div>
                        <label className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#F8DDE5] px-4 py-2 text-xs font-semibold text-[#5C4438]">
                          <Upload className="h-3.5 w-3.5" />
                          Change Month {activeMilestone.month} Photo
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleMilestonePhotoUpload(activeMilestone.id, e)}
                            className="hidden"
                          />
                        </label>

                        {/* Photo Framing Controls */}
                        <div className="space-y-2 rounded-xl bg-[#FFF8EF] p-3 border border-[#D9B76E]/25">
                          <div className="flex items-center justify-between text-[11px] font-semibold text-[#5C4438]">
                            <span>Photo Fit</span>
                            <button
                              type="button"
                              onClick={() =>
                                updateMilestone(activeMilestone.id, {
                                  fitMode: activeMilestone.fitMode === 'contain' ? 'cover' : 'contain',
                                })
                              }
                              className="rounded-full bg-white px-2.5 py-0.5 text-[10px] border border-[#D9B76E]/40 text-[#8B6855]"
                            >
                              {activeMilestone.fitMode === 'contain' ? 'Full Photo (No Crop)' : 'Fill Frame'}
                            </button>
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-[#5C4438]">
                              Vertical ({activeMilestone.photoY ?? 20}%)
                            </label>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={activeMilestone.photoY ?? 20}
                              onChange={(e) =>
                                updateMilestone(activeMilestone.id, { photoY: Number(e.target.value) })
                              }
                              className="w-full accent-[#8B6855]"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-[#5C4438]">
                              Zoom ({(activeMilestone.photoZoom ?? 1).toFixed(1)}x)
                            </label>
                            <input
                              type="range"
                              min="1"
                              max="1.8"
                              step="0.05"
                              value={activeMilestone.photoZoom ?? 1}
                              onChange={(e) =>
                                updateMilestone(activeMilestone.id, { photoZoom: Number(e.target.value) })
                              }
                              className="w-full accent-[#8B6855]"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="sm:col-span-2 space-y-3">
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className="block text-xs font-semibold text-[#5C4438]">Title</label>
                            <input
                              type="text"
                              value={activeMilestone.title}
                              onChange={(e) =>
                                updateMilestone(activeMilestone.id, { title: e.target.value })
                              }
                              className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#5C4438]">Date</label>
                            <input
                              type="text"
                              value={activeMilestone.date}
                              onChange={(e) =>
                                updateMilestone(activeMilestone.id, { date: e.target.value })
                              }
                              className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-sm"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#5C4438]">Short Caption</label>
                          <input
                            type="text"
                            value={activeMilestone.caption}
                            onChange={(e) =>
                              updateMilestone(activeMilestone.id, { caption: e.target.value })
                            }
                            className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#5C4438]">Full Memory Story</label>
                          <textarea
                            rows={3}
                            value={activeMilestone.story}
                            onChange={(e) =>
                              updateMilestone(activeMilestone.id, { story: e.target.value })
                            }
                            className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: VENUE & SCHEDULE */}
              {activeTab === 'event' && (
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-3 rounded-2xl border border-[#D9B76E]/30 bg-white/85 p-5">
                    <h3 className="font-serif text-lg font-bold text-[#5C4438]">Venue & Contact</h3>
                    <input
                      type="text"
                      value={config.profile.venueName}
                      onChange={(e) => updateProfile({ venueName: e.target.value })}
                      placeholder="Venue Name"
                      className="w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      value={config.profile.venueAddress}
                      onChange={(e) => updateProfile({ venueAddress: e.target.value })}
                      placeholder="Venue Address"
                      className="w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="url"
                      value={config.profile.googleMapsUrl}
                      onChange={(e) => updateProfile({ googleMapsUrl: e.target.value })}
                      placeholder="Google Maps Link"
                      className="w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-xs"
                    />
                    <textarea
                      rows={2}
                      value={config.profile.parkingInfo}
                      onChange={(e) => updateProfile({ parkingInfo: e.target.value })}
                      placeholder="Parking info"
                      className="w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-xs"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={config.profile.contactName}
                        onChange={(e) => updateProfile({ contactName: e.target.value })}
                        placeholder="Host Names"
                        className="rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        value={config.profile.contactPhone}
                        onChange={(e) => updateProfile({ contactPhone: e.target.value })}
                        placeholder="Phone"
                        className="rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-[#D9B76E]/30 bg-white/85 p-5">
                    <h3 className="font-serif text-lg font-bold text-[#5C4438]">Evening Schedule</h3>
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {config.schedule.map((slot, idx) => (
                        <div key={idx} className="flex items-start justify-between gap-2 rounded-xl border border-[#F8DDE5] bg-[#FFF8EF] p-2.5 text-xs">
                          <div>
                            <span className="font-bold text-[#B88E44]">{slot.time}</span> —{' '}
                            <span className="font-semibold text-[#5C4438]">{slot.title}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSchedule(config.schedule.filter((_, i) => i !== idx))}
                            className="text-rose-500 hover:text-rose-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-[#D9B76E]/25 space-y-2">
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={newSlot.time}
                          onChange={(e) => setNewSlot({ ...newSlot, time: e.target.value })}
                          placeholder="6:00 PM"
                          className="rounded-xl border border-[#D9B76E]/40 bg-white px-2.5 py-1.5 text-xs"
                        />
                        <input
                          type="text"
                          value={newSlot.title}
                          onChange={(e) => setNewSlot({ ...newSlot, title: e.target.value })}
                          placeholder="Activity title"
                          className="col-span-2 rounded-xl border border-[#D9B76E]/40 bg-white px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <input
                        type="text"
                        value={newSlot.description}
                        onChange={(e) => setNewSlot({ ...newSlot, description: e.target.value })}
                        placeholder="Short description..."
                        className="w-full rounded-xl border border-[#D9B76E]/40 bg-white px-2.5 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!newSlot.time.trim() || !newSlot.title.trim()) return;
                          setSchedule([...config.schedule, newSlot]);
                          setNewSlot({ time: '', title: '', description: '' });
                          notify('Schedule item added!');
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-[#8B6855] px-4 py-1.5 text-xs font-semibold text-white"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add Schedule Item
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: WISHES, RSVPS & BACKUP */}
              {activeTab === 'wishes' && (
                <div className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    {/* Balloon Wishes */}
                    <div className="rounded-2xl border border-[#D9B76E]/30 bg-white/85 p-5 space-y-3">
                      <h3 className="font-serif text-lg font-bold text-[#5C4438]">
                        Balloon Wishes ({config.balloonWishes.length})
                      </h3>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newBalloonWish}
                          onChange={(e) => setNewBalloonWish(e.target.value)}
                          placeholder="Add a random balloon wish..."
                          className="flex-1 rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (!newBalloonWish.trim()) return;
                            setBalloonWishes([newBalloonWish.trim(), ...config.balloonWishes]);
                            setNewBalloonWish('');
                            notify('Balloon wish added!');
                          }}
                          className="rounded-full bg-[#8B6855] px-4 py-2 text-xs font-semibold text-white"
                        >
                          Add
                        </button>
                      </div>
                      <div className="max-h-40 space-y-1.5 overflow-y-auto">
                        {config.balloonWishes.map((bw, idx) => (
                          <div key={idx} className="flex items-center justify-between gap-2 rounded-xl bg-[#FFF8EF] px-3 py-2 text-xs">
                            <span className="truncate">{bw}</span>
                            <button
                              type="button"
                              onClick={() =>
                                setBalloonWishes(config.balloonWishes.filter((_, i) => i !== idx))
                              }
                              className="text-rose-500"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Guestbook Moderation & RSVPs */}
                    <div className="rounded-2xl border border-[#D9B76E]/30 bg-white/85 p-5 space-y-3">
                      <h3 className="font-serif text-lg font-bold text-[#5C4438]">
                        Guestbook Wishes ({config.wishes.length}) & RSVPs ({rsvps.length})
                      </h3>
                      <div className="max-h-52 space-y-2 overflow-y-auto">
                        {config.wishes.map((w) => (
                          <div key={w.id} className="flex items-start justify-between gap-2 rounded-xl bg-[#FFF8EF] p-2.5 text-xs">
                            <div>
                              <span className="font-bold text-[#5C4438]">{w.name}:</span>{' '}
                              <span className="text-[#8B6855]">{w.message}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => deleteWish(w.id)}
                              className="text-rose-500 shrink-0"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Backup & Reset */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D9B76E]/35 bg-white/85 p-5">
                    <div>
                      <h4 className="font-serif text-base font-bold text-[#5C4438]">
                        Export, Restore or Reset
                      </h4>
                      <p className="text-xs text-[#8B6855]">
                        Download your customizations as JSON or restore them anytime.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleExportJson}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D9B76E]/50 bg-white px-4 py-2 text-xs font-semibold text-[#5C4438] hover:bg-[#F8DDE5]/40"
                      >
                        <Download className="h-3.5 w-3.5" /> Export JSON
                      </button>
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D9B76E]/50 bg-white px-4 py-2 text-xs font-semibold text-[#5C4438] hover:bg-[#E9E0F5]/40">
                        <Upload className="h-3.5 w-3.5" /> Import JSON
                        <input type="file" accept="application/json" onChange={handleImportJson} className="hidden" />
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          resetAll();
                          notify('Reset to default storybook!');
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                      >
                        <RotateCcw className="h-3.5 w-3.5" /> Reset Defaults
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
