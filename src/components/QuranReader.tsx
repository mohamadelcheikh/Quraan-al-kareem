import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  Search, 
  Bookmark, 
  Check, 
  Play, 
  Pause,
  Volume2,
  VolumeX,
  ZoomIn, 
  ZoomOut, 
  Moon, 
  Sun, 
  Palette, 
  ChevronRight, 
  ChevronLeft, 
  Share2, 
  BookMarked,
  ArrowRight,
  Eye,
  EyeOff,
  Filter,
  Layers,
  Sparkles,
  Home
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SURAHS, Surah } from '../data/surahs';

interface QuranVerse {
  id: number;
  verse_number: number;
  verse_key: string;
  text_uthmani: string;
  tafsir?: string;
}

interface QuranReaderProps {
  initialSurahId?: number;
  onPlaySurah?: (surah: Surah) => void;
  onGoHome?: () => void;
  currentPlayingSurahId?: number | null;
  isPlaying?: boolean;
}

export const QuranReader: React.FC<QuranReaderProps> = ({
  initialSurahId = 1,
  onPlaySurah,
  onGoHome,
  currentPlayingSurahId,
  isPlaying
}) => {
  // Navigation View Mode: 'index' (الفهرس) or 'reader' (صفحة قراءة السورة)
  const [viewMode, setViewMode] = useState<'index' | 'reader'>('index');
  const [selectedSurahId, setSelectedSurahId] = useState<number>(initialSurahId);
  const [verses, setVerses] = useState<QuranVerse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  // Customization State
  const [fontSize, setFontSize] = useState<number>(30); // 20px to 48px
  const [theme, setTheme] = useState<'paper' | 'light' | 'dark'>('light');
  const [showTafsir, setShowTafsir] = useState<boolean>(false);
  const [showSettingsDrawer, setShowSettingsDrawer] = useState<boolean>(false);

  // Index Search & Filter State
  const [surahSearchQuery, setSurahSearchQuery] = useState<string>('');
  const [filterType, setFilterType] = useState<'all' | 'Meccan' | 'Medinan'>('all');

  // Reader Text Search State
  const [verseSearchQuery, setVerseSearchQuery] = useState<string>('');

  // Bookmarking State
  const [bookmark, setBookmark] = useState<{ surahId: number; verseNumber: number } | null>(() => {
    try {
      const saved = localStorage.getItem('quran_reader_bookmark');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error("Failed to load bookmark", e);
    }
    return null;
  });

  const [copiedVerseKey, setCopiedVerseKey] = useState<string | null>(null);

  // Individual Verse Audio Playback State
  const [activeVerseKey, setActiveVerseKey] = useState<string | null>(null);
  const verseAudioRef = useRef<HTMLAudioElement | null>(null);

  const handlePlayIndividualVerse = (surahId: number, verseNumber: number, verseKey: string) => {
    // If clicking the same verse that is playing, toggle pause
    if (activeVerseKey === verseKey) {
      if (verseAudioRef.current) {
        verseAudioRef.current.pause();
        verseAudioRef.current = null;
      }
      setActiveVerseKey(null);
      return;
    }

    // Stop previous audio if playing
    if (verseAudioRef.current) {
      verseAudioRef.current.pause();
      verseAudioRef.current = null;
    }

    // Format audio URLs with fallbacks (Alafasy reciter)
    const surahPad = String(surahId).padStart(3, '0');
    const versePad = String(verseNumber).padStart(3, '0');

    const audioSources = [
      `https://everyayah.com/data/Alafasy_128kbps/${surahPad}${versePad}.mp3`,
      `https://audio.qurancdn.com/Alafasy/mp3/${surahPad}${versePad}.mp3`,
      `https://verses.quran.com/Alafasy/mp3/${surahPad}${versePad}.mp3`
    ];

    setActiveVerseKey(verseKey);

    let sourceIndex = 0;

    const playNextSource = () => {
      if (sourceIndex >= audioSources.length) {
        console.error("All verse audio sources failed to load");
        setActiveVerseKey(null);
        verseAudioRef.current = null;
        return;
      }

      const currentUrl = audioSources[sourceIndex];
      const audio = new Audio(currentUrl);
      verseAudioRef.current = audio;

      audio.onended = () => {
        setActiveVerseKey(null);
        verseAudioRef.current = null;
      };

      audio.onerror = () => {
        console.warn(`Audio source ${currentUrl} failed, trying next source...`);
        sourceIndex++;
        playNextSource();
      };

      audio.play().catch((err) => {
        console.warn(`Audio play for ${currentUrl} failed:`, err);
        sourceIndex++;
        playNextSource();
      });
    };

    playNextSource();
  };

  // Stop verse audio when changing surah or view
  useEffect(() => {
    return () => {
      if (verseAudioRef.current) {
        verseAudioRef.current.pause();
        verseAudioRef.current = null;
      }
      setActiveVerseKey(null);
    };
  }, [selectedSurahId, viewMode]);

  const selectedSurah = SURAHS.find(s => s.id === selectedSurahId) || SURAHS[0];
  const verseRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

  // Fetch Verses when selected Surah changes
  useEffect(() => {
    if (viewMode !== 'reader') return;
    let isCancelled = false;

    async function fetchSurahVerses() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://api.quran.com/api/v4/verses/by_chapter/${selectedSurahId}?language=ar&words=false&translations=131&fields=text_uthmani&per_page=350`
        );
        const data = await res.json();
        
        if (!isCancelled && data.verses) {
          const parsedVerses: QuranVerse[] = data.verses.map((v: any) => ({
            id: v.id,
            verse_number: v.verse_number,
            verse_key: v.verse_key,
            text_uthmani: v.text_uthmani,
            tafsir: v.translations && v.translations[0] ? v.translations[0].text.replace(/<[^>]*>?/gm, '') : ''
          }));
          setVerses(parsedVerses);
        }
      } catch (err) {
        console.error("Failed to fetch Quran text", err);
        if (!isCancelled) setError("تعذر تحميل نص السورة. يرجى التأكد من الاتصال بالإنترنت والمحاولة مجدداً.");
      } finally {
        if (!isCancelled) setLoading(false);
      }
    }

    fetchSurahVerses();
    return () => {
      isCancelled = true;
    };
  }, [selectedSurahId, viewMode]);

  // Save Bookmark
  const handleSaveBookmark = (verseNumber: number) => {
    const newBookmark = { surahId: selectedSurahId, verseNumber };
    setBookmark(newBookmark);
    try {
      localStorage.setItem('quran_reader_bookmark', JSON.stringify(newBookmark));
    } catch (e) {
      console.error("Failed to save bookmark", e);
    }
  };

  // Jump to Bookmark from Index
  const handleOpenBookmark = () => {
    if (!bookmark) return;
    setSelectedSurahId(bookmark.surahId);
    setViewMode('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Scroll to specific verse after fetch
    setTimeout(() => {
      const targetRef = verseRefs.current[bookmark.verseNumber];
      if (targetRef) {
        targetRef.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 600);
  };

  // Open Surah Reading Page
  const handleOpenSurah = (surahId: number) => {
    setSelectedSurahId(surahId);
    setVerseSearchQuery('');
    setViewMode('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Copy Verse Text
  const handleCopyVerse = (verse: QuranVerse) => {
    const shareText = `﴿${verse.text_uthmani}﴾ [سورة ${selectedSurah.name}: ${verse.verse_number}]`;
    navigator.clipboard.writeText(shareText);
    setCopiedVerseKey(verse.verse_key);
    setTimeout(() => setCopiedVerseKey(null), 2000);
  };

  // Filter Surahs for Index Page
  const filteredSurahs = SURAHS.filter(s => {
    const matchesSearch = 
      s.name.includes(surahSearchQuery) || 
      s.englishName.toLowerCase().includes(surahSearchQuery.toLowerCase()) ||
      s.id.toString() === surahSearchQuery;
    
    const matchesFilter = 
      filterType === 'all' || 
      (filterType === 'Meccan' && s.type === 'Meccan') ||
      (filterType === 'Medinan' && s.type === 'Medinan');

    return matchesSearch && matchesFilter;
  });

  // Filter Verses if searching in reader view
  const displayedVerses = verseSearchQuery.trim()
    ? verses.filter(v => v.text_uthmani.includes(verseSearchQuery.trim()))
    : verses;

  // Theme styling configurations
  const themeClasses = {
    paper: {
      bg: 'bg-[#fcf8ef]',
      card: 'bg-[#faf3e0] border-[#e2d5b6]',
      text: 'text-[#1e293b]',
      gold: 'text-[#967117]',
      headerBg: 'bg-gradient-to-r from-[#2c3e2e] via-[#1b2a1d] to-[#2c3e2e] text-[#fdfbf7]',
      border: 'border-[#d4af37]/30'
    },
    light: {
      bg: 'bg-white',
      card: 'bg-slate-50 border-slate-200',
      text: 'text-slate-900',
      gold: 'text-amber-800',
      headerBg: 'bg-gradient-to-r from-emerald-900 via-primary to-emerald-950 text-white',
      border: 'border-slate-200'
    },
    dark: {
      bg: 'bg-[#0f172a]',
      card: 'bg-[#1e293b] border-slate-700',
      text: 'text-slate-100',
      gold: 'text-amber-400',
      headerBg: 'bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-gold',
      border: 'border-slate-800'
    }
  }[theme];

  return (
    <div className={`min-h-screen ${themeClasses.bg} transition-colors duration-300 pb-28`} dir="rtl">
      
      {/* PAGE 1: FULL INDEX PAGE (فهرس المصحف الشريف) */}
      {viewMode === 'index' ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          
          {/* Top Bar Return to Main Page Button */}
          {onGoHome && (
            <div className="flex items-center justify-between">
              <button
                onClick={onGoHome}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200/80 hover:bg-gold/15 text-slate-800 hover:text-amber-900 font-bold text-xs rounded-2xl shadow-xs transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                id="back-to-home-btn"
              >
                <Home className="w-4 h-4 text-gold" />
                <span>العودة للصفحة الرئيسية (تلاوات القراء)</span>
              </button>
            </div>
          )}

          {/* Index Hero Header */}
          <div className="bg-gradient-to-r from-primary-dark via-primary to-primary-dark text-cream rounded-3xl p-6 sm:p-10 border border-gold/30 shadow-xl relative overflow-hidden text-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent pointer-events-none"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-gold/20 rounded-full border border-gold/40 text-gold text-xs font-bold shadow-inner">
                <BookOpen className="w-4 h-4" />
                <span>المصحف الشريف الكامل</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold font-amiri text-cream tracking-wide">
                فهرس سور القرآن الكريم
              </h1>

              <p className="text-cream/80 text-xs sm:text-sm font-sans max-w-xl mx-auto leading-relaxed">
                اختر السورة الكريمة للبدء بالقراءة والتدبر والتفسير برسم عثماني واضح وبخيارات مخصصة لراحتك.
              </p>

              {/* Saved Bookmark Banner */}
              {bookmark && (
                <div className="pt-2">
                  <button
                    onClick={handleOpenBookmark}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-gold hover:bg-gold-dark text-primary-dark font-bold text-xs rounded-2xl shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <BookMarked className="w-4 h-4 fill-current" />
                    <span>
                      متابعة القراءة من سورة {SURAHS.find(s => s.id === bookmark.surahId)?.name} (الآية {bookmark.verseNumber})
                    </span>
                    <ArrowRight className="w-4 h-4 rotate-180" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Search & Categories Bar */}
          <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-5 h-5 text-slate-400 absolute right-3.5 top-3" />
              <input
                type="text"
                value={surahSearchQuery}
                onChange={(e) => setSurahSearchQuery(e.target.value)}
                placeholder="ابحث عن اسم السورة أو رقمها..."
                className="w-full pl-4 pr-11 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </div>

            {/* Filter Tabs (All / Meccan / Medinan) */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200 text-xs font-bold w-full md:w-auto justify-center">
              <button
                onClick={() => setFilterType('all')}
                className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                  filterType === 'all' ? 'bg-gold text-primary-dark shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                جميع السور (114)
              </button>
              <button
                onClick={() => setFilterType('Meccan')}
                className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                  filterType === 'Meccan' ? 'bg-gold text-primary-dark shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                مكية (86)
              </button>
              <button
                onClick={() => setFilterType('Medinan')}
                className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                  filterType === 'Medinan' ? 'bg-gold text-primary-dark shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                مدنية (28)
              </button>
            </div>

          </div>

          {/* Surahs Grid Cards (114 Surahs) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredSurahs.map((surah) => {
              const isBookmarkedHere = bookmark?.surahId === surah.id;

              return (
                <motion.div
                  key={surah.id}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleOpenSurah(surah.id)}
                  className={`p-4 rounded-2xl border bg-white shadow-xs hover:shadow-md transition-all cursor-pointer flex items-center justify-between group relative overflow-hidden ${
                    isBookmarkedHere ? 'border-gold ring-2 ring-gold/30 bg-amber-50/30' : 'border-slate-200 hover:border-gold/60'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    
                    {/* Islamic Number Emblem Badge */}
                    <div className="w-10 h-10 rounded-xl bg-gold/15 text-primary-dark font-mono font-bold text-sm flex items-center justify-center shrink-0 group-hover:bg-gold group-hover:text-primary-dark transition-colors border border-gold/30">
                      {surah.id}
                    </div>

                    {/* Surah Name & Meta */}
                    <div className="min-w-0">
                      <h3 className="font-amiri font-bold text-base text-slate-900 truncate group-hover:text-amber-800 transition-colors">
                        سورة {surah.name}
                      </h3>
                      <p className="text-[11px] text-slate-500 font-sans flex items-center gap-1.5">
                        <span className="font-semibold">{surah.type === 'Meccan' ? 'مكية' : 'مدنية'}</span>
                        <span>•</span>
                        <span>{surah.verses} آية</span>
                      </p>
                    </div>

                  </div>

                  {/* Bookmark Badge or Arrow */}
                  {isBookmarkedHere ? (
                    <div className="flex items-center gap-1 text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-1 rounded-lg border border-amber-300 shrink-0">
                      <Bookmark className="w-3.5 h-3.5 fill-current" />
                      <span>علامتك</span>
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-400 group-hover:bg-gold/20 group-hover:text-amber-800 flex items-center justify-center transition-colors shrink-0">
                      <ChevronLeft className="w-4 h-4" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {filteredSurahs.length === 0 && (
            <div className="py-16 text-center text-slate-500 space-y-2">
              <Search className="w-10 h-10 mx-auto text-slate-300" />
              <p className="font-bold text-base">لم نجد أي سورة تطابق بحثك</p>
              <p className="text-xs">جرب كتابة اسم السورة بشكل صحيح مثل "البقرة" أو "الكهف"</p>
            </div>
          )}

        </div>
      ) : (
        /* PAGE 2: DEDICATED SURAH READING PAGE (صفحة قراءة السورة المستقلة) */
        <div className="max-w-5xl mx-auto px-3 sm:px-6 py-6 space-y-6">
          
          {/* Reader Sticky Header Bar */}
          <div className={`${themeClasses.card} p-4 rounded-2xl border shadow-md sticky top-16 z-30 flex flex-wrap items-center justify-between gap-3`}>
            
            {/* Back to Index Button */}
            <button
              onClick={() => {
                setViewMode('index');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-3.5 py-2 rounded-xl bg-gold text-primary-dark font-bold text-xs flex items-center gap-2 hover:bg-gold-dark transition-transform hover:scale-105 cursor-pointer shadow-xs"
            >
              <ArrowRight className="w-4 h-4" />
              <span>العودة للفهرس</span>
            </button>

            {/* Surah Title Badge */}
            <div className="text-center">
              <h2 className={`font-amiri font-bold text-lg sm:text-xl ${themeClasses.text}`}>
                سورة {selectedSurah.name}
              </h2>
              <p className="text-[11px] text-slate-500 font-sans">
                {selectedSurah.type === 'Meccan' ? 'مكية' : 'مدنية'} • {selectedSurah.verses} آية
              </p>
            </div>

            {/* Controls Toolbar */}
            <div className="flex items-center gap-2 flex-wrap">
              
              {/* Prominent Direct Theme Selector */}
              <div className="flex items-center gap-1 bg-black/5 dark:bg-white/10 p-1 rounded-xl border border-slate-300/60 text-xs font-bold shadow-inner">
                <button
                  onClick={() => setTheme('light')}
                  className={`px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                    theme === 'light'
                      ? 'bg-emerald-800 text-white shadow-sm font-black scale-105 ring-1 ring-emerald-600'
                      : 'text-slate-700 hover:bg-black/5'
                  }`}
                  title="النمط النهاري"
                >
                  <Sun className={`w-3.5 h-3.5 ${theme === 'light' ? 'text-amber-300 fill-amber-300' : 'text-amber-600'}`} />
                  <span>نهاري</span>
                </button>

                <button
                  onClick={() => setTheme('paper')}
                  className={`px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                    theme === 'paper'
                      ? 'bg-[#967117] text-white shadow-sm font-black scale-105 ring-1 ring-[#967117]'
                      : 'text-slate-700 hover:bg-black/5'
                  }`}
                  title="النمط الورقي الكلاسيكي"
                >
                  <BookOpen className="w-3.5 h-3.5 text-amber-800" />
                  <span>ورقي</span>
                </button>

                <button
                  onClick={() => setTheme('dark')}
                  className={`px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-slate-900 text-amber-400 shadow-sm font-black scale-105 ring-1 ring-amber-400'
                      : 'text-slate-700 hover:bg-black/5'
                  }`}
                  title="النمط الليلي"
                >
                  <Moon className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} />
                  <span>ليلي</span>
                </button>
              </div>

              {/* Listen to Surah if Handler Exists */}
              {onPlaySurah && (
                <button
                  onClick={() => onPlaySurah(selectedSurah)}
                  className="px-3 py-1.5 bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-xs hover:bg-emerald-900 flex items-center gap-1.5 cursor-pointer transition-colors"
                  title="استمع لتلاوة السورة"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span className="hidden sm:inline">
                    {currentPlayingSurahId === selectedSurah.id && isPlaying ? 'جاري الاستماع' : 'استمع للسورة'}
                  </span>
                </button>
              )}

              {/* Toggle Font & Tafsir Customization Settings Drawer */}
              <button
                onClick={() => setShowSettingsDrawer(!showSettingsDrawer)}
                className={`p-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                  showSettingsDrawer ? 'bg-gold text-primary-dark border-gold' : 'bg-slate-200/80 text-slate-700'
                }`}
                title="تعديل الخط والتفسير"
              >
                <Palette className="w-4 h-4" />
              </button>
            </div>

            {/* Expandable Customization Panel */}
            <AnimatePresence>
              {showSettingsDrawer && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="w-full pt-3 mt-2 border-t border-slate-200/60 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs overflow-hidden"
                >
                  {/* Font Size Adjuster */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-slate-600">
                      <span>حجم الخط ({fontSize}px):</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setFontSize(prev => Math.max(20, prev - 2))}
                          className="p-1 rounded bg-slate-200 hover:bg-slate-300 cursor-pointer"
                        >
                          <ZoomOut className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setFontSize(prev => Math.min(48, prev + 2))}
                          className="p-1 rounded bg-slate-200 hover:bg-slate-300 cursor-pointer"
                        >
                          <ZoomIn className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={48}
                      value={fontSize}
                      onChange={(e) => setFontSize(Number(e.target.value))}
                      className="w-full accent-gold h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Theme Selector */}
                  <div className="space-y-1.5">
                    <span className="text-slate-600 block">مظهر المصحف:</span>
                    <div className="grid grid-cols-3 gap-1">
                      <button
                        onClick={() => setTheme('paper')}
                        className={`py-1 text-[11px] font-bold rounded-lg border flex items-center justify-center cursor-pointer ${
                          theme === 'paper' ? 'bg-[#967117] text-white border-[#967117]' : 'bg-[#faf3e0] text-[#1e293b]'
                        }`}
                      >
                        ورقي
                      </button>
                      <button
                        onClick={() => setTheme('light')}
                        className={`py-1 text-[11px] font-bold rounded-lg border flex items-center justify-center cursor-pointer ${
                          theme === 'light' ? 'bg-emerald-800 text-white border-emerald-800' : 'bg-white text-slate-800'
                        }`}
                      >
                        نهار
                      </button>
                      <button
                        onClick={() => setTheme('dark')}
                        className={`py-1 text-[11px] font-bold rounded-lg border flex items-center justify-center cursor-pointer ${
                          theme === 'dark' ? 'bg-amber-500 text-slate-950 border-amber-500' : 'bg-slate-900 text-slate-200'
                        }`}
                      >
                        ليلي
                      </button>
                    </div>
                  </div>

                  {/* Tafsir Toggle & Verse Search */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">التفسير الميسر:</span>
                      <button
                        onClick={() => setShowTafsir(!showTafsir)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                          showTafsir ? 'bg-gold text-primary-dark' : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {showTafsir ? 'مفعل' : 'مخفي'}
                      </button>
                    </div>

                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-2" />
                      <input
                        type="text"
                        value={verseSearchQuery}
                        onChange={(e) => setVerseSearchQuery(e.target.value)}
                        placeholder="ابحث في آيات هذه السورة..."
                        className="w-full pl-2 pr-8 py-1 bg-white border border-slate-200 rounded-lg text-xs placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-gold"
                      />
                    </div>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* MAIN QURAN CANVAS PAGE CONTAINER */}
          <div id="quran-verses-container" className={`${themeClasses.card} p-6 sm:p-12 rounded-3xl border shadow-lg relative min-h-[650px]`}>
            
            {/* Header Frame */}
            <div className="text-center mb-10 pb-6 border-b border-gold/30 relative">
              <div className="inline-block px-10 py-2.5 bg-gold/15 border-2 border-gold/40 rounded-full text-gold font-amiri text-xl font-bold shadow-inner mb-3">
                سُورَةُ {selectedSurah.name}
              </div>
              
              {/* Basmala Banner (Except Surah At-Tawbah #9) */}
              {selectedSurahId !== 9 && (
                <div className="font-amiri text-2xl sm:text-4xl text-gold font-bold my-6 tracking-wide leading-relaxed">
                  بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
                </div>
              )}
            </div>

            {/* Loading State */}
            {loading ? (
              <div className="py-28 flex flex-col items-center justify-center text-gold">
                <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="font-amiri text-xl font-bold">جاري فتح نص السورة الكريمة...</p>
              </div>
            ) : error ? (
              <div className="py-20 text-center text-red-500 space-y-3">
                <p className="font-bold">{error}</p>
                <button
                  onClick={() => setSelectedSurahId(selectedSurahId)}
                  className="px-4 py-2 bg-gold text-primary font-bold rounded-xl text-xs"
                >
                  إعادة المحاولة
                </button>
              </div>
            ) : (
              /* Verses Stream View */
              <div className="space-y-6">
                {displayedVerses.map((verse) => {
                  const isBookmarked = bookmark?.surahId === selectedSurahId && bookmark?.verseNumber === verse.verse_number;
                  const isPlayingThisVerse = activeVerseKey === verse.verse_key;

                  return (
                    <div
                      key={verse.id}
                      ref={(el) => (verseRefs.current[verse.verse_number] = el)}
                      className={`p-5 sm:p-8 rounded-2xl border transition-all relative group overflow-hidden ${
                        isPlayingThisVerse
                          ? 'border-amber-500 bg-amber-500/20 dark:bg-amber-500/25 ring-4 ring-amber-400/80 shadow-2xl animate-pulse scale-[1.01]'
                          : isBookmarked 
                            ? 'border-gold bg-gold/15 ring-2 ring-gold/40 shadow-sm' 
                            : `${themeClasses.border} hover:border-gold/50`
                      }`}
                    >
                      {/* Flashing Animated Overlay when Verse is Playing */}
                      {isPlayingThisVerse && (
                        <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 via-amber-200/40 to-amber-400/20 animate-pulse pointer-events-none rounded-2xl"></div>
                      )}

                      {/* Top Verse Toolbar */}
                      <div className="flex items-center justify-between border-b border-slate-200/40 pb-3 mb-4 text-xs text-slate-500 relative z-10">
                        <div className="flex items-center gap-2">
                          <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border ${
                            isPlayingThisVerse
                              ? 'bg-amber-500 text-slate-950 border-amber-400 animate-bounce'
                              : 'bg-gold/20 text-amber-900 border-gold/40'
                          }`}>
                            {verse.verse_number}
                          </span>
                          <span className="font-mono text-[11px] font-semibold opacity-80">
                            الآية {verse.verse_number}
                          </span>

                          {isPlayingThisVerse && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black animate-pulse flex items-center gap-1 shadow-xs">
                              <Sparkles className="w-3 h-3 fill-current" /> جاري التلاوة...
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          {/* Listen to Verse Individually Button */}
                          <button
                            onClick={() => handlePlayIndividualVerse(selectedSurahId, verse.verse_number, verse.verse_key)}
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95 border ${
                              isPlayingThisVerse
                                ? 'bg-amber-500 text-slate-950 font-black border-amber-400 ring-2 ring-amber-300 animate-pulse'
                                : 'bg-amber-50 hover:bg-amber-100/90 text-amber-950 border-amber-300/80 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-700/60 hover:shadow-sm'
                            }`}
                            title={isPlayingThisVerse ? "إيقاف تلاوة الآية" : "استمع لهذه الآية بمفردها"}
                          >
                            {isPlayingThisVerse ? (
                              <>
                                <Pause className="w-3.5 h-3.5 fill-current animate-bounce" />
                                <span>إيقاف الآية</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3.5 h-3.5 text-amber-700 dark:text-amber-300" />
                                <span>استمع للآية</span>
                              </>
                            )}
                          </button>

                          {/* Bookmark Verse Button */}
                          <button
                            onClick={() => handleSaveBookmark(verse.verse_number)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                              isBookmarked 
                                ? 'bg-gold text-primary-dark shadow-xs' 
                                : 'bg-slate-200/80 hover:bg-gold/30 text-slate-700'
                            }`}
                            title={isBookmarked ? "علامة قراءتك الحالية" : "حفظ علامة القراءة هنا"}
                          >
                            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                            <span>{isBookmarked ? 'علامتك الحالية' : 'حفظ علامة'}</span>
                          </button>

                          {/* Copy Verse */}
                          <button
                            onClick={() => handleCopyVerse(verse)}
                            className="p-1.5 rounded-lg bg-slate-200/80 hover:bg-gold/30 text-slate-700 transition-colors cursor-pointer"
                            title="نسخ الآية الكريمة"
                          >
                            {copiedVerseKey === verse.verse_key ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Share2 className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Uthmani Verse Text */}
                      <p 
                        className={`font-amiri font-bold text-right leading-loose tracking-wide relative z-10 ${themeClasses.text}`}
                        style={{ fontSize: `${fontSize}px`, lineHeight: 2.2 }}
                      >
                        {verse.text_uthmani}{' '}
                        <span className="text-gold font-serif inline-block px-1 text-[0.85em]">
                          ﴿{verse.verse_number}﴾
                        </span>
                      </p>

                      {/* Optional Tafsir Al-Muyassar */}
                      {showTafsir && verse.tafsir && (
                        <div className="mt-5 pt-3.5 border-t border-gold/20 text-xs sm:text-sm text-slate-600 bg-black/5 p-4 rounded-xl leading-relaxed relative z-10">
                          <span className="font-bold text-gold block mb-1">التفسير الميسر:</span>
                          <p className="italic">{verse.tafsir}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Bottom Navigation Pagination Footer */}
            <div className="mt-12 pt-6 border-t border-gold/30 flex items-center justify-between flex-wrap gap-3">
              <button
                disabled={selectedSurahId <= 1}
                onClick={() => {
                  setSelectedSurahId(prev => Math.max(1, prev - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2.5 rounded-xl bg-gold text-primary-dark font-bold text-xs disabled:opacity-40 flex items-center gap-2 cursor-pointer shadow-sm hover:bg-gold-dark transition-all"
              >
                <ChevronRight className="w-4 h-4" />
                <span>السورة السابقة</span>
              </button>

              {/* Center Back to Index Button */}
              <button
                onClick={() => {
                  setViewMode('index');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-xl bg-primary text-cream font-bold text-xs flex items-center gap-2 hover:bg-primary-dark transition-all cursor-pointer shadow-sm"
              >
                <ArrowRight className="w-4 h-4" />
                <span>العودة لفهرس السور</span>
              </button>

              <button
                disabled={selectedSurahId >= 114}
                onClick={() => {
                  setSelectedSurahId(prev => Math.min(114, prev + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2.5 rounded-xl bg-gold text-primary-dark font-bold text-xs disabled:opacity-40 flex items-center gap-2 cursor-pointer shadow-sm hover:bg-gold-dark transition-all"
              >
                <span>السورة التالية</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
