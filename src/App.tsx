import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Volume1, 
  Search, 
  Heart, 
  SkipForward, 
  SkipBack, 
  Bookmark, 
  Settings, 
  Sparkles, 
  Clock, 
  BookOpen, 
  Sliders, 
  RotateCcw, 
  Compass, 
  Info, 
  HelpCircle,
  ExternalLink,
  ChevronRight,
  ListRestart,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Minimize2,
  Languages,
  ArrowDownCircle,
  CheckCircle2,
  Radio,
  Eye,
  EyeOff,
  ListPlus,
  ListOrdered,
  Plus,
  Check,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SURAHS, RECITERS, Surah, Reciter } from './data/surahs';
import { QURANIC_VERSES } from './data/verses';
import { VerseFollower, Timestamp } from './components/VerseFollower';
import { PlaylistManager, Playlist } from './components/PlaylistManager';
import { QuranReader } from './components/QuranReader';
import { PrayerTimesAndQibla } from './components/PrayerTimesAndQibla';
import { AthkarSection } from './components/AthkarSection';
import { NextPrayerWidget } from './components/NextPrayerWidget';


// Reusable Reciter Image Component with Graceful Fallback
const ReciterImage: React.FC<{
  reciter: Reciter;
  className?: string;
}> = ({ reciter, className = "w-full h-full object-cover object-center" }) => {
  const [hasError, setHasError] = useState(false);

  if (!hasError && reciter.image) {
    return (
      <img
        src={reciter.image}
        alt={reciter.arabicName}
        className={className}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
      />
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-primary-dark via-primary to-emerald-950 flex flex-col items-center justify-center p-2 text-center text-gold relative">
      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-gold/40 bg-gold/10 flex items-center justify-center mb-1 shadow-inner">
        <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
      </div>
      <span className="font-amiri font-bold text-xs sm:text-sm text-cream leading-tight truncate max-w-full px-1">
        {reciter.arabicName}
      </span>
      <span className="text-[9px] text-gold/80 font-mono tracking-widest mt-0.5">
        {reciter.avatar}
      </span>
    </div>
  );
};

export default function App() {
  // Audio State
  const [activeSurah, setActiveSurah] = useState<Surah | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [selectedReciter, setSelectedReciter] = useState<Reciter | null>(null);
  const [playingReciter, setPlayingReciter] = useState<Reciter | null>(null);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.85);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [autoPlayNext, setAutoPlayNext] = useState<boolean>(true);
  
  // Real-time Sync Timestamps
  const [verseTimestamps, setVerseTimestamps] = useState<Timestamp[]>([]);

  // Filter & Search State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'all' | 'Meccan' | 'Medinan' | 'favorites' | 'playlists'>('all');
  const [sortBy, setSortBy] = useState<'id-asc' | 'id-desc' | 'name-asc' | 'verses-desc'>('id-asc');

  // Playlists State
  const [playlists, setPlaylists] = useState<Playlist[]>(() => {
    try {
      const saved = localStorage.getItem('quran_platform_playlists');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error("Failed to load playlists", e);
    }
    return [
      {
        id: 'pl-kahf-friday',
        name: 'ورد الجمعة المباركة',
        description: 'سورة الكهف والجمعة والملك للإكثار منها وقراءتها يوم الجمعة',
        createdAt: Date.now(),
        surahIds: [18, 62, 67]
      },
      {
        id: 'pl-ruqyah',
        name: 'سور الرقية الشرعية والتحصين',
        description: 'الفاتحة، البقرة، والمعوذتان والإخلاص',
        createdAt: Date.now() - 1000,
        surahIds: [1, 2, 112, 113, 114]
      },
      {
        id: 'pl-night',
        name: 'سور القيام والتهجد',
        description: 'سورة يس، الواقعة، وتبارك للتدبر والقيام',
        createdAt: Date.now() - 2000,
        surahIds: [36, 56, 67]
      }
    ];
  });

  const [activePlaylist, setActivePlaylist] = useState<{
    playlistId: string;
    playlistName: string;
    surahIds: number[];
    currentIndex: number;
  } | null>(null);

  const [addToPlaylistModalSurah, setAddToPlaylistModalSurah] = useState<Surah | null>(null);

  // Reciter Search & Category Filter State
  const [reciterSearchQuery, setReciterSearchQuery] = useState<string>('');
  const [reciterCategoryTab, setReciterCategoryTab] = useState<'all' | 'makkah' | 'madinah' | 'masters'>('all');
  
  // UI Features
  const [mainSection, setMainSection] = useState<'reciters' | 'reader' | 'prayers' | 'athkar'>('reciters');
  const [verseIndex, setVerseIndex] = useState<number>(() => Math.floor(Math.random() * QURANIC_VERSES.length));
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showReciterInfo, setShowReciterInfo] = useState<boolean>(false);
  const [isExpandedPlayer, setIsExpandedPlayer] = useState<boolean>(false);
  const [showFollower, setShowFollower] = useState<boolean>(true);

  // Audio Reference
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);

  // Fetch baseline timing metadata for word-by-word segment highlighting
  useEffect(() => {
    if (!activeSurah) {
      setVerseTimestamps([]);
      return;
    }

    let isCancelled = false;
    async function fetchTimestamps() {
      try {
        const reciterIdToFetch = playingReciter?.quranComId || 7;
        const res = await fetch(`https://api.quran.com/api/v4/chapter_recitations/${reciterIdToFetch}/${activeSurah.id}?segments=true`);
        const data = await res.json();
        if (!isCancelled && data.audio_file?.timestamps) {
          setVerseTimestamps(data.audio_file.timestamps);
        } else if (!isCancelled && reciterIdToFetch !== 7) {
          // Fallback to recitation 7 segments for word breakdown
          const fallbackRes = await fetch(`https://api.quran.com/api/v4/chapter_recitations/7/${activeSurah.id}?segments=true`);
          const fallbackData = await fallbackRes.json();
          if (!isCancelled && fallbackData.audio_file?.timestamps) {
            setVerseTimestamps(fallbackData.audio_file.timestamps);
          }
        }
      } catch (err) {
        console.error("Failed to fetch synced timestamps", err);
      }
    }
    fetchTimestamps();
    return () => {
      isCancelled = true;
    };
  }, [activeSurah?.id, playingReciter?.id, playingReciter?.quranComId]);

  // Helper to change verse of reflection randomly
  const changeVerseRandomly = useCallback(() => {
    setVerseIndex((prev) => {
      if (QURANIC_VERSES.length <= 1) return 0;
      let next = Math.floor(Math.random() * QURANIC_VERSES.length);
      if (next === prev) {
        next = (prev + 1) % QURANIC_VERSES.length;
      }
      return next;
    });
  }, []);

  // Load Favorites from LocalStorage on mount & randomize verse on page load
  useEffect(() => {
    try {
      const savedFavorites = localStorage.getItem('quran_platform_favorites');
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites));
      }
    } catch (e) {
      console.error("Failed to load favorites", e instanceof Error ? e.message : e);
    }
    // Change verse on page refresh/mount
    changeVerseRandomly();
  }, [changeVerseRandomly]);

  // Rotate/change verse on navigation or state shifts in the application
  useEffect(() => {
    changeVerseRandomly();
  }, [mainSection, selectedReciter, reciterCategoryTab, activePlaylist, activeSurah, isPlaying, changeVerseRandomly]);

  // Scroll to top automatically when selectedReciter changes (entering/exiting reciter view)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedReciter]);

  // Save playlists to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('quran_platform_playlists', JSON.stringify(playlists));
    } catch (e) {
      console.error("Failed to save playlists", e);
    }
  }, [playlists]);

  // Playlist CRUD Operations
  const handleCreatePlaylist = (name: string, description?: string) => {
    const newPlaylist: Playlist = {
      id: 'pl-' + Date.now(),
      name,
      description,
      createdAt: Date.now(),
      surahIds: []
    };
    setPlaylists(prev => [newPlaylist, ...prev]);
  };

  const handleUpdatePlaylist = (updatedPlaylist: Playlist) => {
    setPlaylists(prev => prev.map(p => p.id === updatedPlaylist.id ? updatedPlaylist : p));
    if (activePlaylist?.playlistId === updatedPlaylist.id) {
      setActivePlaylist(prev => prev ? { ...prev, surahIds: updatedPlaylist.surahIds } : null);
    }
  };

  const handleDeletePlaylist = (playlistId: string) => {
    setPlaylists(prev => prev.filter(p => p.id !== playlistId));
    if (activePlaylist?.playlistId === playlistId) {
      setActivePlaylist(null);
    }
  };

  const handlePlayPlaylist = (playlist: Playlist, startIndex = 0) => {
    if (playlist.surahIds.length === 0) return;
    const targetSurahId = playlist.surahIds[startIndex] || playlist.surahIds[0];
    const targetSurah = SURAHS.find(s => s.id === targetSurahId);
    if (!targetSurah) return;

    setActivePlaylist({
      playlistId: playlist.id,
      playlistName: playlist.name,
      surahIds: playlist.surahIds,
      currentIndex: startIndex
    });

    handleSelectSurah(targetSurah, true);
  };

  const toggleSurahInPlaylist = (playlistId: string, surahId: number) => {
    setPlaylists(prev => prev.map(p => {
      if (p.id !== playlistId) return p;
      const exists = p.surahIds.includes(surahId);
      const newSurahIds = exists
        ? p.surahIds.filter(id => id !== surahId)
        : [...p.surahIds, surahId];
      return { ...p, surahIds: newSurahIds };
    }));
  };

  // Update favorites in localStorage
  const toggleFavorite = (id: number) => {
    const updated = favorites.includes(id)
      ? favorites.filter(favId => favId !== id)
      : [...favorites, id];
    setFavorites(updated);
    try {
      localStorage.setItem('quran_platform_favorites', JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to save favorites", e instanceof Error ? e.message : e);
    }
  };

  // Compute Audio URL directly from reciter baseUrl and surah ID
  const getAudioUrl = (baseUrl: string, id: number) => {
    const paddedId = String(id).padStart(3, '0');
    return `${baseUrl}${paddedId}.mp3`;
  };

  // Keyboard controls listener (Space = Play/Pause, arrows for skip)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT') return;

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlayPause();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        skipTime(10);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        skipTime(-10);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPlaying, activeSurah]);

  // Sync play/pause audio state
  useEffect(() => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(err => {
          console.log("Playback interrupted or autoplay pending user action:", err);
          setIsPlaying(false);
        });
      }
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, activeSurah, playingReciter]);

  // Adjust audio playback speed
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed, activeSurah]);

  // Audio player events
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration || 0);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);

    // If active playlist is playing, auto-advance in playlist!
    if (activePlaylist && activePlaylist.currentIndex < activePlaylist.surahIds.length - 1) {
      const nextIdx = activePlaylist.currentIndex + 1;
      const nextSurahId = activePlaylist.surahIds[nextIdx];
      const nextSurah = SURAHS.find(s => s.id === nextSurahId);
      if (nextSurah) {
        setActivePlaylist({ ...activePlaylist, currentIndex: nextIdx });
        handleSelectSurah(nextSurah, true);
        return;
      }
    }

    if (autoPlayNext && activeSurah) {
      playNextSurah();
    }
  };

  const togglePlayPause = () => {
    if (!activeSurah) {
      handleSelectSurah(SURAHS[0]);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleSelectSurah = (surah: Surah, autoPlay: boolean = true) => {
    setAudioError(null);
    const reciterToUse = selectedReciter || playingReciter || RECITERS[0];

    if (activeSurah?.id === surah.id && playingReciter?.id === reciterToUse.id) {
      if (isPlaying) {
        setIsPlaying(false);
        if (audioRef.current) {
          audioRef.current.pause();
        }
      } else {
        setIsPlaying(true);
        if (audioRef.current) {
          audioRef.current.play().catch(() => {});
        }
      }
    } else {
      setActiveSurah(surah);
      setPlayingReciter(reciterToUse);
      if (!selectedReciter) {
        setSelectedReciter(reciterToUse);
      }
      setCurrentTime(0);
      setDuration(0);
      setShowFollower(true);

      if (autoPlay) {
        setIsPlaying(true);
        const url = getAudioUrl(reciterToUse.baseUrl, surah.id);
        if (audioRef.current) {
          audioRef.current.src = url;
          audioRef.current.currentTime = 0;
          audioRef.current.play().catch(err => {
            console.log("Instant play surah:", err);
          });
        }
      }

      setTimeout(() => {
        const wordsView = document.getElementById('active-surah-words-view');
        if (wordsView) {
          wordsView.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 50);
    }
  };

  const cyclePlaybackSpeed = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const speeds = [0.75, 1, 1.25, 1.5, 2];
    const currentIndex = speeds.indexOf(playbackSpeed);
    const nextSpeed = speeds[(currentIndex !== -1 ? currentIndex + 1 : 1) % speeds.length];
    setPlaybackSpeed(nextSpeed);
  };

  const playNextSurah = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    if (activePlaylist && activePlaylist.currentIndex < activePlaylist.surahIds.length - 1) {
      const nextIdx = activePlaylist.currentIndex + 1;
      const nextSurahId = activePlaylist.surahIds[nextIdx];
      const nextSurah = SURAHS.find(s => s.id === nextSurahId);
      if (nextSurah) {
        setActivePlaylist({ ...activePlaylist, currentIndex: nextIdx });
        handleSelectSurah(nextSurah, true);
        return;
      }
    }

    if (!activeSurah) return;
    const currentIndex = SURAHS.findIndex(s => s.id === activeSurah.id);
    const nextSurah = currentIndex < SURAHS.length - 1 ? SURAHS[currentIndex + 1] : SURAHS[0];
    
    setAudioError(null);
    setActiveSurah(nextSurah);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(true);
  };

  const playPreviousSurah = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    if (activePlaylist && activePlaylist.currentIndex > 0) {
      const prevIdx = activePlaylist.currentIndex - 1;
      const prevSurahId = activePlaylist.surahIds[prevIdx];
      const prevSurah = SURAHS.find(s => s.id === prevSurahId);
      if (prevSurah) {
        setActivePlaylist({ ...activePlaylist, currentIndex: prevIdx });
        handleSelectSurah(prevSurah, true);
        return;
      }
    }

    if (!activeSurah) return;
    const currentIndex = SURAHS.findIndex(s => s.id === activeSurah.id);
    const prevSurah = currentIndex > 0 ? SURAHS[currentIndex - 1] : SURAHS[SURAHS.length - 1];
    
    setAudioError(null);
    setActiveSurah(prevSurah);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(true);
  };

  const skipTime = (seconds: number) => {
    if (audioRef.current) {
      let nextTime = audioRef.current.currentTime + seconds;
      if (nextTime < 0) nextTime = 0;
      if (duration > 0 && nextTime > duration) nextTime = duration;
      audioRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleSeekToSeconds = (seconds: number) => {
    if (audioRef.current) {
      const validSec = Math.max(0, Math.min(seconds, duration || 99999));
      audioRef.current.currentTime = validSec;
      setCurrentTime(validSec);
      if (!isPlaying) {
        setIsPlaying(true);
      }
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
    }
    setIsMuted(val === 0);
  };

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    if (audioRef.current) {
      audioRef.current.muted = nextMute;
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '00:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  // Filter & Sort core engine
  const filteredSurahs = useMemo(() => {
    return SURAHS.filter(surah => {
      if (activeTab === 'Meccan' && surah.type !== 'Meccan') return false;
      if (activeTab === 'Medinan' && surah.type !== 'Medinan') return false;
      if (activeTab === 'favorites' && !favorites.includes(surah.id)) return false;

      const search = searchQuery.toLowerCase().trim();
      if (!search) return true;

      const idMatch = surah.id.toString() === search;
      const englishNameMatch = surah.englishName.toLowerCase().includes(search);
      const meaningMatch = surah.englishMeaning.toLowerCase().includes(search);
      const arabicNameMatch = surah.name.includes(search);

      return idMatch || englishNameMatch || meaningMatch || arabicNameMatch;
    }).sort((a, b) => {
      if (sortBy === 'id-asc') return a.id - b.id;
      if (sortBy === 'id-desc') return b.id - a.id;
      if (sortBy === 'name-asc') return a.englishName.localeCompare(b.englishName);
      if (sortBy === 'verses-desc') return b.verses - a.verses;
      return 0;
    });
  }, [searchQuery, activeTab, sortBy, favorites]);

  // Filter Reciters Engine
  const filteredReciters = useMemo(() => {
    return RECITERS.filter(reciter => {
      if (reciterCategoryTab === 'makkah' && reciter.category !== 'makkah') return false;
      if (reciterCategoryTab === 'madinah' && reciter.category !== 'madinah') return false;
      if (reciterCategoryTab === 'masters' && reciter.category !== 'masters') return false;

      const query = reciterSearchQuery.toLowerCase().trim();
      if (!query) return true;

      const arabicMatch = reciter.arabicName.toLowerCase().includes(query);
      const englishMatch = reciter.name.toLowerCase().includes(query);
      const locationMatch = reciter.location.toLowerCase().includes(query);
      const descMatch = reciter.description.toLowerCase().includes(query);

      return arabicMatch || englishMatch || locationMatch || descMatch;
    });
  }, [reciterSearchQuery, reciterCategoryTab]);

  const reciterCounts = useMemo(() => {
    return {
      all: RECITERS.length,
      makkah: RECITERS.filter(r => r.category === 'makkah').length,
      madinah: RECITERS.filter(r => r.category === 'madinah').length,
      masters: RECITERS.filter(r => r.category === 'masters').length,
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#fdfbf7] flex flex-col relative pb-48 md:pb-56">
      
      {/* Hidden Audio Tag - Prioritizes synced audio stream when available or authentic base URL */}
      <audio
        ref={audioRef}
        preload="auto"
        crossOrigin="anonymous"
        src={activeSurah && playingReciter ? getAudioUrl(playingReciter.baseUrl, activeSurah.id) : undefined}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setAudioError("تعذر تشغيل الصوت لهذا القارئ حالياً. يرجى اختيار قارئ آخر أو المحاولة مرة أخرى.");
          setIsPlaying(false);
        }}
        onCanPlay={() => setAudioError(null)}
      />

      {/* TOP NAVIGATION BAR FOR MAIN APP SECTIONS */}
      <nav className="bg-gradient-to-r from-primary-dark via-primary to-primary-dark border-b border-gold/30 text-cream sticky top-0 z-40 shadow-lg py-2.5 sm:py-3 px-2 sm:px-6" dir="rtl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5">
          
          {/* Top Row on Mobile: Logo & Active Audio Button */}
          <div className="w-full flex items-center justify-between md:w-auto">
            <div 
              className="flex items-center gap-2 cursor-pointer group" 
              onClick={() => { 
                setMainSection('reciters'); 
                setSelectedReciter(null); 
              }}
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gold/20 border border-gold/40 flex items-center justify-center text-gold shadow-md group-hover:scale-105 transition-transform shrink-0">
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <span className="font-amiri font-bold text-sm sm:text-lg text-cream block leading-tight">القرآن الكريم</span>
                <span className="text-[9px] text-gold/80 block">الاستماع والتأمل</span>
              </div>
            </div>

            {/* Active Audio Quick Jump Button on Mobile (if playing) */}
            {isPlaying && activeSurah && playingReciter && (
              <button
                onClick={() => {
                  setMainSection('reciters');
                  setSelectedReciter(playingReciter);
                  setIsExpandedPlayer(true);
                }}
                className="md:hidden flex items-center gap-1 text-[11px] bg-gold/20 hover:bg-gold/30 text-gold px-2.5 py-1 rounded-full border border-gold/40 transition-all cursor-pointer animate-pulse shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5 text-gold shrink-0" />
                <span className="font-amiri font-bold truncate max-w-[100px]">سورة {activeSurah.name}</span>
              </button>
            )}
          </div>

          {/* Section Navigation Tabs */}
          <div className="w-full md:w-auto flex items-center justify-start sm:justify-center gap-1 bg-black/30 p-1 rounded-xl sm:rounded-2xl border border-gold/25 text-xs font-bold shadow-inner overflow-x-auto no-scrollbar">
            <button
              onClick={() => setMainSection('reciters')}
              className={`px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                mainSection === 'reciters'
                  ? 'bg-gold text-primary-dark shadow-md scale-[1.02]'
                  : 'text-cream/80 hover:text-cream hover:bg-white/10'
              }`}
              id="nav-btn-reciters"
            >
              <Volume2 className="w-3.5 h-3.5 text-current shrink-0" />
              <span>تلاوات القراء</span>
            </button>

            <button
              onClick={() => setMainSection('reader')}
              className={`px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                mainSection === 'reader'
                  ? 'bg-gold text-primary-dark shadow-md scale-[1.02]'
                  : 'text-cream/80 hover:text-cream hover:bg-white/10'
              }`}
              id="nav-btn-reader"
            >
              <BookOpen className="w-3.5 h-3.5 text-current shrink-0" />
              <span>المصحف الشريف</span>
            </button>

            <button
              onClick={() => setMainSection('prayers')}
              className={`px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                mainSection === 'prayers'
                  ? 'bg-gold text-primary-dark shadow-md scale-[1.02]'
                  : 'text-cream/80 hover:text-cream hover:bg-white/10'
              }`}
              id="nav-btn-prayers"
            >
              <Clock className="w-3.5 h-3.5 text-current shrink-0" />
              <span className="flex items-center gap-1">
                <span>مواقيت الصلاة</span>
              </span>
            </button>

            <button
              onClick={() => setMainSection('athkar')}
              className={`px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                mainSection === 'athkar'
                  ? 'bg-gold text-primary-dark shadow-md scale-[1.02]'
                  : 'text-cream/80 hover:text-cream hover:bg-white/10'
              }`}
              id="nav-btn-athkar"
            >
              <Sparkles className="w-3.5 h-3.5 text-current shrink-0" />
              <span>الأذكار</span>
            </button>
          </div>

          {/* Desktop Active Audio Quick Jump Button */}
          <div className="hidden md:flex items-center">
            {isPlaying && activeSurah && playingReciter ? (
              <button
                onClick={() => {
                  setMainSection('reciters');
                  setSelectedReciter(playingReciter);
                  setIsExpandedPlayer(true);
                }}
                className="flex items-center gap-1.5 text-xs bg-gold/20 hover:bg-gold/30 text-gold px-3.5 py-2 rounded-full border border-gold/40 transition-all cursor-pointer animate-pulse shrink-0"
                title="انقر لفتح مشغل الصوت الحالي"
              >
                <Volume2 className="w-4 h-4 text-gold shrink-0" />
                <span className="font-amiri font-bold truncate max-w-[140px]">سورة {activeSurah.name}</span>
              </button>
            ) : null}
          </div>

        </div>
      </nav>

      {/* RENDER MAIN SECTION VIEW */}
      {mainSection === 'prayers' ? (
        <PrayerTimesAndQibla
          onGoHome={() => {
            setMainSection('reciters');
            setSelectedReciter(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : mainSection === 'athkar' ? (
        <AthkarSection
          onGoHome={() => {
            setMainSection('reciters');
            setSelectedReciter(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : mainSection === 'reader' ? (
        /* QURAN READING SECTION (المصحف الشريف للقراءة) */
        <QuranReader
          initialSurahId={activeSurah?.id || 1}
          onGoHome={() => {
            setMainSection('reciters');
            setSelectedReciter(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onPlaySurah={(surah) => {
            const targetReciter = playingReciter || selectedReciter || RECITERS[0];
            setPlayingReciter(targetReciter);
            setSelectedReciter(targetReciter);
            setActiveSurah(surah);
            setIsPlaying(true);
            setMainSection('reciters');
          }}
          currentPlayingSurahId={activeSurah?.id || null}
          isPlaying={isPlaying}
        />
      ) : !selectedReciter ? (
        /* VIEW 1: Reciter Selection Screen (If no reciter is currently chosen) */
        <div className="min-h-screen bg-[#fdfbf7] flex flex-col justify-between relative" dir="rtl">
          <header className="bg-gradient-to-r from-primary-dark via-primary to-primary-dark text-cream py-10 md:py-14 px-4 text-center relative overflow-hidden shadow-lg">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/10 via-transparent to-transparent pointer-events-none"></div>
            <div className="max-w-4xl mx-auto relative z-10">
              <div className="inline-flex items-center justify-center p-3.5 bg-gold/15 rounded-2xl text-gold border border-gold/30 mb-4 shadow-inner">
                <BookOpen className="w-8 h-8 md:w-9 md:h-9" />
              </div>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold font-amiri tracking-tight mb-3 text-cream leading-tight">
                اختر القارئ المفضل لديك <span className="text-gold font-normal block sm:inline">| أئمة الحرمين وكبار القراء</span>
              </h1>
              <p className="text-cream/80 text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
                تصفح نخبة من قراء المسجد الحرام والمسجد النبوي وكبار قراء العالم الإسلامي، واستمع إلى التلاوات العطرة مع متابعة الكلمات مباشرة.
              </p>
            </div>
          </header>

          {/* Reciters Main Content with Search, Filters and 3-per-row grid */}
          <main className="max-w-7xl mx-auto px-3 sm:px-6 py-8 md:py-10 flex-1 w-full pb-32">
            
            {/* Next Prayer Countdown Widget */}
            <NextPrayerWidget 
              onOpenPrayerSection={() => {
                setMainSection('prayers');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenAthkarSection={() => {
                setMainSection('athkar');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenReaderSection={() => {
                setMainSection('reader');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />


            {/* Spiritual Verse of the Day Banner for Reflection */}
            <div className="bg-white border border-gold/25 p-5 md:p-7 rounded-3xl relative shadow-sm overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
              <div className="absolute right-0 bottom-0 text-cream-dark opacity-15 pointer-events-none translate-x-6 translate-y-6">
                <Compass className="w-40 h-40 stroke-[0.4]" />
              </div>

              <div className="relative z-10 flex-1 text-right w-full">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-gold bg-gold-soft border border-gold/30 px-3.5 py-1 rounded-full flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-gold" /> آية اليوم للتأمل والتدبر
                  </span>
                  <button 
                    onClick={changeVerseRandomly}
                    className="text-xs text-slate-400 hover:text-gold flex items-center gap-1 transition-colors cursor-pointer"
                    title="آية أخرى"
                    id="next-verse-btn-v1"
                  >
                    <ListRestart className="w-3.5 h-3.5" /> تبديل الآية
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={verseIndex}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="font-amiri text-2xl md:text-3xl font-bold text-primary leading-loose tracking-wide mb-2">
                      {(QURANIC_VERSES[verseIndex] || QURANIC_VERSES[0]).arabic}
                    </p>
                    <p className="text-slate-500 text-xs italic">
                      "{(QURANIC_VERSES[verseIndex] || QURANIC_VERSES[0]).english}" • <span className="font-bold text-gold">{(QURANIC_VERSES[verseIndex] || QURANIC_VERSES[0]).reference}</span>
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Top Search & Filter Bar for Reciters */}
            <div className="bg-white p-4 sm:p-6 rounded-3xl border border-gold/25 shadow-md mb-8 space-y-4" id="reciters-search-filter-panel">
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                
                {/* Search Bar Input */}
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400">
                    <Search className="w-5 h-5 text-gold" />
                  </div>
                  <input
                    type="text"
                    value={reciterSearchQuery}
                    onChange={(e) => {
                      setReciterSearchQuery(e.target.value);
                    }}
                    placeholder="ابحث عن القارئ (مثل: ياسر الدوسري، المعيقلي، السديس، عبد الباسط، المنشاوي، العفاسي)..."
                    className="w-full pl-10 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-inner"
                    id="reciter-search-input"
                  />
                  {reciterSearchQuery && (
                    <button
                      onClick={() => setReciterSearchQuery('')}
                      className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                      title="مسح البحث"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Reciters Count Badge */}
                <div className="flex items-center justify-between md:justify-end gap-2 text-xs font-semibold text-slate-600 shrink-0 px-2">
                  <span>العدد المتاح:</span>
                  <span className="px-3 py-1 bg-gold/15 text-amber-900 border border-gold/30 rounded-full font-bold">
                    {filteredReciters.length} قارئ
                  </span>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar pt-1 text-xs border-t border-slate-100">
                <span className="text-slate-400 font-bold ml-1 flex items-center gap-1 shrink-0">
                  <Sliders className="w-3.5 h-3.5 text-gold" />
                  <span>تصنيف القراء:</span>
                </span>
                
                <button
                  onClick={() => setReciterCategoryTab('all')}
                  className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                    reciterCategoryTab === 'all'
                      ? 'bg-primary text-cream shadow-sm scale-[1.02]'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                  id="reciter-tab-all"
                >
                  <span>جميع القراء</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${reciterCategoryTab === 'all' ? 'bg-white/20 text-cream' : 'bg-slate-200 text-slate-700'}`}>
                    {reciterCounts.all}
                  </span>
                </button>

                <button
                  onClick={() => setReciterCategoryTab('makkah')}
                  className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                    reciterCategoryTab === 'makkah'
                      ? 'bg-primary text-cream shadow-sm scale-[1.02]'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                  id="reciter-tab-makkah"
                >
                  <span>أئمة المسجد الحرام</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${reciterCategoryTab === 'makkah' ? 'bg-white/20 text-cream' : 'bg-slate-200 text-slate-700'}`}>
                    {reciterCounts.makkah}
                  </span>
                </button>

                <button
                  onClick={() => setReciterCategoryTab('madinah')}
                  className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                    reciterCategoryTab === 'madinah'
                      ? 'bg-primary text-cream shadow-sm scale-[1.02]'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                  id="reciter-tab-madinah"
                >
                  <span>أئمة المسجد النبوي</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${reciterCategoryTab === 'madinah' ? 'bg-white/20 text-cream' : 'bg-slate-200 text-slate-700'}`}>
                    {reciterCounts.madinah}
                  </span>
                </button>

                <button
                  onClick={() => setReciterCategoryTab('masters')}
                  className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                    reciterCategoryTab === 'masters'
                      ? 'bg-primary text-cream shadow-sm scale-[1.02]'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                  id="reciter-tab-masters"
                >
                  <span>كبار قراء العالم الإسلامي ومصر</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${reciterCategoryTab === 'masters' ? 'bg-white/20 text-cream' : 'bg-slate-200 text-slate-700'}`}>
                    {reciterCounts.masters}
                  </span>
                </button>
              </div>
            </div>

            {/* Reciters Grid - STRICTLY 3 RECITERS PER ROW ACROSS SCREEN WIDTH */}
            {filteredReciters.length > 0 ? (
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4 md:gap-6">
                {filteredReciters.map((reciter) => {
                  const isCurrentlyPlayingThisReciter = playingReciter?.id === reciter.id && isPlaying;

                  return (
                    <motion.div
                      key={reciter.id}
                      whileHover={{ y: -6, scale: 1.015 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setSelectedReciter(reciter);
                      }}
                      className={`bg-white rounded-2xl sm:rounded-3xl border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col group ${
                        isCurrentlyPlayingThisReciter 
                          ? 'border-gold ring-2 ring-gold/40 shadow-md' 
                          : 'border-gold/25 hover:border-gold/50'
                      }`}
                      id={`reciter-card-${reciter.id}`}
                    >
                      {/* 1. Reciter Picture Container */}
                      <div className="relative h-28 sm:h-44 md:h-52 overflow-hidden bg-primary-dark/10 shrink-0">
                        <ReciterImage
                          reciter={reciter}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20"></div>
                        
                        {/* Location Badge Floating Top Right */}
                        <div className="absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 bg-primary-dark/85 backdrop-blur-md text-amber-300 text-[8px] sm:text-[11px] md:text-xs px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border border-gold/30 font-bold shadow-xs max-w-[90%] truncate flex items-center gap-1">
                          <Compass className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-gold shrink-0" />
                          <span className="truncate">{reciter.location}</span>
                        </div>

                        {/* Currently Playing Badge Floating Top Left */}
                        {isCurrentlyPlayingThisReciter && (
                          <div className="absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 bg-amber-500 text-slate-950 text-[8px] sm:text-[10px] md:text-xs px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-full font-black shadow-md flex items-center gap-1 animate-pulse">
                            <Volume2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current" />
                            <span className="hidden sm:inline">جاري الاستماع</span>
                          </div>
                        )}
                      </div>

                      {/* 2. Reciter Information BELOW Picture (تحت الصورة) */}
                      <div className="p-2.5 sm:p-4 md:p-5 flex-1 flex flex-col justify-between gap-2 sm:gap-3 bg-gradient-to-b from-white to-amber-50/20">
                        <div className="space-y-1 sm:space-y-1.5">
                          {/* Sheikh Arabic Name */}
                          <h3 className="text-xs sm:text-base md:text-lg font-bold font-amiri text-slate-900 group-hover:text-amber-900 transition-colors leading-snug line-clamp-1">
                            {reciter.arabicName}
                          </h3>
                          
                          {/* Sheikh English Subtitle */}
                          <p className="text-[9px] sm:text-xs text-slate-400 font-sans truncate hidden sm:block">
                            {reciter.name}
                          </p>

                          {/* Sheikh Full Description - ALWAYS VISIBLE UNDER PICTURE */}
                          <p className="text-[10px] sm:text-xs text-slate-600 leading-relaxed line-clamp-2 sm:line-clamp-3 font-sans pt-1 border-t border-slate-100">
                            {reciter.description}
                          </p>
                        </div>

                        {/* Listen Button */}
                        <button
                          className="w-full py-1.5 sm:py-2.5 px-2 bg-gradient-to-r from-primary to-primary-dark text-cream font-bold rounded-xl text-[10px] sm:text-xs md:text-sm flex items-center justify-center gap-1 sm:gap-1.5 group-hover:from-amber-600 group-hover:to-gold group-hover:text-slate-950 transition-all shadow-xs cursor-pointer mt-1"
                        >
                          <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current shrink-0" />
                          <span className="truncate">استمع للتلاوات</span>
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              /* Empty Search Results State */
              <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-12 text-center my-8 shadow-sm">
                <div className="w-16 h-16 bg-gold/10 text-gold rounded-full flex items-center justify-center mx-auto mb-4 border border-gold/30">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold font-amiri text-slate-800 mb-2">لم يتم العثور على أي قارئ يطابق بحثك</h3>
                <p className="text-slate-500 text-xs sm:text-sm max-w-md mx-auto mb-6">
                  يرجى التأكد من كتابة الاسم بصورة صحيحة أو تجربة اختيار تصنيف آخر من قائمة القراء أعلاه.
                </p>
                <button
                  onClick={() => {
                    setReciterSearchQuery('');
                    setReciterCategoryTab('all');
                  }}
                  className="px-6 py-2.5 bg-primary hover:bg-gold hover:text-primary text-cream font-bold text-xs rounded-xl shadow transition-all flex items-center gap-2 mx-auto cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>إعادة ضبط البحث والفلتر</span>
                </button>
              </div>
            )}
          </main>

          <footer className="bg-white border-t border-gold/10 py-6 text-center text-xs text-slate-500 relative z-10">
            <p>© {new Date().getFullYear()} المنصة القرآنية - تلاوات خاشعة وتتبع حي للآيات</p>
          </footer>
        </div>
      ) : (
        
        /* VIEW 2: Quran Listening Platform with Full-Width Verse Follower */
        <>
          {/* Top Spiritual Header */}
          <header className="bg-gradient-to-r from-primary-dark via-primary to-primary-dark text-cream relative overflow-hidden shadow-md">
            <div className="absolute right-0 top-0 w-80 h-80 rounded-full border border-gold/10 -mr-20 -mt-20 pointer-events-none"></div>
            <div className="absolute left-10 bottom-0 w-48 h-48 rounded-full border border-gold/5 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 py-5 relative z-10" dir="rtl">
              {/* TOP BACK ARROW BUTTON */}
              <div className="flex items-center justify-between border-b border-gold/20 pb-4 mb-5">
                <button
                  onClick={() => {
                    setSelectedReciter(null);
                    changeVerseRandomly();
                  }}
                  className="inline-flex items-center gap-2.5 bg-gold/20 hover:bg-gold text-gold hover:text-primary-dark px-4 py-2.5 rounded-2xl border border-gold/40 transition-all font-bold text-xs sm:text-sm cursor-pointer shadow-lg group"
                  title="الرجوع للوراء واختيار قارئ آخر"
                  id="top-back-btn"
                >
                  <ArrowRight className="w-5 h-5 text-gold group-hover:text-primary-dark group-hover:-translate-x-1 transition-transform" />
                  <span>سهم العودة للوراء (قائمة القراء)</span>
                </button>

                <div className="hidden sm:flex items-center gap-2 text-xs text-cream/90 bg-black/20 px-3.5 py-1.5 rounded-full border border-gold/20 backdrop-blur-xs">
                  <span>القارئ المعروض:</span>
                  <strong className="text-gold font-amiri font-bold text-sm">{selectedReciter.arabicName}</strong>
                </div>
              </div>

              <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                
                {/* Title & Platform Branding */}
                <div className="text-center md:text-right">
                  <div className="flex items-center justify-center md:justify-start gap-3 mb-1.5">
                    <span className="p-2 bg-gold/10 rounded-xl text-gold border border-gold/20">
                      <BookOpen className="w-6 h-6" id="header-logo-icon" />
                    </span>
                    <span className="text-xs uppercase tracking-widest text-gold font-semibold">Al-Qur'an Al-Karim</span>
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold font-amiri tracking-tight mb-1">
                    المنصة القرآنية <span className="text-gold font-normal">| الاستماع والتلاوة المباشرة</span>
                  </h1>
                  <p className="text-cream/80 text-xs md:text-sm max-w-xl">
                    استمع بخشوع وابحث وتدبر في آيات الذكر الحكيم، مع ميزة التتبع الحي كلمة بكلمة.
                  </p>
                  {playingReciter && playingReciter.id !== selectedReciter.id && isPlaying && (
                    <button
                      onClick={() => setSelectedReciter(playingReciter)}
                      className="mt-3 inline-flex items-center gap-2 text-xs bg-gold/20 hover:bg-gold/30 text-amber-200 px-3.5 py-1.5 rounded-full border border-gold/40 cursor-pointer transition-all animate-pulse"
                      title="انقر للانتقال إلى القارئ الذي تستمع إليه حالياً"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-gold" />
                      <span>جاري الاستماع الآن إلى: <strong>الشيخ {playingReciter.arabicName}</strong> (انقر للانتقال)</span>
                    </button>
                  )}
                </div>

                {/* Active Reciter Badge & Switch Button */}
                <div className="bg-primary-dark/60 border border-gold/30 p-2 pr-4 rounded-2xl flex items-center gap-4 w-full md:w-auto backdrop-blur-sm shadow-inner justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl border border-gold/40 overflow-hidden shrink-0 shadow-sm">
                      <ReciterImage
                        reciter={selectedReciter}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] text-gold uppercase tracking-wider font-semibold block">
                        {playingReciter?.id === selectedReciter.id ? 'القارئ الحالي' : 'تلاوات القارئ'}
                      </span>
                      <h3 className="text-white font-bold font-amiri text-base truncate">{selectedReciter.arabicName}</h3>
                      <p className="text-cream/70 text-xs truncate">{selectedReciter.name}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedReciter(null);
                      changeVerseRandomly();
                    }}
                    className="px-3.5 py-2 rounded-xl bg-gold/15 hover:bg-gold text-gold hover:text-primary transition-all text-xs font-bold flex items-center gap-2 cursor-pointer border border-gold/30 shrink-0"
                    title="تغيير القارئ واختيار شيخ آخر"
                    id="switch-reciter-btn"
                  >
                    <ArrowRight className="w-4 h-4" />
                    <span>العودة للوراء</span>
                  </button>
                </div>
              </div>
            </div>
          </header>

          {/* Main Full-Width Content Container */}
          <main className="max-w-7xl mx-auto px-4 w-full flex-1 py-8 flex flex-col gap-8">
            
            {/* Audio Error Alert if any */}
            {audioError && (
              <div className="bg-amber-50 border-2 border-amber-300 text-amber-900 p-4 rounded-2xl text-xs font-semibold flex items-center justify-between gap-3 shadow-sm">
                <div className="flex items-center gap-2">
                  <Info className="w-5 h-5 text-amber-600 shrink-0" />
                  <span>{audioError}</span>
                </div>
                <button
                  onClick={() => setAudioError(null)}
                  className="text-xs underline hover:text-amber-950 cursor-pointer"
                >
                  إغلاق
                </button>
              </div>
            )}

            {/* FULL-WIDTH LIVE VERSE FOLLOWER (مصحف التتبع المباشر) */}
            <AnimatePresence mode="wait">
              {activeSurah && showFollower && (
                <motion.div
                  key="verse-follower-open"
                  id="active-surah-words-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="w-full"
                >
                  <VerseFollower 
                    surah={activeSurah} 
                    currentTime={currentTime} 
                    duration={duration}
                    isPlaying={isPlaying}
                    reciter={playingReciter}
                    timestamps={verseTimestamps}
                    audioRef={audioRef}
                    playbackSpeed={playbackSpeed}
                    onSeek={handleSeekToSeconds}
                    onClose={() => setShowFollower(false)}
                  />
                </motion.div>
              )}

              {/* Show banner when follower is collapsed/hidden */}
              {activeSurah && !showFollower && (
                <motion.div
                  key="verse-follower-collapsed"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="w-full bg-gradient-to-r from-primary-dark via-primary to-primary-dark text-cream p-4 md:p-5 rounded-3xl border border-gold/30 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4"
                  id="collapsed-verse-follower-banner"
                >
                  <div className="flex items-center gap-3.5 w-full sm:w-auto" dir="rtl">
                    <div className="w-12 h-12 rounded-2xl bg-gold/15 border border-gold/40 flex items-center justify-center text-gold shrink-0 shadow-inner">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold font-amiri text-lg text-gold-soft">مصحف التتبع المباشر (سورة {activeSurah.name})</h3>
                        <span className="text-[10px] bg-white/10 text-amber-300 font-semibold px-2.5 py-0.5 rounded-full border border-white/10">مخفي حالياً</span>
                      </div>
                      <p className="text-xs text-cream/75 mt-0.5">
                        يمكنك إعادة إظهار المصحف الإلكتروني ومتابعة قراءة الآيات كلمة بكلمة أثناء الاستماع
                      </p>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setShowFollower(true)}
                    className="w-full sm:w-auto px-5 py-2.5 bg-gold hover:bg-gold-dark text-primary font-bold text-xs rounded-2xl flex items-center justify-center gap-2 shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0"
                    id="show-verse-follower-btn"
                  >
                    <Eye className="w-4 h-4" />
                    <span>إظهار التتبع والمصحف</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>



            {/* SELECTED RECITER BIO BANNER */}
            {selectedReciter && (
              <div className="bg-gradient-to-r from-primary-dark via-primary to-primary-dark text-cream p-5 md:p-7 rounded-3xl border border-gold/30 shadow-lg relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-48 h-48 bg-gold/10 rounded-full blur-2xl pointer-events-none"></div>
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-5 md:gap-7" dir="rtl">
                  
                  {/* Reciter Avatar/Image */}
                  <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-2xl border-2 border-gold/50 overflow-hidden shrink-0 shadow-xl relative">
                    <ReciterImage reciter={selectedReciter} className="w-full h-full object-cover" />
                  </div>

                  {/* Reciter Details */}
                  <div className="text-center md:text-right flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                      <span className="bg-gold/20 text-gold text-xs font-bold px-3 py-1 rounded-full border border-gold/30 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-gold" />
                        <span>{selectedReciter.location}</span>
                      </span>
                      <span className="text-cream/70 text-xs bg-white/10 px-2.5 py-1 rounded-full border border-white/10">رواية حفص عن عاصم</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold font-amiri text-gold-soft">
                      الشيخ {selectedReciter.arabicName}
                    </h2>

                    <p className="text-cream/90 text-xs sm:text-sm leading-relaxed max-w-3xl">
                      {selectedReciter.description}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Search, Filters, and Sort Bar */}
            <div className="bg-white border border-gold/15 p-5 md:p-6 rounded-3xl shadow-sm space-y-4">
              
              {/* Search Input */}
              <div className="relative">
                <span className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-400" />
                </span>
                <input
                  type="text"
                  placeholder="ابحث عن السورة بالاسم (مثال: الفاتحة، الكهف، البقرة) أو برقم السورة (مثال: 18)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  dir="rtl"
                  className="block w-full pr-11 pl-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all text-sm text-slate-800 placeholder-slate-400"
                  id="surah-search-input"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 left-0 pl-4 flex items-center text-xs text-slate-400 hover:text-primary transition-colors cursor-pointer"
                    id="clear-search-btn"
                  >
                    مسح البحث
                  </button>
                )}
              </div>

              {/* Filter Tabs and Sort Controls */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-2 border-t border-slate-100" dir="rtl">
                
                {/* Tabs */}
                <div className="flex bg-slate-100/80 border border-slate-200 p-1 rounded-2xl w-full sm:w-auto overflow-x-auto gap-1">
                  <button
                    onClick={() => setActiveTab('all')}
                    className={`flex-1 sm:flex-none text-xs font-bold py-2 px-5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                      activeTab === 'all'
                        ? 'bg-primary text-cream shadow-sm'
                        : 'text-slate-600 hover:text-primary'
                    }`}
                    id="tab-all"
                  >
                    جميع السور (114)
                  </button>
                  <button
                    onClick={() => setActiveTab('Meccan')}
                    className={`flex-1 sm:flex-none text-xs font-bold py-2 px-5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                      activeTab === 'Meccan'
                        ? 'bg-primary text-cream shadow-sm'
                        : 'text-slate-600 hover:text-primary'
                    }`}
                    id="tab-meccan"
                  >
                    مكية
                  </button>
                  <button
                    onClick={() => setActiveTab('Medinan')}
                    className={`flex-1 sm:flex-none text-xs font-bold py-2 px-5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                      activeTab === 'Medinan'
                        ? 'bg-primary text-cream shadow-sm'
                        : 'text-slate-600 hover:text-primary'
                    }`}
                    id="tab-medinan"
                  >
                    مدنية
                  </button>
                  <button
                    onClick={() => setActiveTab('favorites')}
                    className={`flex-1 sm:flex-none text-xs font-bold py-2 px-5 rounded-xl transition-all whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer ${
                      activeTab === 'favorites'
                        ? 'bg-gold text-white shadow-sm'
                        : 'text-slate-600 hover:text-gold'
                    }`}
                    id="tab-favorites"
                  >
                    <Heart className={`w-3.5 h-3.5 ${activeTab === 'favorites' ? 'fill-current' : ''}`} />
                    <span>المفضلة ({favorites.length})</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('playlists')}
                    className={`flex-1 sm:flex-none text-xs font-bold py-2 px-5 rounded-xl transition-all whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer ${
                      activeTab === 'playlists'
                        ? 'bg-primary text-cream shadow-sm'
                        : 'text-slate-600 hover:text-primary'
                    }`}
                    id="tab-playlists"
                  >
                    <ListOrdered className="w-3.5 h-3.5 text-gold" />
                    <span>قوائم التشغيل ({playlists.length})</span>
                  </button>
                </div>

                {/* Sort selector */}
                <div className="flex items-center gap-2 w-full sm:w-auto justify-start sm:justify-end">
                  <span className="text-xs text-slate-500 flex items-center gap-1 shrink-0 font-medium">
                    <Sliders className="w-3.5 h-3.5 text-gold" /> الترتيب:
                  </span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-slate-50 border border-slate-200 text-xs text-slate-700 py-2 px-3 rounded-xl focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer w-full sm:w-auto font-medium"
                    id="sort-selector"
                  >
                    <option value="id-asc">ترتيب المصحف (1 إلى 114)</option>
                    <option value="id-desc">عكس ترتيب المصحف (114 إلى 1)</option>
                    <option value="name-asc">أبجدياً (A-Z)</option>
                    <option value="verses-desc">الأطول (عدد الآيات)</option>
                  </select>
                </div>

              </div>
            </div>

            {/* PLAYLIST MANAGER OR FULL SURAHS GRID */}
            {activeTab === 'playlists' ? (
              <PlaylistManager
                playlists={playlists}
                onCreatePlaylist={handleCreatePlaylist}
                onUpdatePlaylist={handleUpdatePlaylist}
                onDeletePlaylist={handleDeletePlaylist}
                onPlayPlaylist={handlePlayPlaylist}
                onSelectSurah={(surah) => handleSelectSurah(surah)}
                activePlaylistId={activePlaylist?.playlistId}
                activeSurahId={activeSurah?.id}
              />
            ) : (
              /* FULL SURAHS GRID (3 Columns across Widescreen) */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <AnimatePresence mode="popLayout">
                  {filteredSurahs.map((surah) => {
                    const isActive = activeSurah?.id === surah.id && playingReciter?.id === selectedReciter?.id;
                    const isFavorite = favorites.includes(surah.id);
                    
                    return (
                      <motion.div
                        key={surah.id}
                        layoutId={`surah-card-${surah.id}`}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        onClick={() => handleSelectSurah(surah)}
                        className={`group relative overflow-hidden bg-white border rounded-3xl p-5 transition-all duration-200 shadow-[0_4px_12px_rgba(45,90,39,0.02)] hover:shadow-lg cursor-pointer ${
                          isActive 
                            ? 'border-gold bg-gradient-to-r from-gold-soft/80 via-white to-gold-soft/80 ring-2 ring-gold/40 shadow-md' 
                            : 'border-slate-200/80 hover:border-gold/40'
                        }`}
                        id={`surah-item-${surah.id}`}
                      >
                        <div className="flex items-center justify-between gap-3" dir="rtl">
                          
                          {/* Surah Number & Name */}
                          <div className="flex items-center gap-3.5 min-w-0">
                            {/* Octagram Star with Surah Index */}
                            <div className="relative flex items-center justify-center shrink-0 w-11 h-11">
                              <svg className={`w-full h-full transition-colors ${isActive ? 'text-gold' : 'text-slate-100 group-hover:text-gold/20'}`} viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2l2.4 2.4 3.4-.6-.6 3.4 2.4 2.4-2.4 2.4.6 3.4-3.4-.6-2.4 2.4-2.4-2.4-3.4.6.6-3.4-2.4-2.4 2.4-2.4-.6-3.4 3.4.6z" />
                              </svg>
                              <span className={`absolute text-xs font-bold ${isActive ? 'text-primary-dark' : 'text-slate-600'}`}>
                                {surah.id}
                              </span>
                            </div>

                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <h3 className="font-bold text-slate-800 text-lg font-amiri group-hover:text-primary transition-colors truncate">
                                  سورة {surah.name}
                                </h3>
                                {isActive && isPlaying && (
                                  <span className="flex items-center gap-0.5 text-gold">
                                    <span className="w-1 h-3 bg-gold rounded-full animate-pulse"></span>
                                    <span className="w-1 h-2 bg-gold rounded-full animate-pulse delay-75"></span>
                                  </span>
                                )}
                              </div>
                              <p className="text-slate-400 text-xs truncate">
                                {surah.englishName} • {surah.verses} آيات
                              </p>
                            </div>
                          </div>

                          {/* Right: Badges & Controls */}
                          <div className="flex items-center gap-1.5 shrink-0">
                            {/* Type Badge */}
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              surah.type === 'Meccan' 
                                ? 'bg-amber-100 text-amber-800' 
                                : 'bg-emerald-100 text-emerald-800'
                            }`}>
                              {surah.type === 'Meccan' ? 'مكية' : 'مدنية'}
                            </span>

                            {/* Add to Playlist Button */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setAddToPlaylistModalSurah(surah);
                              }}
                              className="p-1.5 rounded-xl text-slate-400 hover:text-primary hover:bg-slate-100 transition-all cursor-pointer"
                              title="إضافة للقوائم المخصصة"
                            >
                              <ListPlus className="w-4 h-4" />
                            </button>

                            {/* Favorite Button */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleFavorite(surah.id);
                              }}
                              className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                                isFavorite 
                                  ? 'text-gold bg-gold-soft' 
                                  : 'text-slate-300 hover:text-gold hover:bg-slate-50'
                              }`}
                              title={isFavorite ? "إزالة من المفضلة" : "إضافة للمفضلة"}
                            >
                              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                            </button>

                            {/* Play/Pause Button */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectSurah(surah);
                              }}
                              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all shadow-sm border cursor-pointer ${
                                isActive && isPlaying
                                  ? 'bg-primary text-cream border-primary/20 hover:bg-primary-dark scale-105'
                                  : isActive
                                    ? 'bg-gold text-white border-gold/20 hover:bg-gold-dark'
                                    : 'bg-slate-50 text-slate-600 border-slate-200/80 hover:bg-primary hover:text-cream'
                              }`}
                              title={isActive && isPlaying ? "إيقاف مؤقت" : "تشغيل السورة"}
                            >
                              {isActive && isPlaying ? (
                                <Pause className="w-4 h-4 fill-current" />
                              ) : (
                                <Play className="w-4 h-4 fill-current ml-0.5" />
                              )}
                            </button>
                          </div>

                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}

          </main>
        </>
      )}

      {/* QUICK ADD TO PLAYLIST MODAL */}
      <AnimatePresence>
        {addToPlaylistModalSurah && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4" dir="rtl">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl border border-gold/30 shadow-2xl p-6 w-full max-w-md relative"
            >
              <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 bg-gold/15 text-gold-dark rounded-2xl border border-gold/20">
                    <ListPlus className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold font-amiri text-lg text-slate-800">إضافة سورة {addToPlaylistModalSurah.name}</h3>
                    <p className="text-xs text-slate-400">اختر قائمة التشغيل المراد إضافة السورة إليها</p>
                  </div>
                </div>
                <button
                  onClick={() => setAddToPlaylistModalSurah(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {playlists.length === 0 ? (
                <div className="text-center py-6 text-slate-500 space-y-3">
                  <p className="text-sm">لا توجد قوائم تشغيل حالياً</p>
                  <button
                    onClick={() => {
                      setAddToPlaylistModalSurah(null);
                      setActiveTab('playlists');
                    }}
                    className="inline-flex items-center gap-2 text-xs font-bold text-cream bg-primary hover:bg-primary-dark px-4 py-2 rounded-xl cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>إنشاء قائمة تشغيل جديدة</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {playlists.map((playlist) => {
                    const inPlaylist = playlist.surahIds.includes(addToPlaylistModalSurah.id);
                    return (
                      <button
                        key={playlist.id}
                        onClick={() => toggleSurahInPlaylist(playlist.id, addToPlaylistModalSurah.id)}
                        className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all text-right cursor-pointer ${
                          inPlaylist
                            ? 'bg-gold-soft border-gold text-slate-900 font-bold shadow-sm'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <div className="min-w-0">
                          <h4 className="text-sm font-amiri font-bold truncate">{playlist.name}</h4>
                          <p className="text-[11px] text-slate-400 font-normal">{playlist.surahIds.length} سور</p>
                        </div>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                          inPlaylist ? 'bg-gold text-white border-gold' : 'border-slate-300 bg-white'
                        }`}>
                          {inPlaylist && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="mt-5 border-t border-slate-100 pt-3 flex justify-end">
                <button
                  onClick={() => setAddToPlaylistModalSurah(null)}
                  className="px-5 py-2 text-xs font-bold bg-primary text-cream rounded-xl hover:bg-primary-dark transition-colors cursor-pointer"
                >
                  تم
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FLOATING BOTTOM AUDIO PLAYER */}
      <AnimatePresence>
        {activeSurah && playingReciter && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            onClick={(e) => {
              if (isExpandedPlayer) return;
              // Don't trigger if clicked on an interactive element (button, input, a, etc.)
              if ((e.target as HTMLElement).closest('button, input, a, [role="button"]')) {
                return;
              }
              if (playingReciter && !selectedReciter) {
                setSelectedReciter(playingReciter);
              }
            }}
            className={`fixed z-40 transition-all duration-300 ${
              isExpandedPlayer
                ? 'inset-0 bg-primary-dark/98 backdrop-blur-2xl flex flex-col justify-center items-center p-4 sm:p-6 text-cream overflow-y-auto'
                : `bottom-0 left-0 right-0 sm:bottom-4 sm:left-6 sm:right-6 md:left-8 md:right-8 max-w-6xl mx-auto bg-white/98 backdrop-blur-xl border-t-2 sm:border-2 rounded-none sm:rounded-3xl shadow-2xl p-2.5 sm:p-5 md:p-6 text-slate-800 ${
                    !selectedReciter ? 'cursor-pointer hover:bg-white transition-colors' : ''
                  } ${
                    isPlaying ? 'animate-glow-pulse border-gold ring-2 sm:ring-4 ring-gold/15' : 'border-gold/30 hover:border-gold/60'
                  }`
            }`}
            id="bottom-audio-player"
          >
            {isExpandedPlayer ? (
              /* EXPANDED FULLSCREEN PLAYER */
              <div className="w-full max-w-2xl flex flex-col items-center justify-between min-h-min py-4 my-auto text-center space-y-4">
                
                <div className="w-full flex items-center justify-between" dir="rtl">
                  <button
                    onClick={() => setIsExpandedPlayer(false)}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-gold/20 hover:bg-gold text-gold hover:text-primary-dark transition-all cursor-pointer text-xs font-bold border border-gold/40 shadow-sm"
                  >
                    <ArrowRight className="w-4 h-4" />
                    <span>الرجوع</span>
                  </button>
                  <span className="text-xs uppercase tracking-widest text-gold font-bold">مشغل التلاوة الكامل</span>
                  <button
                    onClick={() => setIsExpandedPlayer(false)}
                    className="p-2 text-cream/70 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                    title="تصغير المشغل"
                  >
                    <Minimize2 className="w-5 h-5" />
                  </button>
                </div>

                {/* Reciter Avatar & Surah Title */}
                <div className="my-2 sm:my-6 flex flex-col items-center">
                  <div className="relative flex items-center justify-center mb-3 sm:mb-5">
                    {/* Dynamic Equalizer Bars strictly BEHIND the photo (z-0, no rings) */}
                    {isPlaying && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                        {/* Soft Golden Ambient Glow */}
                        <div className="absolute w-44 h-44 sm:w-64 sm:h-64 rounded-3xl bg-gold/20 blur-xl animate-pulse" />

                        {/* Top Equalizer Frequency Bars radiating from behind the top border */}
                        <div className="absolute -top-6 sm:-top-9 flex items-end justify-center gap-1 sm:gap-2 h-10 sm:h-14 w-32 sm:w-48">
                          <span className="w-1.5 sm:w-2 bg-gradient-to-t from-gold/30 via-gold to-gold-light rounded-t-full bg-eq-1 shadow-sm"></span>
                          <span className="w-1.5 sm:w-2 bg-gradient-to-t from-gold/30 via-gold to-gold-light rounded-t-full bg-eq-2 shadow-sm"></span>
                          <span className="w-1.5 sm:w-2 bg-gradient-to-t from-gold/30 via-gold to-gold-light rounded-t-full bg-eq-3 shadow-sm"></span>
                          <span className="w-1.5 sm:w-2 bg-gradient-to-t from-gold/30 via-gold to-gold-light rounded-t-full bg-eq-4 shadow-sm"></span>
                          <span className="w-1.5 sm:w-2 bg-gradient-to-t from-gold/30 via-gold to-gold-light rounded-t-full bg-eq-5 shadow-sm"></span>
                          <span className="w-1.5 sm:w-2 bg-gradient-to-t from-gold/30 via-gold to-gold-light rounded-t-full bg-eq-6 shadow-sm"></span>
                          <span className="w-1.5 sm:w-2 bg-gradient-to-t from-gold/30 via-gold to-gold-light rounded-t-full bg-eq-7 shadow-sm"></span>
                        </div>

                        {/* Left Side Frequency Bars behind the card */}
                        <div className="absolute -left-5 sm:-left-7 flex flex-col items-end justify-center gap-1.5 sm:gap-2 h-20 sm:h-28 w-6 sm:w-8">
                          <span className="h-1.5 sm:h-2 bg-gradient-to-r from-gold-light to-gold rounded-l-full side-eq-1 shadow-sm"></span>
                          <span className="h-1.5 sm:h-2 bg-gradient-to-r from-gold-light to-gold rounded-l-full side-eq-2 shadow-sm"></span>
                          <span className="h-1.5 sm:h-2 bg-gradient-to-r from-gold-light to-gold rounded-l-full side-eq-3 shadow-sm"></span>
                        </div>

                        {/* Right Side Frequency Bars behind the card */}
                        <div className="absolute -right-5 sm:-right-7 flex flex-col items-start justify-center gap-1.5 sm:gap-2 h-20 sm:h-28 w-6 sm:w-8">
                          <span className="h-1.5 sm:h-2 bg-gradient-to-l from-gold-light to-gold rounded-r-full side-eq-3 shadow-sm"></span>
                          <span className="h-1.5 sm:h-2 bg-gradient-to-l from-gold-light to-gold rounded-r-full side-eq-1 shadow-sm"></span>
                          <span className="h-1.5 sm:h-2 bg-gradient-to-l from-gold-light to-gold rounded-r-full side-eq-2 shadow-sm"></span>
                        </div>
                      </div>
                    )}

                    {/* Foreground Photo (z-10) - 100% Clear & Unobstructed */}
                    <div className={`w-36 h-36 sm:w-52 sm:h-52 rounded-3xl overflow-hidden border-4 border-gold/60 shadow-2xl relative z-10 bg-primary-dark transition-all duration-300 ${
                      isPlaying ? 'border-gold ring-4 ring-gold/40' : ''
                    }`}>
                      <ReciterImage
                        reciter={playingReciter}
                        className={`w-full h-full object-cover transition-transform duration-700 ${isPlaying ? 'scale-105' : 'scale-100'}`}
                      />
                    </div>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold font-amiri text-gold mb-1">سورة {activeSurah.name}</h2>
                  <p className="text-cream/80 text-xs sm:text-sm">{activeSurah.englishName} • {activeSurah.englishMeaning}</p>
                  <p className="text-gold/90 font-amiri text-sm sm:text-base font-semibold mt-1">بصوت القارئ الشيخ {playingReciter.arabicName}</p>
                  
                  <button
                    onClick={() => {
                      setSelectedReciter(playingReciter);
                      setIsExpandedPlayer(false);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold/20 hover:bg-gold text-gold hover:text-primary-dark rounded-xl text-xs font-bold transition-all border border-gold/40 mt-3 cursor-pointer shadow-sm"
                    title="الانتقال إلى سور هذا القارئ"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>عرض سور الشيخ {playingReciter.arabicName}</span>
                  </button>
                </div>

                {/* Progress Scrubber */}
                <div className="w-full space-y-2">
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full accent-gold h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-cream/60">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center gap-4 sm:gap-6 my-2 sm:my-4">
                  <button onClick={() => skipTime(-10)} className="p-2.5 text-cream/70 hover:text-gold transition-colors cursor-pointer">
                    <span className="text-xs font-bold border border-current rounded px-1.5 py-0.5">10s-</span>
                  </button>
                  <button onClick={playPreviousSurah} className="p-2.5 text-cream/80 hover:text-gold transition-colors cursor-pointer">
                    <SkipBack className="w-7 h-7 sm:w-8 sm:h-8 fill-current" />
                  </button>
                  <button
                    onClick={togglePlayPause}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gold hover:bg-gold-dark text-primary flex items-center justify-center shadow-2xl transition-transform hover:scale-105 active:scale-95 cursor-pointer font-bold"
                  >
                    {isPlaying ? <Pause className="w-7 h-7 sm:w-8 sm:h-8 fill-current" /> : <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />}
                  </button>
                  <button onClick={playNextSurah} className="p-2.5 text-cream/80 hover:text-gold transition-colors cursor-pointer">
                    <SkipForward className="w-7 h-7 sm:w-8 sm:h-8 fill-current" />
                  </button>
                  <button onClick={() => skipTime(10)} className="p-2.5 text-cream/70 hover:text-gold transition-colors cursor-pointer">
                    <span className="text-xs font-bold border border-current rounded px-1.5 py-0.5">+10s</span>
                  </button>
                </div>

                {/* Speed & Volume */}
                <div className="w-full flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-4 gap-3">
                  <div className="flex items-center gap-2">
                    <button onClick={toggleMute} className="text-cream/80 hover:text-gold">
                      {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      className="w-24 accent-gold h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                  <div className="flex items-center gap-1 bg-white/10 rounded-full p-1 border border-white/10">
                    {[0.75, 1, 1.25, 1.5, 2].map((s) => (
                      <button
                        key={s}
                        onClick={() => setPlaybackSpeed(s)}
                        className={`text-xs font-bold px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                          playbackSpeed === s ? 'bg-gold text-primary shadow-sm' : 'text-cream/70 hover:text-white'
                        }`}
                      >
                        {s}x
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            ) : (
              /* MINI BOTTOM BAR */
              <div className="flex flex-col gap-2 sm:gap-3">
                
                {/* Progress bar scrubber across top of player */}
                <div className="flex items-center gap-2 sm:gap-3 w-full">
                  <span className="text-[10px] sm:text-xs font-bold text-slate-500 font-mono w-8 sm:w-11 text-right">{formatTime(currentTime)}</span>
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    value={currentTime}
                    onChange={handleSeek}
                    className="flex-1 accent-gold h-2 sm:h-2.5 bg-slate-200 hover:bg-slate-300 rounded-lg appearance-none cursor-pointer transition-all"
                  />
                  <span className="text-[10px] sm:text-xs font-bold text-slate-500 font-mono w-8 sm:w-11">{formatTime(duration)}</span>
                </div>

                <div className="flex items-center justify-between gap-1.5 sm:gap-6">
                  
                  {/* Left: Active Surah & Reciter info */}
                  <div 
                    onClick={(e) => {
                      e.stopPropagation();
                      if (playingReciter) {
                        setSelectedReciter(playingReciter);
                      }
                    }}
                    className="flex items-center gap-2 sm:gap-3.5 min-w-0 flex-1 md:w-1/3 cursor-pointer group p-1 -m-1 rounded-2xl hover:bg-gold/10 transition-all"
                    title={!selectedReciter ? `الانتقال إلى سور الشيخ ${playingReciter.arabicName}` : `سورة ${activeSurah.name}`}
                  >
                    <div className="relative flex items-center justify-center shrink-0">
                      {/* Equalizer Frequency Bars BEHIND the mini photo (no rings) */}
                      {isPlaying && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                          {/* Radial golden glow */}
                          <div className="absolute w-14 h-14 sm:w-18 sm:h-18 rounded-2xl bg-gold/20 blur-md animate-pulse" />
                          
                          {/* Equalizer Frequency Bars radiating from behind the top border */}
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-end justify-center gap-0.5 sm:gap-1 h-4 sm:h-5 w-10 sm:w-12 z-0">
                            <span className="w-0.5 sm:w-1 bg-gradient-to-t from-gold/30 via-gold to-gold-light rounded-t-full mini-bg-eq-1 shadow-xs"></span>
                            <span className="w-0.5 sm:w-1 bg-gradient-to-t from-gold/30 via-gold to-gold-light rounded-t-full mini-bg-eq-2 shadow-xs"></span>
                            <span className="w-0.5 sm:w-1 bg-gradient-to-t from-gold/30 via-gold to-gold-light rounded-t-full mini-bg-eq-3 shadow-xs"></span>
                            <span className="w-0.5 sm:w-1 bg-gradient-to-t from-gold/30 via-gold to-gold-light rounded-t-full mini-bg-eq-4 shadow-xs"></span>
                            <span className="w-0.5 sm:w-1 bg-gradient-to-t from-gold/30 via-gold to-gold-light rounded-t-full mini-bg-eq-5 shadow-xs"></span>
                          </div>
                        </div>
                      )}

                      {/* Foreground Reciter Photo (z-10) */}
                      <div className={`w-10 h-10 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl overflow-hidden border-2 shrink-0 shadow-md group-hover:border-gold group-hover:shadow-lg transition-all relative z-10 bg-primary-dark ${
                        isPlaying ? 'border-gold ring-2 ring-gold/40 shadow-gold/20' : 'border-gold/40'
                      }`}>
                        <ReciterImage
                          reciter={playingReciter}
                          className={`w-full h-full object-cover transition-transform duration-500 ${isPlaying ? 'scale-105' : 'group-hover:scale-105'}`}
                        />
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h4 className="font-bold text-slate-900 text-xs sm:text-lg md:text-xl font-amiri truncate group-hover:text-gold transition-colors leading-tight">
                          سورة {activeSurah.name}
                        </h4>
                        <span className="text-[10px] sm:text-xs text-slate-400 hidden lg:inline font-medium">• {activeSurah.englishName}</span>
                      </div>
                      <p className="text-gold-dark text-[10px] sm:text-sm md:text-base font-amiri font-bold truncate mt-0.5 group-hover:text-gold transition-colors leading-tight">
                        الشيخ {playingReciter.arabicName}
                      </p>
                    </div>
                  </div>

                  {/* Center: Controls */}
                  <div className="flex items-center justify-center gap-1 sm:gap-4 md:gap-5 shrink-0" dir="ltr">
                    {/* Previous Surah Button (Always visible on mobile & desktop) */}
                    <button
                      onClick={playPreviousSurah}
                      className="p-1.5 sm:p-3 text-slate-700 hover:text-primary hover:bg-gold/15 rounded-xl sm:rounded-2xl transition-all cursor-pointer flex items-center justify-center shrink-0 border border-slate-200/80 hover:border-gold/40 shadow-2xs"
                      title="السورة السابقة"
                      id="btn-prev-surah"
                    >
                      <SkipBack className="w-4 h-4 sm:w-6 sm:h-6 fill-current" />
                    </button>

                    {/* Rewind 10 seconds */}
                    <button
                      onClick={() => skipTime(-10)}
                      className="px-2 sm:px-2.5 py-2 text-slate-500 hover:text-primary hover:bg-slate-100 transition-colors cursor-pointer hidden md:flex items-center justify-center text-xs font-bold border border-slate-200 rounded-xl shrink-0"
                      title="ترجيع 10 ثواني"
                    >
                      -10s
                    </button>

                    {/* Play / Pause Primary Button */}
                    <button
                      onClick={togglePlayPause}
                      className="w-11 h-11 sm:w-16 sm:h-16 rounded-full bg-primary hover:bg-primary-dark text-cream border-2 border-gold/60 flex items-center justify-center shadow-lg transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0"
                      id="btn-play-pause-mini"
                      title={isPlaying ? "إيقاف مؤقت" : "تشغيل"}
                    >
                      {isPlaying ? (
                        <Pause className="w-5 h-5 sm:w-7 sm:h-7 fill-current" />
                      ) : (
                        <Play className="w-5 h-5 sm:w-7 sm:h-7 fill-current ml-0.5" />
                      )}
                    </button>

                    {/* Forward 10 seconds */}
                    <button
                      onClick={() => skipTime(10)}
                      className="px-2 sm:px-2.5 py-2 text-slate-500 hover:text-primary hover:bg-slate-100 transition-colors cursor-pointer hidden md:flex items-center justify-center text-xs font-bold border border-slate-200 rounded-xl shrink-0"
                      title="تقديم 10 ثواني"
                    >
                      +10s
                    </button>

                    {/* Next Surah Button (Always visible on mobile & desktop) */}
                    <button
                      onClick={playNextSurah}
                      className="p-1.5 sm:p-3 text-slate-700 hover:text-primary hover:bg-gold/15 rounded-xl sm:rounded-2xl transition-all cursor-pointer flex items-center justify-center shrink-0 border border-slate-200/80 hover:border-gold/40 shadow-2xs"
                      title="السورة التالية"
                      id="btn-next-surah"
                    >
                      <SkipForward className="w-4 h-4 sm:w-6 sm:h-6 fill-current" />
                    </button>
                  </div>

                  {/* Right: Speed, Volume & Expand */}
                  <div className="flex items-center justify-end gap-1.5 sm:gap-3 shrink-0 md:w-1/3">
                    <button
                      onClick={cyclePlaybackSpeed}
                      className="px-2 sm:px-3.5 py-1.5 sm:py-2 bg-slate-100 hover:bg-gold-soft border border-slate-200 text-slate-800 hover:text-gold text-[10px] sm:text-sm font-bold rounded-lg sm:rounded-xl transition-colors cursor-pointer"
                      title="سرعة القراءة (تسريع / تبطيء)"
                    >
                      {playbackSpeed}x
                    </button>

                    <div className="hidden lg:flex items-center gap-2.5">
                      <button onClick={toggleMute} className="text-slate-600 hover:text-primary p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
                        {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                      </button>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={isMuted ? 0 : volume}
                        onChange={handleVolumeChange}
                        className="w-20 md:w-24 accent-primary h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Toggle Verse Follower Display */}
                    <button
                      onClick={() => setShowFollower(!showFollower)}
                      className={`p-1.5 sm:p-3 rounded-xl sm:rounded-2xl transition-all border cursor-pointer hidden sm:flex ${
                        showFollower 
                          ? 'bg-gold/20 text-amber-800 border-gold/50 hover:bg-gold/30 shadow-sm' 
                          : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-primary hover:bg-slate-200'
                      }`}
                      title={showFollower ? "إخفاء مصحف التتبع المباشر" : "إظهار مصحف التتبع المباشر"}
                      id="toggle-follower-mini-btn"
                    >
                      {showFollower ? <EyeOff className="w-4 h-4 sm:w-5 sm:h-5" /> : <Eye className="w-4 h-4 sm:w-5 sm:h-5" />}
                    </button>

                    <button 
                      onClick={() => setIsExpandedPlayer(true)}
                      className="p-1.5 sm:p-3 text-slate-500 hover:text-primary bg-slate-100 hover:bg-slate-200 rounded-xl sm:rounded-2xl transition-colors border border-slate-200 cursor-pointer"
                      title="تكبير المشغل"
                    >
                      <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>

                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200/60 bg-white/60 py-8 relative">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-3">
          <div className="flex items-center justify-center gap-2 text-primary font-bold text-sm">
            <BookOpen className="w-4 h-4 text-gold" />
            <span className="font-amiri text-base">المنصة القرآنية - تلاوة مباركة واستماع خاشع</span>
          </div>
          <p className="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed">
            جميع التلاوات القرآنية تبث بجودة عالية نقية. نسأل الله العظيم أن يجعل هذا العمل خالصاً لوجهه الكريم.
          </p>
          <div className="text-[11px] text-slate-400 border-t border-slate-100 pt-3 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span>© {new Date().getFullYear()} القرآن الكريم. جميع الحقوق محفوظة.</span>
            <span className="flex items-center gap-3">
              <span>تتبع حي للآيات والكلمات</span>
              <span>•</span>
              <span>تسريع وتبطيء التلاوة</span>
              <span>•</span>
              <span>قراء الحرمين الشريفين</span>
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}
