import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Minimize2, 
  Compass, 
  Check, 
  Eye, 
  EyeOff,
  ChevronUp,
  Volume2, 
  X,
  Radio
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Surah, Reciter } from '../data/surahs';

export interface Word {
  id: number;
  position: number;
  text_uthmani: string;
  char_type_name: string;
  verse_key: string;
}

export interface Verse {
  id: number;
  verse_number: number;
  verse_key: string;
  text_uthmani: string;
  words: Word[];
}

export interface Timestamp {
  verse_key: string;
  timestamp_from: number;
  timestamp_to: number;
  segments: [number, number, number][]; // [word_index, start_ms, end_ms]
}

interface VerseFollowerProps {
  surah: Surah;
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  reciter: Reciter | null;
  timestamps: Timestamp[];
  audioRef?: React.RefObject<HTMLAudioElement | null>;
  playbackSpeed?: number;
  onSeek: (seconds: number) => void;
  onClose?: () => void;
}

export const VerseFollower: React.FC<VerseFollowerProps> = ({
  surah,
  currentTime,
  duration,
  isPlaying,
  reciter,
  timestamps,
  audioRef,
  playbackSpeed = 1,
  onSeek,
  onClose
}) => {
  const [verses, setVerses] = useState<Verse[]>([]);
  const [loading, setLoading] = useState(false);
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(1); // 0: normal, 1: large, 2: xlarge, 3: 2xlarge
  const [autoScroll, setAutoScroll] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [preciseTime, setPreciseTime] = useState<number>(currentTime);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const activeVerseRef = useRef<HTMLDivElement>(null);

  // High-precision 60fps sampling directly from audioRef for 100% seamless tracking
  useEffect(() => {
    if (!isPlaying) {
      if (audioRef?.current) {
        setPreciseTime(audioRef.current.currentTime);
      } else {
        setPreciseTime(currentTime);
      }
      return;
    }

    let animId: number;
    const loop = () => {
      if (audioRef?.current) {
        setPreciseTime(audioRef.current.currentTime);
      }
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isPlaying, audioRef, currentTime]);

  // Fetch Verses with Uthmani Words
  useEffect(() => {
    let isCancelled = false;
    async function fetchVerses() {
      setLoading(true);
      try {
        const res = await fetch(`https://api.quran.com/api/v4/verses/by_chapter/${surah.id}?words=true&word_fields=text_uthmani&per_page=350`);
        const data = await res.json();
        if (!isCancelled && data.verses) {
          setVerses(data.verses);
        }
      } catch (err) {
        console.error("Failed to fetch verses", err);
      } finally {
        if (!isCancelled) setLoading(false);
      }
    }
    fetchVerses();
    return () => {
      isCancelled = true;
    };
  }, [surah.id]);

  // Determine Active Verse and Word Index with 100% seamless boundary and millisecond accuracy
  const syncData = useMemo(() => {
    const activeSec = audioRef?.current ? audioRef.current.currentTime : preciseTime;
    const currentAudioMs = activeSec * 1000;
    const audioDurSec = (audioRef?.current?.duration && !isNaN(audioRef.current.duration))
      ? audioRef.current.duration
      : duration;

    if (!timestamps || timestamps.length === 0) {
      // Proportional fallback if timestamps are not yet loaded
      if (audioDurSec > 0 && verses.length > 0) {
        const progress = Math.min(Math.max(activeSec / audioDurSec, 0), 0.999);
        const verseIdx = Math.floor(progress * verses.length);
        const v = verses[verseIdx];
        if (v) {
          const vProgress = (progress * verses.length) - verseIdx;
          const wordWords = v.words.filter(w => w.char_type_name === 'word');
          const wIdx = Math.min(Math.floor(vProgress * wordWords.length) + 1, wordWords.length);
          return { verseKey: v.verse_key, wordIndex: wIdx };
        }
      }
      return { verseKey: null, wordIndex: null };
    }

    const isExactReciter = Boolean(reciter?.quranComId);
    const lastTs = timestamps[timestamps.length - 1];
    const totalTsMs = lastTs ? lastTs.timestamp_to : 1;

    // Scaling factor between this reciter's actual audio length and baseline timestamps
    let effectiveMs = currentAudioMs;
    if (!isExactReciter && audioDurSec > 0 && totalTsMs > 0) {
      const audioDurMs = audioDurSec * 1000;
      if (Math.abs(audioDurMs - totalTsMs) > 1500) {
        effectiveMs = (currentAudioMs / audioDurMs) * totalTsMs;
      }
    }

    // 100% Continuous verse matching without gaps or null drops
    let activeVerseTs: Timestamp | null = null;
    
    if (effectiveMs <= timestamps[0].timestamp_from) {
      activeVerseTs = timestamps[0];
    } else if (effectiveMs >= timestamps[timestamps.length - 1].timestamp_to) {
      activeVerseTs = timestamps[timestamps.length - 1];
    } else {
      for (let i = 0; i < timestamps.length; i++) {
        const current = timestamps[i];
        const next = timestamps[i + 1];

        // Verse is active from its timestamp_from until the next verse's timestamp_from
        if (effectiveMs >= current.timestamp_from) {
          if (!next || effectiveMs < next.timestamp_from) {
            activeVerseTs = current;
            break;
          }
        }
      }
      if (!activeVerseTs) {
        activeVerseTs = timestamps[0];
      }
    }

    let activeWordIdx: number | null = null;
    const currentVerseObj = verses.find(v => v.verse_key === activeVerseTs?.verse_key);

    if (activeVerseTs) {
      // Filter only well-formed segments: [word_pos, start_ms, end_ms]
      const validSegments = (activeVerseTs.segments || []).filter(
        (s): s is [number, number, number] => Array.isArray(s) && s.length >= 3 && typeof s[0] === 'number' && typeof s[1] === 'number' && typeof s[2] === 'number'
      );

      if (validSegments.length > 0) {
        // Direct segment match
        const directMatch = validSegments.find(
          s => effectiveMs >= s[1] && effectiveMs <= s[2]
        );

        if (directMatch) {
          activeWordIdx = directMatch[0];
        } else if (effectiveMs < validSegments[0][1]) {
          // Before first word
          activeWordIdx = validSegments[0][0];
        } else if (effectiveMs >= validSegments[validSegments.length - 1][2]) {
          // Past last word in verse: stay on the last word
          activeWordIdx = validSegments[validSegments.length - 1][0];
        } else {
          // In breath pause between words: hold on previous word
          const prevSegment = [...validSegments].reverse().find(s => effectiveMs >= s[1]);
          if (prevSegment) {
            activeWordIdx = prevSegment[0];
          } else {
            activeWordIdx = validSegments[0][0];
          }
        }
      } else if (currentVerseObj && currentVerseObj.words.length > 0) {
        // Fallback proportional interpolation across words in verse
        const verseDuration = Math.max(1, activeVerseTs.timestamp_to - activeVerseTs.timestamp_from);
        const verseProgress = Math.min(Math.max((effectiveMs - activeVerseTs.timestamp_from) / verseDuration, 0), 0.999);
        const realWords = currentVerseObj.words.filter(w => w.char_type_name === 'word');
        if (realWords.length > 0) {
          const idx = Math.min(Math.floor(verseProgress * realWords.length), realWords.length - 1);
          activeWordIdx = realWords[idx].position;
        }
      }
    }

    return {
      verseKey: activeVerseTs ? activeVerseTs.verse_key : null,
      wordIndex: activeWordIdx
    };
  }, [preciseTime, duration, timestamps, verses, reciter?.quranComId, audioRef, playbackSpeed]);

  const { verseKey: activeVerseKey, wordIndex: activeWordIndex } = syncData;

  // Auto-scroll to active verse
  useEffect(() => {
    if (autoScroll && activeVerseRef.current && scrollContainerRef.current) {
      activeVerseRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
    }
  }, [activeVerseKey, autoScroll]);

  // Jump to specific verse when clicked
  const handleVerseClick = (verseKey: string) => {
    const ts = timestamps.find(t => t.verse_key === verseKey);
    if (ts) {
      const lastTs = timestamps[timestamps.length - 1];
      const totalTsMs = lastTs ? lastTs.timestamp_to : 1;
      const audioDurSec = (audioRef?.current?.duration && !isNaN(audioRef.current.duration))
        ? audioRef.current.duration
        : duration;
      const isExactReciter = Boolean(reciter?.quranComId);

      let targetSec = ts.timestamp_from / 1000;
      if (!isExactReciter && audioDurSec > 0 && totalTsMs > 0 && Math.abs((audioDurSec * 1000) - totalTsMs) > 1500) {
        const scale = (audioDurSec * 1000) / totalTsMs;
        targetSec = (ts.timestamp_from * scale) / 1000;
      }
      onSeek(targetSec);
    } else {
      // Proportional jump
      const vIndex = verses.findIndex(v => v.verse_key === verseKey);
      if (vIndex !== -1 && verses.length > 0 && duration > 0) {
        onSeek((vIndex / verses.length) * duration);
      }
    }
  };

  // Font size classes
  const fontSizes = [
    'text-xl md:text-2xl leading-[2.2] md:leading-[2.5]',
    'text-2xl md:text-3xl leading-[2.4] md:leading-[2.8]',
    'text-3xl md:text-4xl leading-[2.6] md:leading-[3.0]',
    'text-4xl md:text-5xl leading-[2.8] md:leading-[3.3]'
  ];

  return (
    <div 
      className={`w-full bg-white border border-gold/20 rounded-3xl shadow-xl transition-all duration-300 flex flex-col ${
        isFullscreen 
          ? 'fixed inset-3 md:inset-6 z-50 rounded-3xl shadow-2xl overflow-hidden' 
          : 'relative my-6'
      }`}
      style={{ minHeight: isFullscreen ? 'auto' : '520px' }}
      id="live-verse-follower-widescreen"
    >
      {/* Top Header Bar: Full-Width Navigation and Info */}
      <div className="bg-gradient-to-r from-primary-dark via-primary to-primary-dark text-cream p-4 md:p-6 border-b border-gold/20 flex flex-col md:flex-row items-center justify-between gap-4 rounded-t-3xl shadow-sm">
        
        {/* Left Side: Surah Title & Makki/Madani info */}
        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold shadow-inner shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl md:text-2xl font-bold font-amiri text-gold-soft">
                  سورة {surah.name}
                </h2>
                <span className={`text-[10px] md:text-xs px-2.5 py-0.5 rounded-full font-semibold border ${
                  surah.type === 'Meccan' 
                    ? 'bg-amber-950/40 text-amber-300 border-amber-500/30' 
                    : 'bg-emerald-950/40 text-emerald-300 border-emerald-500/30'
                }`}>
                  {surah.type === 'Meccan' ? 'مكية' : 'مدنية'}
                </span>
              </div>
              <p className="text-xs text-cream/70 font-sans">
                {surah.englishName} • {surah.englishMeaning} • {surah.verses} آيات
              </p>
            </div>
          </div>
        </div>

        {/* Center: Reciter Live Badge */}
        {reciter && (
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-gold/20">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-gold/40 shrink-0 bg-primary">
              <img
                src={reciter.image}
                alt={reciter.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            <div className="text-right">
              <span className="text-[10px] text-gold uppercase tracking-wider block font-semibold">بصوت القارئ</span>
              <span className="text-xs font-bold text-white font-amiri block">{reciter.arabicName}</span>
            </div>
            {isPlaying && (
              <div className="flex items-center gap-0.5 pr-1 text-gold">
                <span className="w-1 h-3 bg-gold rounded-full animate-pulse"></span>
                <span className="w-1 h-4 bg-gold rounded-full animate-pulse delay-75"></span>
                <span className="w-1 h-2 bg-gold rounded-full animate-pulse delay-150"></span>
              </div>
            )}
          </div>
        )}

        {/* Right Side: Font Size, Auto-Scroll & View Controls */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          
          {/* Live Sync Status */}
          <div className="hidden lg:flex items-center gap-1.5 bg-emerald-950/40 text-emerald-300 border border-emerald-500/30 px-3 py-1.5 rounded-full text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>تتبع حي متزامن</span>
          </div>

          {/* Auto-Scroll Toggle */}
          <button
            onClick={() => setAutoScroll(!autoScroll)}
            className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer border ${
              autoScroll 
                ? 'bg-gold text-primary font-bold border-gold shadow-sm' 
                : 'bg-white/10 text-cream/70 hover:text-white border-white/10'
            }`}
            title={autoScroll ? 'إيقاف التمرير التلقائي' : 'تفعيل التمرير التلقائي'}
          >
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">{autoScroll ? 'التمرير مفعل' : 'تثبيت الشاشة'}</span>
          </button>

          {/* Font Size Adjusters */}
          <div className="flex items-center bg-white/10 rounded-xl p-1 border border-white/10">
            <button
              onClick={() => setFontSizeLevel(Math.max(0, fontSizeLevel - 1))}
              disabled={fontSizeLevel === 0}
              className="p-1.5 text-cream/80 hover:text-gold disabled:opacity-30 transition-colors cursor-pointer"
              title="تصغير الخط"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold text-gold px-1">
              A{fontSizeLevel > 0 ? `+${fontSizeLevel}` : ''}
            </span>
            <button
              onClick={() => setFontSizeLevel(Math.min(fontSizes.length - 1, fontSizeLevel + 1))}
              disabled={fontSizeLevel === fontSizes.length - 1}
              className="p-1.5 text-cream/80 hover:text-gold disabled:opacity-30 transition-colors cursor-pointer"
              title="تكبير الخط"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          {/* Fullscreen Toggle */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 bg-white/10 hover:bg-white/20 text-cream rounded-xl transition-colors border border-white/10 cursor-pointer"
            title={isFullscreen ? 'تصغير العرض' : 'عرض بملء الشاشة'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Hide / Collapse button */}
          {onClose && (
            <button
              onClick={onClose}
              className="px-3 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 hover:text-white rounded-xl transition-all border border-amber-400/30 flex items-center gap-1.5 text-xs font-bold cursor-pointer shrink-0 shadow-sm"
              title="إخفاء شاشة التتبع والمصحف"
              id="hide-verse-follower-btn"
            >
              <EyeOff className="w-4 h-4" />
              <span>إخفاء التتبع</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Wide Reading Canvas */}
      <div 
        ref={scrollContainerRef}
        dir="rtl"
        className={`w-full overflow-y-auto p-6 md:p-10 scroll-smooth custom-scrollbar bg-[#fdfbf7] ${
          isFullscreen ? 'flex-1 h-full' : 'h-[500px] md:h-[580px]'
        }`}
      >
        {loading ? (
          <div className="h-full flex flex-col items-center justify-center py-20">
            <div className="w-14 h-14 border-4 border-gold border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-primary font-amiri text-lg font-semibold animate-pulse">
              جاري جلب آيات سورة {surah.name} بالرسم العثماني...
            </p>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto space-y-6">
            
            {/* Bismillah Header (Except Surah At-Tawbah and Al-Fatihah) */}
            {surah.id !== 9 && surah.id !== 1 && (
              <div className="text-center my-6 py-6 border-y border-gold/15 bg-gradient-to-r from-transparent via-gold-soft/30 to-transparent rounded-2xl">
                <p className="font-amiri text-2xl md:text-3xl font-bold text-primary tracking-wide">
                  بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
                </p>
              </div>
            )}

            {/* Verses Container - Generous Widescreen Flow */}
            <div className="space-y-6">
              {verses.map((verse) => {
                const isVerseActive = activeVerseKey === verse.verse_key;
                
                return (
                  <div
                    key={verse.id}
                    ref={isVerseActive ? activeVerseRef : null}
                    onClick={() => handleVerseClick(verse.verse_key)}
                    className={`p-6 md:p-8 rounded-3xl transition-all duration-300 cursor-pointer border ${
                      isVerseActive
                        ? 'bg-gradient-to-r from-amber-50/90 via-amber-100/60 to-amber-50/90 border-amber-300 shadow-md ring-2 ring-amber-400/20'
                        : 'bg-white hover:bg-slate-50/80 border-slate-200/70 shadow-sm'
                    }`}
                  >
                    {/* Verse Header Info */}
                    <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-2">
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold font-sans ${
                          isVerseActive 
                            ? 'bg-gold text-white shadow-sm' 
                            : 'bg-slate-100 text-slate-500'
                        }`}>
                          الآية {verse.verse_number}
                        </span>
                        {isVerseActive && (
                          <span className="text-xs font-bold text-amber-700 flex items-center gap-1 font-sans">
                            <Volume2 className="w-3.5 h-3.5 animate-pulse" /> يتلى الآن
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-400 font-sans">
                        {verse.verse_key}
                      </span>
                    </div>

                    {/* Arabic Verse Text Layout (Steady Full Verse Display) */}
                    <div className="text-right leading-loose">
                      <p className={`font-amiri ${fontSizes[fontSizeLevel]} text-slate-800 text-justify`}>
                        {verse.words.map((word) => {
                          if (!word.text_uthmani) return null;

                          if (word.char_type_name === 'end') {
                            // Ayah End Ornament Marker
                            return (
                              <span 
                                key={word.id}
                                className={`inline-flex items-center justify-center mx-2 px-2.5 py-0.5 rounded-full font-bold text-base font-amiri align-middle border transition-colors ${
                                  isVerseActive 
                                    ? 'bg-amber-400 text-amber-950 border-amber-500 shadow-sm' 
                                    : 'bg-slate-100 text-slate-600 border-slate-200'
                                }`}
                                title={`نهاية الآية ${verse.verse_number}`}
                              >
                                ۝ {word.text_uthmani}
                              </span>
                            );
                          }

                          return (
                            <span
                              key={word.id}
                              className={`mx-1 inline-block select-none ${
                                isVerseActive
                                  ? 'text-amber-950 font-semibold'
                                  : 'text-slate-800'
                              }`}
                            >
                              {word.text_uthmani}
                            </span>
                          );
                        })}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Bar: Quick Help & Instructions */}
      <div className="p-4 bg-slate-50 border-t border-slate-200 text-center flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 rounded-b-3xl">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-gold shrink-0" />
          <span>تتبع حي دقيق: يتم إبراز الآية الحالية أثناء تلاوة القارئ، ويمكنك الضغط على أي آية للانتقال مباشرة إليها</span>
        </div>
        <div className="flex items-center gap-4 text-[11px] text-slate-400">
          <span>الخط: المصحف الشريف بالرسم العثماني</span>
          <span>•</span>
          {onClose && (
            <button
              onClick={onClose}
              className="text-xs text-slate-600 hover:text-primary font-bold flex items-center gap-1 cursor-pointer bg-slate-200/70 hover:bg-slate-300 px-3 py-1 rounded-xl transition-colors"
            >
              <ChevronUp className="w-3.5 h-3.5" />
              <span>إخفاء التتبع</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
