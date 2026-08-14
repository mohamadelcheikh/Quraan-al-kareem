import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Play, 
  ChevronUp, 
  ChevronDown, 
  ListPlus, 
  Check, 
  X, 
  Search, 
  Sparkles, 
  FolderPlus, 
  Edit3,
  BookOpen,
  ListOrdered,
  Shuffle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Surah, SURAHS } from '../data/surahs';

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  createdAt: number;
  surahIds: number[];
}

interface PlaylistManagerProps {
  playlists: Playlist[];
  onCreatePlaylist: (name: string, description?: string) => void;
  onUpdatePlaylist: (updatedPlaylist: Playlist) => void;
  onDeletePlaylist: (playlistId: string) => void;
  onPlayPlaylist: (playlist: Playlist, startIndex?: number) => void;
  onSelectSurah: (surah: Surah) => void;
  activePlaylistId?: string;
  activeSurahId?: number;
}

export const PlaylistManager: React.FC<PlaylistManagerProps> = ({
  playlists,
  onCreatePlaylist,
  onUpdatePlaylist,
  onDeletePlaylist,
  onPlayPlaylist,
  onSelectSurah,
  activePlaylistId,
  activeSurahId
}) => {
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [newPlaylistName, setNewPlaylistName] = useState<string>('');
  const [newPlaylistDesc, setNewPlaylistDesc] = useState<string>('');
  
  // Search state inside Playlist Detail (to add surahs)
  const [showAddSurahModal, setShowAddSurahModal] = useState<boolean>(false);
  const [addSurahSearch, setAddSurahSearch] = useState<string>('');

  // Currently opened playlist detail
  const currentPlaylist = playlists.find(p => p.id === selectedPlaylistId);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) return;
    onCreatePlaylist(newPlaylistName.trim(), newPlaylistDesc.trim());
    setNewPlaylistName('');
    setNewPlaylistDesc('');
    setIsCreating(false);
  };

  // Reordering functions
  const moveSurahUp = (playlist: Playlist, index: number) => {
    if (index <= 0) return;
    const newSurahIds = [...playlist.surahIds];
    const temp = newSurahIds[index];
    newSurahIds[index] = newSurahIds[index - 1];
    newSurahIds[index - 1] = temp;
    onUpdatePlaylist({ ...playlist, surahIds: newSurahIds });
  };

  const moveSurahDown = (playlist: Playlist, index: number) => {
    if (index >= playlist.surahIds.length - 1) return;
    const newSurahIds = [...playlist.surahIds];
    const temp = newSurahIds[index];
    newSurahIds[index] = newSurahIds[index + 1];
    newSurahIds[index + 1] = temp;
    onUpdatePlaylist({ ...playlist, surahIds: newSurahIds });
  };

  const removeSurahFromPlaylist = (playlist: Playlist, surahId: number) => {
    const newSurahIds = playlist.surahIds.filter(id => id !== surahId);
    onUpdatePlaylist({ ...playlist, surahIds: newSurahIds });
  };

  const addSurahToPlaylist = (playlist: Playlist, surahId: number) => {
    if (playlist.surahIds.includes(surahId)) return;
    onUpdatePlaylist({ ...playlist, surahIds: [...playlist.surahIds, surahId] });
  };

  return (
    <div className="space-y-6" dir="rtl">
      
      {/* Top Header & Create Button */}
      <div className="bg-white p-5 md:p-6 rounded-3xl border border-gold/20 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-right">
          <div className="flex items-center gap-2">
            <h2 className="text-xl md:text-2xl font-bold font-amiri text-primary-dark">قوائم التشغيل المخصصة (Playlists)</h2>
            <span className="bg-gold/15 text-amber-900 font-bold text-xs px-2.5 py-0.5 rounded-full border border-gold/30">
              {playlists.length} قائمة
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            أنشئ قوائم من السور المفضلة لديك (مثل ورد الصباح، سورة الكهف والجمعة، سور القيامة) وقُم برتيب وتنسيق السور حسب رغبتك.
          </p>
        </div>

        <button
          onClick={() => setIsCreating(true)}
          className="w-full sm:w-auto px-5 py-2.5 bg-primary hover:bg-gold hover:text-primary text-cream font-bold text-xs sm:text-sm rounded-2xl flex items-center justify-center gap-2 shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0"
          id="create-new-playlist-btn"
        >
          <FolderPlus className="w-4 h-4" />
          <span>إنشاء قائمة جديدة</span>
        </button>
      </div>

      {/* Modal: Create New Playlist */}
      <AnimatePresence>
        {isCreating && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full border border-gold/30 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-gold/15 text-gold flex items-center justify-center font-bold">
                    <FolderPlus className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-primary-dark font-amiri">إنشاء قائمة تشغيل جديدة</h3>
                </div>
                <button 
                  onClick={() => setIsCreating(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">اسم القائمة *</label>
                  <input
                    type="text"
                    required
                    value={newPlaylistName}
                    onChange={(e) => setNewPlaylistName(e.target.value)}
                    placeholder="مثال: ورد الجمعة المباركة، سور الحفظ والتدبر..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-inner"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">وصف القائمة (اختياري)</label>
                  <textarea
                    value={newPlaylistDesc}
                    onChange={(e) => setNewPlaylistDesc(e.target.value)}
                    placeholder="مثال: القائمة الخاصة بتلاوات الصباح وسورة الكهف..."
                    rows={3}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-inner resize-none"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-primary hover:bg-gold hover:text-primary text-cream font-bold text-xs rounded-xl shadow transition-colors cursor-pointer"
                  >
                    إنشاء وحفظ
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsCreating(false)}
                    className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs rounded-xl transition-colors cursor-pointer"
                  >
                    إلغاء
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Playlists Grid OR Detailed Playlist View */}
      {!selectedPlaylistId ? (
        /* Grid of All Playlists */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {playlists.map((playlist) => {
            const playlistSurahs = playlist.surahIds
              .map(id => SURAHS.find(s => s.id === id))
              .filter((s): s is Surah => Boolean(s));
            
            const totalVerses = playlistSurahs.reduce((sum, s) => sum + s.verses, 0);
            const isPlayingThisPlaylist = activePlaylistId === playlist.id;

            return (
              <motion.div
                key={playlist.id}
                whileHover={{ y: -4 }}
                className={`bg-white rounded-3xl border p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${
                  isPlayingThisPlaylist ? 'border-gold ring-2 ring-gold/20 bg-amber-50/20' : 'border-gold/20'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary-dark to-primary text-gold flex items-center justify-center font-bold shadow-md shrink-0">
                        <ListOrdered className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-base font-amiri text-primary-dark leading-snug">{playlist.name}</h3>
                        <p className="text-[11px] text-slate-400">
                          {playlistSurahs.length} سور • {totalVerses} آية
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => onDeletePlaylist(playlist.id)}
                      className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                      title="حذف القائمة"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {playlist.description && (
                    <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      {playlist.description}
                    </p>
                  )}

                  {/* List preview of top 3 surahs */}
                  <div className="space-y-1.5 mb-5">
                    {playlistSurahs.slice(0, 3).map((surah, idx) => (
                      <div key={surah.id} className="flex items-center justify-between text-xs text-slate-600 bg-slate-50/70 px-3 py-1.5 rounded-lg border border-slate-100">
                        <span className="font-medium text-slate-700 font-amiri">{idx + 1}. سورة {surah.name}</span>
                        <span className="text-[10px] text-slate-400">{surah.verses} آية</span>
                      </div>
                    ))}
                    {playlistSurahs.length > 3 && (
                      <div className="text-[11px] text-slate-400 text-center pt-0.5">
                        + {playlistSurahs.length - 3} سور إضافية في القائمة
                      </div>
                    )}
                    {playlistSurahs.length === 0 && (
                      <div className="text-xs text-slate-400 text-center py-3 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                        لا توجد سور في هذه القائمة بعد
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                  <button
                    disabled={playlistSurahs.length === 0}
                    onClick={() => onPlayPlaylist(playlist, 0)}
                    className="flex-1 py-2.5 px-3 bg-primary hover:bg-gold hover:text-primary text-cream font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>تشغيل القائمة</span>
                  </button>

                  <button
                    onClick={() => setSelectedPlaylistId(playlist.id)}
                    className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    title="تعديل وترتيب السور"
                  >
                    <ListOrdered className="w-4 h-4 text-gold" />
                    <span>ترتيب السور ({playlistSurahs.length})</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* Detailed Playlist Editor & Reordering View */
        currentPlaylist && (
          <div className="bg-white rounded-3xl border border-gold/20 p-5 md:p-8 shadow-sm space-y-6">
            
            {/* Header / Back */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedPlaylistId(null)}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  ← العودة لكافة القوائم
                </button>

                <div>
                  <h3 className="font-bold text-xl md:text-2xl font-amiri text-primary-dark">{currentPlaylist.name}</h3>
                  <p className="text-xs text-slate-500">
                    {currentPlaylist.surahIds.length} سور • يمكنك إعادة ترتيب التسلسل باستخدام أسهم التحكم للأعلى والأسفل
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowAddSurahModal(true)}
                  className="px-4 py-2.5 bg-gold/20 hover:bg-gold/30 text-amber-900 border border-gold/40 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة سور جديدة</span>
                </button>

                <button
                  disabled={currentPlaylist.surahIds.length === 0}
                  onClick={() => onPlayPlaylist(currentPlaylist, 0)}
                  className="px-5 py-2.5 bg-primary hover:bg-gold hover:text-primary text-cream text-xs font-bold rounded-xl flex items-center gap-2 transition-colors cursor-pointer shadow-sm disabled:opacity-50"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>تشغيل الكل</span>
                </button>
              </div>
            </div>

            {/* List of Surahs in Playlist with REORDER controls */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 px-3">
                <span>ترتيب السور في القائمة (استخدم الأسهم للترتيب):</span>
                <span>العدد: {currentPlaylist.surahIds.length}</span>
              </div>

              {currentPlaylist.surahIds.map((surahId, index) => {
                const surah = SURAHS.find(s => s.id === surahId);
                if (!surah) return null;
                const isCurrentlyPlaying = activeSurahId === surah.id;

                return (
                  <motion.div
                    key={surah.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-center justify-between p-3.5 sm:p-4 rounded-2xl border transition-all ${
                      isCurrentlyPlaying 
                        ? 'bg-amber-500/10 border-gold ring-1 ring-gold/30' 
                        : 'bg-slate-50 hover:bg-slate-100/80 border-slate-200'
                    }`}
                  >
                    {/* Left info */}
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary font-bold text-xs flex items-center justify-center shrink-0">
                        #{index + 1}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-base font-amiri text-slate-800">سورة {surah.name}</h4>
                          <span className={`text-[10px] px-2 py-0.2 rounded-full font-semibold ${
                            surah.type === 'Meccan' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            {surah.type === 'Meccan' ? 'مكية' : 'مدنية'}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400">
                          {surah.verses} آية • {surah.englishName} ({surah.englishMeaning})
                        </p>
                      </div>
                    </div>

                    {/* Right Action & Reorder Buttons */}
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      
                      {/* Play single surah */}
                      <button
                        onClick={() => onPlayPlaylist(currentPlaylist, index)}
                        className="p-2 text-primary hover:bg-primary/10 rounded-xl transition-colors cursor-pointer"
                        title="تشغيل هذه السورة"
                      >
                        <Play className="w-4 h-4 fill-current" />
                      </button>

                      {/* Move Up */}
                      <button
                        disabled={index === 0}
                        onClick={() => moveSurahUp(currentPlaylist, index)}
                        className="p-2 text-slate-600 hover:text-primary bg-white hover:bg-slate-200 rounded-xl border border-slate-200 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                        title="نقل السورة للأعلى (ترتيب سابق)"
                      >
                        <ChevronUp className="w-4 h-4" />
                      </button>

                      {/* Move Down */}
                      <button
                        disabled={index === currentPlaylist.surahIds.length - 1}
                        onClick={() => moveSurahDown(currentPlaylist, index)}
                        className="p-2 text-slate-600 hover:text-primary bg-white hover:bg-slate-200 rounded-xl border border-slate-200 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                        title="نقل السورة للأسفل (ترتيب تالي)"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </button>

                      {/* Remove Surah */}
                      <button
                        onClick={() => removeSurahFromPlaylist(currentPlaylist, surah.id)}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                        title="حذف السورة من القائمة"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}

              {currentPlaylist.surahIds.length === 0 && (
                <div className="text-center py-10 bg-slate-50 rounded-3xl border border-dashed border-slate-200 space-y-3">
                  <p className="text-sm font-bold text-slate-600 font-amiri">هذه القائمة فارغة حالياً</p>
                  <button
                    onClick={() => setShowAddSurahModal(true)}
                    className="px-5 py-2.5 bg-gold text-primary font-bold text-xs rounded-xl shadow-sm hover:scale-105 transition-all cursor-pointer"
                  >
                    + إضافة سور للقائمة الآن
                  </button>
                </div>
              )}
            </div>
          </div>
        )
      )}

      {/* Modal: Add Surah to Playlist */}
      <AnimatePresence>
        {showAddSurahModal && currentPlaylist && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 max-w-lg w-full border border-gold/30 shadow-2xl space-y-4 max-h-[85vh] flex flex-col"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-lg text-primary-dark font-amiri">
                  إضافة سور إلى قائمة ({currentPlaylist.name})
                </h3>
                <button 
                  onClick={() => setShowAddSurahModal(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                <input
                  type="text"
                  value={addSurahSearch}
                  onChange={(e) => setAddSurahSearch(e.target.value)}
                  placeholder="ابحث عن اسم السورة للبرمجة والإضافة..."
                  className="w-full pr-9 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-primary shadow-inner"
                />
              </div>

              {/* Surahs selection list */}
              <div className="overflow-y-auto flex-1 space-y-2 pr-1 divide-y divide-slate-100">
                {SURAHS.filter(s => {
                  const q = addSurahSearch.toLowerCase().trim();
                  if (!q) return true;
                  return s.name.includes(q) || s.englishName.toLowerCase().includes(q) || s.id.toString() === q;
                }).map(surah => {
                  const isInPlaylist = currentPlaylist.surahIds.includes(surah.id);

                  return (
                    <div 
                      key={surah.id}
                      className="flex items-center justify-between py-2.5 px-2 hover:bg-slate-50 rounded-xl transition-colors"
                    >
                      <div>
                        <span className="font-bold text-sm font-amiri text-slate-800 ml-2">{surah.id}. سورة {surah.name}</span>
                        <span className="text-[10px] text-slate-400">{surah.verses} آية</span>
                      </div>

                      {isInPlaylist ? (
                        <button
                          onClick={() => removeSurahFromPlaylist(currentPlaylist, surah.id)}
                          className="px-3 py-1 bg-red-50 text-red-600 font-bold text-xs rounded-lg hover:bg-red-100 transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>مضافة (حذف)</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => addSurahToPlaylist(currentPlaylist, surah.id)}
                          className="px-3 py-1 bg-primary text-cream font-bold text-xs rounded-lg hover:bg-gold hover:text-primary transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>إضافة</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-100 text-left">
                <button
                  onClick={() => setShowAddSurahModal(false)}
                  className="px-5 py-2 bg-primary text-cream font-bold text-xs rounded-xl hover:bg-gold hover:text-primary transition-colors cursor-pointer"
                >
                  تم الانتهاء
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
