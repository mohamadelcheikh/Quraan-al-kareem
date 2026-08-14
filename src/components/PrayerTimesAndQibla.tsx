import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Clock,
  MapPin,
  RefreshCw,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Sunrise,
  Sunset,
  Sparkles,
  Info,
  Check,
  Search,
  Navigation,
  Sliders
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface PrayerTimeData {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
  Firstthird?: string;
  Midnight?: string;
  Lastthird?: string;
}

export interface LocationState {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  isAuto: boolean;
}

const DEFAULT_POPULAR_CITIES = [
  { city: 'مكة المكرمة', country: 'السعودية', lat: 21.3891, lng: 39.8579 },
  { city: 'المدينة المنورة', country: 'السعودية', lat: 24.5247, lng: 39.5692 },
  { city: 'الرياض', country: 'السعودية', lat: 24.7136, lng: 46.6753 },
  { city: 'القاهرة', country: 'مصر', lat: 30.0444, lng: 31.2357 },
  { city: 'دبي', country: 'الإمارات', lat: 25.2048, lng: 55.2708 },
  { city: 'عمان', country: 'الأردن', lat: 31.9454, lng: 35.9284 },
  { city: 'إسطنبول', country: 'تركيا', lat: 41.0082, lng: 28.9784 },
  { city: 'القدس الشريف', country: 'فلسطين', lat: 31.7683, lng: 35.2137 },
  { city: 'الكويت', country: 'الكويت', lat: 29.3759, lng: 47.9774 },
  { city: 'الدوحة', country: 'قطر', lat: 25.2854, lng: 51.5310 },
  { city: 'تونس', country: 'تونس', lat: 36.8065, lng: 10.1815 },
  { city: 'الرباط', country: 'المغرب', lat: 34.0209, lng: -6.8416 },
  { city: 'الجزائر', country: 'الجزائر', lat: 36.7538, lng: 3.0588 },
  { city: 'لندن', country: 'المملكة المتحدة', lat: 51.5074, lng: -0.1278 },
  { city: 'نيويورك', country: 'أمريكا', lat: 40.7128, lng: -74.0060 }
];

const CALCULATION_METHODS = [
  { id: 4, name: 'أم القرى (مكة المكرمة)' },
  { id: 5, name: 'الهيئة العامة المصرية للمساحة' },
  { id: 3, name: 'رابطة العالم الإسلامي' },
  { id: 2, name: 'الجمعية الإسلامية لشمال أمريكا (ISNA)' },
  { id: 1, name: 'جامعة العلوم الإسلامية بكراتشي' },
  { id: 8, name: 'منطقة الخليج وتوقيت دبي' },
  { id: 9, name: 'وزارة الأوقاف والشؤون الإسلامية بالكويت' },
];

const ARABIC_GREGORIAN_MONTHS = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
];

const ARABIC_GREGORIAN_WEEKDAYS = [
  'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'
];

