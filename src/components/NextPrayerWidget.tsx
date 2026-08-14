import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Clock, MapPin, Sparkles, ChevronLeft, Volume2, Sun, Moon, Sunrise, Sunset, BookOpen, BookMarked } from 'lucide-react';

interface NextPrayerWidgetProps {
  onOpenPrayerSection: () => void;
  onOpenAthkarSection: () => void;
  onOpenReaderSection: () => void;
}

export const NextPrayerWidget: React.FC<NextPrayerWidgetProps> = ({ 
  onOpenPrayerSection, 
  onOpenAthkarSection, 
  onOpenReaderSection 
}) => {
  const [locationName, setLocationName] = useState<string>('جاري تحديد موقعك...');
  const [coords, setCoords] = useState<{ lat: number; lng: number }>({ lat: 21.3891, lng: 39.8579 });
  const [prayerTimes, setPrayerTimes] = useState<any>(null);
  const [now, setNow] = useState<Date>(new Date());

  // Live timer tick
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Request location
  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocationName('مكة المكرمة');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setCoords({ lat, lng });

        try {
          const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=ar`);
          const data = await res.json();
          const city = data.city || data.locality || data.principalSubdivision || 'موقعي الحالي';
          const country = data.countryName || '';
          setLocationName(`${city}${country ? ' - ' + country : ''}`);
        } catch {
          setLocationName('موقعي الحالي');
        }
      },
      () => {
        setLocationName('مكة المكرمة');
      },
      { timeout: 8000 }
    );
  }, []);

  useEffect(() => {
    requestLocation();
  }, [requestLocation]);

  // Fetch Prayer Times
  useEffect(() => {
    let isCancelled = false;
    async function fetchTimes() {
      // Default fallback prayer times
      const fallbackTimes = {
        Fajr: '04:30',
        Sunrise: '05:50',
        Dhuhr: '12:15',
        Asr: '15:45',
        Maghrib: '18:40',
        Isha: '20:10'
      };

      try {
        const ts = Math.floor(Date.now() / 1000);
        const res = await fetch(`https://api.aladhan.com/v1/timings/${ts}?latitude=${coords.lat}&longitude=${coords.lng}&method=4`);
        const json = await res.json();
        if (!isCancelled && json.code === 200 && json.data) {
          const t = json.data.timings;
          setPrayerTimes({
            Fajr: t.Fajr.split(' ')[0],
            Sunrise: t.Sunrise.split(' ')[0],
            Dhuhr: t.Dhuhr.split(' ')[0],
            Asr: t.Asr.split(' ')[0],
            Maghrib: t.Maghrib.split(' ')[0],
            Isha: t.Isha.split(' ')[0]
          });
        } else if (!isCancelled) {
          setPrayerTimes(fallbackTimes);
        }
      } catch (e) {
        if (!isCancelled) {
          setPrayerTimes(fallbackTimes);
        }
      }
    }
    fetchTimes();
    return () => { isCancelled = true; };
  }, [coords.lat, coords.lng]);

  // Calculate Next Prayer
  const nextInfo = useMemo(() => {
    if (!prayerTimes) return null;

    const parseToToday = (timeStr: string) => {
      const [h, m] = timeStr.split(':').map(Number);
      const d = new Date(now);
      d.setHours(h, m, 0, 0);
      return d;
    };

    const list = [
      { key: 'Fajr', label: 'الفجر', date: parseToToday(prayerTimes.Fajr), icon: Sunrise },
      { key: 'Sunrise', label: 'الشروق', date: parseToToday(prayerTimes.Sunrise), icon: Sun },
      { key: 'Dhuhr', label: 'الظهر', date: parseToToday(prayerTimes.Dhuhr), icon: Sun },
      { key: 'Asr', label: 'العصر', date: parseToToday(prayerTimes.Asr), icon: Sun },
      { key: 'Maghrib', label: 'المغرب', date: parseToToday(prayerTimes.Maghrib), icon: Sunset },
      { key: 'Isha', label: 'العشاء', date: parseToToday(prayerTimes.Isha), icon: Moon },
    ];

    let next = list.find(item => item.date.getTime() > now.getTime());
    if (!next) {
      const tomorrowFajr = parseToToday(prayerTimes.Fajr);
      tomorrowFajr.setDate(tomorrowFajr.getDate() + 1);
      next = { key: 'Fajr', label: 'الفجر (غداً)', date: tomorrowFajr, icon: Sunrise };
    }

    const diffMs = next.date.getTime() - now.getTime();
    const totalSecs = Math.floor(diffMs / 1000);
    const hours = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;

    const formattedTime = `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const timeFormatted12h = next.date.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

    return {
      label: next.label,
      formattedTime,
      timeFormatted12h,
      icon: next.icon
    };
  }, [prayerTimes, now]);

  if (!nextInfo) {
    return null;
  }

  const IconComp = nextInfo.icon;

  return (
    <div className="bg-gradient-to-r from-primary-dark via-primary to-emerald-950 text-cream rounded-3xl p-3.5 sm:p-5 border border-gold/30 shadow-md relative overflow-hidden mb-6" dir="rtl">
      <div className="absolute left-0 bottom-0 w-32 h-32 bg-gold/10 rounded-full blur-xl pointer-events-none"></div>

      <div className="relative z-10 flex flex-col gap-3.5">
        
        {/* Top row: Next prayer details & Countdown */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          
          <div className="flex items-center gap-2.5 text-right">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gold/20 border border-gold/40 flex items-center justify-center text-gold shrink-0">
              <IconComp className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-gold font-bold flex-wrap">
                <Sparkles className="w-3 h-3" />
                <span>الصلاة القادمة</span>
                <span className="text-cream/50">•</span>
                <span className="flex items-center gap-1 text-cream/80 font-normal">
                  <MapPin className="w-3 h-3 text-gold/80" />
                  <span className="truncate max-w-[120px] sm:max-w-[180px]">{locationName}</span>
                </span>
              </div>

              <div className="text-base sm:text-xl font-bold font-amiri text-cream mt-0.5">
                صلاة {nextInfo.label} <span className="text-xs font-mono text-gold/90 mr-1 dir-ltr inline-block">({nextInfo.timeFormatted12h})</span>
              </div>
            </div>
          </div>

          {/* Live Countdown Badge */}
          <div className="bg-black/35 border border-gold/25 rounded-2xl px-3 py-1 text-center w-full sm:w-auto flex sm:flex-col items-center justify-between sm:justify-center">
            <div className="text-[10px] text-gold/80 font-bold">متبقي للأذان</div>
            <div className="text-sm sm:text-lg font-mono font-extrabold text-amber-300 dir-ltr tracking-wider">
              {nextInfo.formattedTime}
            </div>
          </div>

        </div>

        {/* Bottom row: Action Buttons Group (Optimized for Mobile) */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 pt-2 border-t border-gold/20">
          <button
            onClick={onOpenReaderSection}
            className="px-2 sm:px-3.5 py-2 bg-gold hover:bg-amber-400 text-primary-dark rounded-xl font-bold text-[11px] sm:text-xs flex items-center justify-center gap-1 shadow-sm transition-all hover:scale-[1.02] cursor-pointer"
            title="قراءة القرآن الكريم"
          >
            <BookOpen className="w-3.5 h-3.5 text-primary-dark shrink-0" />
            <span className="truncate">المصحف</span>
          </button>

          <button
            onClick={onOpenAthkarSection}
            className="px-2 sm:px-3.5 py-2 bg-gold hover:bg-amber-400 text-primary-dark rounded-xl font-bold text-[11px] sm:text-xs flex items-center justify-center gap-1 shadow-sm transition-all hover:scale-[1.02] cursor-pointer"
            title="حصن المسلم والأذكار"
          >
            <BookMarked className="w-3.5 h-3.5 text-primary-dark shrink-0" />
            <span className="truncate">الأذكار</span>
          </button>

          <button
            onClick={onOpenPrayerSection}
            className="px-2 sm:px-3.5 py-2 bg-gold hover:bg-amber-400 text-primary-dark rounded-xl font-bold text-[11px] sm:text-xs flex items-center justify-center gap-1 shadow-sm transition-all hover:scale-[1.02] cursor-pointer"
            title="أوقات الصلاة"
          >
            <Clock className="w-3.5 h-3.5 text-primary-dark shrink-0" />
            <span className="truncate">المواقيت</span>
          </button>
        </div>

      </div>
    </div>
  );
};