function formatArabicGregorianDate(gregorianObj: any): string {
  try {
    if (gregorianObj && gregorianObj.day && gregorianObj.year) {
      const dayNum = parseInt(gregorianObj.day, 10);
      const yearNum = parseInt(gregorianObj.year, 10);
      const monthNum = gregorianObj.month?.number ? parseInt(gregorianObj.month.number, 10) - 1 : 0;
      const monthName = ARABIC_GREGORIAN_MONTHS[monthNum] || '';

      const d = new Date(yearNum, monthNum, dayNum);
      const weekdayName = ARABIC_GREGORIAN_WEEKDAYS[d.getDay()] || '';

      return `${weekdayName} ${dayNum} ${monthName} ${yearNum} م`;
    }
  } catch (e) {
    console.error(e);
  }
  
  return new Intl.DateTimeFormat('ar-EG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date()) + ' م';
}

export const PrayerTimesAndQibla: React.FC<{
  onGoHome?: () => void;
}> = () => {
  const [location, setLocation] = useState<LocationState>({
    city: 'موقعي الحالي',
    country: 'تحديد تلقائي',
    latitude: 21.3891,
    longitude: 39.8579,
    isAuto: true
  });

  const [prayerTimes, setPrayerTimes] = useState<PrayerTimeData | null>(null);
  const [dateHijri, setDateHijri] = useState<string>('');
  const [dateGregorian, setDateGregorian] = useState<string>('');
  const [method, setMethod] = useState<number>(4); // Default Umm Al Qura
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [citySearch, setCitySearch] = useState<string>('');
  const [customCityModal, setCustomCityModal] = useState<boolean>(false);

  // Time state for live countdown
  const [now, setNow] = useState<Date>(new Date());

  // Audio / Notifications
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Keep live time clock running
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Request user location via browser geolocation API
  const requestUserLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setErrorMsg("خاصية تحديد الموقع الجغرافي غير مدعومة في متصفحك. تم استخدام التوقيت الافتراضي.");
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        
        try {
          // Reverse geocoding via Aladhan or BigDataCloud public API
          const geoRes = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=ar`);
          const geoData = await geoRes.json();
          const city = geoData.city || geoData.locality || geoData.principalSubdivision || 'موقعي الحالي';
          const country = geoData.countryName || 'تحديد تلقائي';

          setLocation({
            city,
            country,
            latitude: lat,
            longitude: lng,
            isAuto: true
          });
        } catch {
          setLocation({
            city: 'موقعي الحالي',
            country: 'تحديد تلقائي',
            latitude: lat,
            longitude: lng,
            isAuto: true
          });
        }
      },
      (err) => {
        console.warn("Geolocation error:", err);
        setErrorMsg("لم نتمكن من الوصول لموقعك الجغرافي تلقائياً. يمكنك اختيار مدينتك يدوياً.");
        setLoading(false);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  }, []);

  // AUTOMATIC GEOLOCATION REQUEST ON INITIAL MOUNT
  useEffect(() => {
    requestUserLocation();
  }, [requestUserLocation]);

  // Fetch Prayer Times from Aladhan API
  useEffect(() => {
    let isCancelled = false;
    async function fetchTimings() {
      setLoading(true);
      setErrorMsg(null);
      try {
        const timestamp = Math.floor(Date.now() / 1000);
        const url = `https://api.aladhan.com/v1/timings/${timestamp}?latitude=${location.latitude}&longitude=${location.longitude}&method=${method}`;
        const res = await fetch(url);
        const json = await res.json();

        if (!isCancelled && json.code === 200 && json.data) {
          const t = json.data.timings;
          setPrayerTimes({
            Fajr: cleanTime(t.Fajr),
            Sunrise: cleanTime(t.Sunrise),
            Dhuhr: cleanTime(t.Dhuhr),
            Asr: cleanTime(t.Asr),
            Maghrib: cleanTime(t.Maghrib),
            Isha: cleanTime(t.Isha),
            Firstthird: cleanTime(t.Firstthird || ''),
            Midnight: cleanTime(t.Midnight || ''),
            Lastthird: cleanTime(t.Lastthird || '')
          });

          const hijri = json.data.date.hijri;
          const hijriMonthName = hijri.month?.ar || hijri.month?.en || '';
          setDateHijri(`${hijri.day} ${hijriMonthName} ${hijri.year} هـ`);
          setDateGregorian(formatArabicGregorianDate(json.data.date.gregorian));
        } else if (!isCancelled) {
          // Fallback timings
          setPrayerTimes({
            Fajr: '04:30',
            Sunrise: '05:50',
            Dhuhr: '12:15',
            Asr: '15:45',
            Maghrib: '18:40',
            Isha: '20:10',
            Firstthird: '22:30',
            Midnight: '00:00',
            Lastthird: '02:30'
          });
          setDateHijri('14 رمضان 1447 هـ');
          setDateGregorian('١٣ أغسطس ٢٠٢٦');
        }
      } catch (e) {
        if (!isCancelled) {
          setPrayerTimes({
            Fajr: '04:30',
            Sunrise: '05:50',
            Dhuhr: '12:15',
            Asr: '15:45',
            Maghrib: '18:40',
            Isha: '20:10',
            Firstthird: '22:30',
            Midnight: '00:00',
            Lastthird: '02:30'
          });
          setDateHijri('14 رمضان 1447 هـ');
          setDateGregorian('١٣ أغسطس ٢٠٢٦');
        }
      } finally {
        if (!isCancelled) setLoading(false);
      }
    }

    fetchTimings();
    return () => { isCancelled = true; };
  }, [location.latitude, location.longitude, method]);

  // Clean time string (e.g. "04:32 (AST)" -> "04:32")
  const cleanTime = (str: string) => {
    if (!str) return '';
    return str.split(' ')[0];
  };

  // Convert "HH:MM" to Date object for today
  const timeToTodayDate = (timeStr: string) => {
    if (!timeStr) return new Date();
    const [h, m] = timeStr.split(':').map(Number);
    const d = new Date(now);
    d.setHours(h, m, 0, 0);
    return d;
  };

  // Calculate Next Prayer and Remaining Time
  const nextPrayerInfo = useMemo(() => {
    if (!prayerTimes) return null;

    const list = [
      { key: 'Fajr', label: 'الفجر', date: timeToTodayDate(prayerTimes.Fajr), icon: Sunrise },
      { key: 'Sunrise', label: 'الشروق', date: timeToTodayDate(prayerTimes.Sunrise), icon: Sun },
      { key: 'Dhuhr', label: 'الظهر', date: timeToTodayDate(prayerTimes.Dhuhr), icon: Sun },
      { key: 'Asr', label: 'العصر', date: timeToTodayDate(prayerTimes.Asr), icon: Sun },
      { key: 'Maghrib', label: 'المغرب', date: timeToTodayDate(prayerTimes.Maghrib), icon: Sunset },
      { key: 'Isha', label: 'العشاء', date: timeToTodayDate(prayerTimes.Isha), icon: Moon },
    ];

    // Find next prayer
    let next = list.find(item => item.date.getTime() > now.getTime());
    let prevIndex = 0;

    if (!next) {
      // Tomorrow's Fajr
      const tomorrowFajr = timeToTodayDate(prayerTimes.Fajr);
      tomorrowFajr.setDate(tomorrowFajr.getDate() + 1);
      next = { key: 'Fajr', label: 'الفجر (غداً)', date: tomorrowFajr, icon: Sunrise };
      prevIndex = list.length - 1;
    } else {
      const idx = list.indexOf(next);
      prevIndex = idx > 0 ? idx - 1 : list.length - 1;
    }

    const prev = list[prevIndex];

    const diffMs = next.date.getTime() - now.getTime();
    const totalDurationMs = next.date.getTime() - prev.date.getTime();
    const elapsedMs = now.getTime() - prev.date.getTime();

    const progressPct = Math.min(100, Math.max(0, (elapsedMs / totalDurationMs) * 100));

    const totalSecs = Math.floor(diffMs / 1000);
    const hours = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;

    return {
      nextPrayer: next,
      previousPrayer: prev,
      hours,
      mins,
      secs,
      progressPct,
      formattedTime: `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
    };
  }, [prayerTimes, now]);

  // Filter popular cities
  const filteredPopularCities = DEFAULT_POPULAR_CITIES.filter(c => 
    c.city.includes(citySearch) || c.country.includes(citySearch)
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-6" dir="rtl">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-primary-dark via-primary to-primary-dark text-cream rounded-3xl p-6 md:p-8 border border-gold/30 shadow-xl mb-6 relative overflow-hidden">
        <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-gold/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute right-0 top-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold/20 border border-gold/40 rounded-full text-gold text-xs font-bold mb-3">
              <Clock className="w-3.5 h-3.5" />
              <span>مواقيت الصلاة التلقائية حسب موقعك</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-amiri text-cream">
              إِنَّ الصَّلاَةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا
            </h2>
            <p className="text-xs sm:text-sm text-cream/80 mt-1 max-w-xl">
              تتبع مواقيت الصلاة بدقة لموقعك الجغرافي التلقائي مع العداد التنازلي التفاعلي ومواقيت قيام الليل.
            </p>
          </div>

          {/* Date Badges & Location Selector Button */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
            <div className="bg-black/30 border border-gold/30 rounded-2xl p-3 text-center sm:text-right">
              <div className="text-xs font-bold text-gold font-amiri">{dateHijri || 'جاري التحميل...'}</div>
              <div className="text-[11px] text-cream/80 mt-0.5">{dateGregorian || '---'}</div>
            </div>

            <button
              onClick={() => setCustomCityModal(true)}
              className="px-4 py-3 bg-gold hover:bg-amber-400 text-primary-dark rounded-2xl font-bold text-xs flex items-center gap-2 shadow-lg transition-all hover:scale-[1.02] cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-primary-dark" />
              <span>{location.city} {location.country ? `(${location.country})` : ''}</span>
              <RefreshCw className="w-3.5 h-3.5 opacity-70" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Prayer Times Body */}
      <div className="space-y-6">
        
        {/* Error / Notice Alert if geolocation fell back */}
        {errorMsg && (
          <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl p-4 text-xs font-bold flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
            <button
              onClick={() => requestUserLocation()}
              className="px-3 py-1 bg-amber-200 hover:bg-amber-300 rounded-xl text-amber-950 transition-colors text-[11px] shrink-0 cursor-pointer"
            >
              إعادة المحاولة (GPS)
            </button>
          </div>
        )}

        {/* Next Prayer Countdown Card */}
        {nextPrayerInfo && (
          <div className="bg-gradient-to-br from-primary-dark via-primary to-emerald-950 text-cream rounded-3xl p-6 sm:p-8 border border-gold/40 shadow-xl relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
              
              {/* Right side: Prayer label */}
              <div className="text-center md:text-right">
                <div className="text-xs text-gold font-bold mb-1 flex items-center justify-center md:justify-start gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>الصلاة القادمة</span>
                </div>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold font-amiri text-cream my-1">
                  صلاة {nextPrayerInfo.nextPrayer.label}
                </h3>
                <p className="text-xs text-cream/70">
                  رفع الأذان عند الساعة{' '}
                  <span className="font-mono text-gold font-bold text-sm dir-ltr inline-block">
                    {nextPrayerInfo.nextPrayer.date.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </p>
              </div>

              {/* Center: Live Countdown Clock */}
              <div className="bg-black/40 border border-gold/30 rounded-2xl p-4 sm:p-6 text-center min-w-[260px] shadow-inner">
                <div className="text-[11px] text-gold/90 font-bold mb-2">المتبقي حتى رفع الأذان</div>
                <div className="text-3xl sm:text-4xl font-extrabold font-mono tracking-wider text-amber-300 dir-ltr">
                  {nextPrayerInfo.formattedTime}
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-slate-800 rounded-full h-2 mt-4 overflow-hidden border border-gold/20">
                  <div
                    className="bg-gradient-to-r from-gold to-amber-300 h-full transition-all duration-1000"
                    style={{ width: `${nextPrayerInfo.progressPct}%` }}
                  ></div>
                </div>
              </div>

              {/* Left side: Quick Controls */}
              <div className="flex flex-col items-center md:items-end gap-2">
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all cursor-pointer ${
                    soundEnabled
                      ? 'bg-gold/20 text-gold border-gold/40 hover:bg-gold/30'
                      : 'bg-white/10 text-cream/60 border-white/20 hover:bg-white/20'
                  }`}
                >
                  {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  <span>{soundEnabled ? 'صوت التنبيه مفعّل' : 'التنبيه صامت'}</span>
                </button>

                <div className="text-[10px] text-cream/60 text-center md:text-left mt-1">
                  طريقة الحساب: {CALCULATION_METHODS.find(m => m.id === method)?.name}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Prayer Times Grid */}
        {loading ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm">
            <RefreshCw className="w-8 h-8 text-gold animate-spin mx-auto mb-3" />
            <p className="text-sm text-slate-600 font-bold">جاري تحديد موقعك وجلب مواقيت الصلاة الدقيقة...</p>
          </div>
        ) : prayerTimes ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {[
              { name: 'الفجر', key: 'Fajr', time: prayerTimes.Fajr, icon: Sunrise },
              { name: 'الشروق', key: 'Sunrise', time: prayerTimes.Sunrise, icon: Sun },
              { name: 'الظهر', key: 'Dhuhr', time: prayerTimes.Dhuhr, icon: Sun },
              { name: 'العصر', key: 'Asr', time: prayerTimes.Asr, icon: Sun },
              { name: 'المغرب', key: 'Maghrib', time: prayerTimes.Maghrib, icon: Sunset },
              { name: 'العشاء', key: 'Isha', time: prayerTimes.Isha, icon: Moon },
            ].map((p) => {
              const isNext = nextPrayerInfo?.nextPrayer.key === p.key;
              const IconComponent = p.icon;

              return (
                <div
                  key={p.key}
                  className={`rounded-2xl p-4 transition-all border text-center relative overflow-hidden ${
                    isNext
                      ? 'bg-gradient-to-b from-primary/10 to-emerald-900/20 border-gold shadow-md ring-2 ring-gold/50 scale-[1.03]'
                      : 'bg-white hover:bg-slate-50 border-slate-200'
                  }`}
                >
                  {isNext && (
                    <div className="absolute top-0 right-0 left-0 bg-gold text-primary-dark text-[10px] font-bold py-0.5 shadow-sm">
                      الصلاة القادمة
                    </div>
                  )}

                  <div className={`w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-2 text-primary ${isNext ? 'bg-gold/20 text-gold' : ''} ${p.key === 'Fajr' ? 'mt-2' : ''}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>

                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 mb-1">{p.name}</h4>
                  <div className="text-lg sm:text-xl font-extrabold font-mono text-primary dir-ltr">
                    {p.time}
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}

        {/* Midnight & Thirds Info Card */}
        {prayerTimes?.Midnight && (
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2 text-slate-700 font-bold">
              <Moon className="w-4 h-4 text-primary" />
              <span>أوقات قيام الليل والثلث الأخير:</span>
            </div>
            
            <div className="flex flex-wrap items-center gap-4 text-slate-600">
              <div>
                منتصف الليل: <span className="font-mono font-bold text-primary dir-ltr inline-block">{prayerTimes.Midnight}</span>
              </div>
              {prayerTimes.Lastthird && (
                <div>
                  بداية الثلث الأخير: <span className="font-mono font-bold text-gold dir-ltr inline-block">{prayerTimes.Lastthird}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Calculation Method Selector */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800 mb-3">
            <Sliders className="w-4 h-4 text-gold" />
            <span>طريقة حساب مواقيت الصلاة:</span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {CALCULATION_METHODS.map((m) => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`p-3 rounded-xl text-xs font-bold text-right transition-all flex items-center justify-between border cursor-pointer ${
                  method === m.id
                    ? 'bg-primary/10 border-primary text-primary shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>{m.name}</span>
                {method === m.id && <Check className="w-4 h-4 text-primary shrink-0" />}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* CUSTOM LOCATION MODAL */}
      <AnimatePresence>
        {customCityModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" dir="rtl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <div className="flex items-center gap-2 text-primary font-bold">
                  <MapPin className="w-5 h-5 text-gold" />
                  <span className="text-base">تغيير الموقع أو البحث عن مدينة</span>
                </div>
                <button
                  onClick={() => setCustomCityModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Auto GPS Detect Button */}
              <button
                onClick={() => {
                  requestUserLocation();
                  setCustomCityModal(false);
                }}
                className="w-full py-3 px-4 bg-primary hover:bg-primary-dark text-cream font-bold text-xs rounded-2xl flex items-center justify-center gap-2 shadow-md transition-all mb-4 cursor-pointer"
              >
                <Navigation className="w-4 h-4 text-gold" />
                <span>استخدام الموقع الجغرافي التلقائي (GPS)</span>
              </button>

              {/* Filter popular cities */}
              <div className="mb-4">
                <label className="block text-xs font-bold text-slate-700 mb-1">أو اختر من المدن الشهيرة:</label>
                <div className="relative mb-2">
                  <Search className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                  <input
                    type="text"
                    value={citySearch}
                    onChange={(e) => setCitySearch(e.target.value)}
                    placeholder="ابحث عن مدينة (مثل: دبي، القاهرة، الرياض)..."
                    className="w-full pr-9 pl-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto p-1 border border-slate-100 rounded-xl">
                  {filteredPopularCities.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setLocation({
                          city: c.city,
                          country: c.country,
                          latitude: c.lat,
                          longitude: c.lng,
                          isAuto: false
                        });
                        setCustomCityModal(false);
                      }}
                      className="p-2 bg-slate-50 hover:bg-primary/10 hover:text-primary rounded-xl text-xs text-right font-bold transition-all border border-slate-100 cursor-pointer"
                    >
                      <div className="text-slate-800">{c.city}</div>
                      <div className="text-[10px] text-slate-400">{c.country}</div>
                    </button>
                  ))}
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
