import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  BookOpen,
  Sun,
  Moon,
  Heart,
  RotateCcw,
  Check,
  CheckCircle2,
  Sparkles,
  Volume2,
  VolumeX,
  Search,
  Plus,
  Flame,
  Award,
  Sliders,
  Bookmark,
  Share2,
  Zap,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface AthkarItem {
  id: string;
  category: 'morning' | 'evening' | 'prayer' | 'sleep' | 'duas';
  text: string;
  count: number;
  virtue?: string; // الفضل
  reference?: string; // المصدر
}

const ATHKAR_DATA: AthkarItem[] = [
  // ==================== أذكار الصباح ====================
  {
    id: 'm1',
    category: 'morning',
    text: 'آيَةُ الْكُرْسِيِّ: {اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ لاَ تَأْخُذُهُ سِنَةٌ وَلاَ نَوْمٌ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلاَّ بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلاَ يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلاَّ بِمَا شَاء وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالأَرْضَ وَلاَ يَؤُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ}.',
    count: 1,
    virtue: 'من قالها حين يصبح أُجير من الجن حتى يمسي.',
    reference: 'رواه الحاكم وصححه الألباني'
  },
  {
    id: 'm2',
    category: 'morning',
    text: 'سُورَةُ الإِخْلاَصِ، وَسُورَةُ الْفَلَقِ، وَسُورَةُ النَّاسِ.',
    count: 3,
    virtue: 'تَكْفِيكَ مِنْ كُلِّ شَيْءٍ.',
    reference: 'رواه أبو داود والترمذي'
  },
  {
    id: 'm3',
    category: 'morning',
    text: 'أَصْبَحْنَا وَأَصْبَحَ المُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ لاَ إِلَهَ إِلاَّ اللَّهُ، وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.',
    count: 1,
    reference: 'رواه مسلم'
  },
  {
    id: 'm4',
    category: 'morning',
    text: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.',
    count: 1,
    reference: 'رواه الترمذي'
  },
  {
    id: 'm5',
    category: 'morning',
    text: 'اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ.',
    count: 1,
    virtue: 'سَيِّدُ الاِسْتِغْفَارِ، مَنْ قَالَهَا مُوقِنًا بِهَا فَمَاتَ مِنْ يَوْمِهِ دَخَلَ الْجَنَّةَ.',
    reference: 'رواه البخاري'
  },
  {
    id: 'm6',
    category: 'morning',
    text: 'اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلاَئِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لاَ إِلَهَ إِلاَّ أَنْتَ وَحْدَكَ لاَ شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.',
    count: 4,
    virtue: 'مَنْ قَالَهَا مَرَّةً أَعْتَقَ اللَّهُ رُبُعَهُ مِنَ النَّارِ، وَمَنْ قَالَهَا أَرْبَعًا أَعْتَقَهُ اللَّهُ كُلَّهُ.',
    reference: 'رواه أبو داود'
  },
  {
    id: 'm7',
    category: 'morning',
    text: 'اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لاَ شَرِيكَ لَهُ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.',
    count: 1,
    virtue: 'مَنْ قَالَهَا حِينَ يُصْبِحُ فَقَدْ أَدَّى شُكْرَ يَوْمِهِ.',
    reference: 'رواه أبو داود'
  },
  {
    id: 'm8',
    category: 'morning',
    text: 'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لاَ إِلَهَ إِلاَّ أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لاَ إِلَهَ إِلاَّ أَنْتَ.',
    count: 3,
    reference: 'رواه أبو داود وأحمد'
  },
  {
    id: 'm9',
    category: 'morning',
    text: 'حَسْبِيَ اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.',
    count: 7,
    virtue: 'مَنْ قَالَهَا حِينَ يُصْبِحُ وَحِينَ يُمْسِي كَفَاهُ اللَّهُ مَا أَهَمَّهُ مِنْ أَمْرِ الدُّنْيَا وَالآخِرَةِ.',
    reference: 'رواه ابن السني وصححه الألباني'
  },
  {
    id: 'm10',
    category: 'morning',
    text: 'بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.',
    count: 3,
    virtue: 'لَمْ يَضُرَّهُ شَيْءٌ فِي ذَلِكَ الْيَوْمِ.',
    reference: 'رواه أبو داود والترمذي'
  },
  {
    id: 'm11',
    category: 'morning',
    text: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالإِسْلاَمِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.',
    count: 3,
    virtue: 'كَانَ حَقًّا عَلَى اللَّهِ أَنْ يُرْضِيَهُ يَوْمَ الْقِيَامَةِ.',
    reference: 'رواه أحمد والترمذي'
  },
  {
    id: 'm12',
    category: 'morning',
    text: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.',
    count: 1,
    reference: 'رواه الحاكم وصححه الألباني'
  },
  {
    id: 'm13',
    category: 'morning',
    text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.',
    count: 3,
    reference: 'رواه مسلم'
  },
  {
    id: 'm14',
    category: 'morning',
    text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.',
    count: 100,
    virtue: 'حُطَّتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ، وَلَمْ يَأْتِ أَحَدٌ يَوْمَ الْقِيَامَةِ بِأَفْضَلَ مِمَّا جَاءَ بِهِ.',
    reference: 'رواه مسلم'
  },
  {
    id: 'm15',
    category: 'morning',
    text: 'لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
    count: 100,
    virtue: 'كَانَتْ لَهُ عَدْلَ عَشْرِ رِقَابٍ، وَكُتِبَتْ لَهُ مَائَةُ حَسَنَةٍ، وَمُحِيَتْ عَنْهُ مَائَةُ سَيِّئَةٍ.',
    reference: 'رواه البخاري ومسلم'
  },
  {
    id: 'm16',
    category: 'morning',
    text: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.',
    count: 100,
    reference: 'رواه البخاري ومسلم'
  },

  // ==================== أذكار المساء ====================
  {
    id: 'e1',
    category: 'evening',
    text: 'آيَةُ الْكُرْسِيِّ: {اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ...}.',
    count: 1,
    virtue: 'لَمْ يَزَلْ عَلَيْهِ مِنَ اللَّهِ حَافِظٌ وَلاَ يَقْرَبُهُ شَيْطَانٌ حَتَّى يُصْبِحَ.',
    reference: 'رواه البخاري'
  },
  {
    id: 'e2',
    category: 'evening',
    text: 'سُورَةُ الإِخْلاَصِ، وَسُورَةُ الْفَلَقِ، وَسُورَةُ النَّاسِ.',
    count: 3,
    virtue: 'تَكْفِيكَ مِنْ كُلِّ شَيْءٍ.',
    reference: 'رواه أبو داود والترمذي'
  },
  {
    id: 'e3',
    category: 'evening',
    text: 'أَمْسَيْنَا وَأَمْسَى المُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ لاَ إِلَهَ إِلاَّ اللَّهُ، وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا.',
    count: 1,
    reference: 'رواه مسلم'
  },
  {
    id: 'e4',
    category: 'evening',
    text: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ المَصِيرُ.',
    count: 1,
    reference: 'رواه الترمذي'
  },
  {
    id: 'e5',
    category: 'evening',
    text: 'اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ.',
    count: 1,
    virtue: 'سَيِّدُ الاِسْتِغْفَارِ، مَنْ قَالَهَا حِينَ يُمْسِي فَمَاتَ مِنْ لَيْلَتِهِ دَخَلَ الْجَنَّةَ.',
    reference: 'رواه البخاري'
  },
  {
    id: 'e6',
    category: 'evening',
    text: 'اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلاَئِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لاَ إِلَهَ إِلاَّ أَنْتَ وَحْدَكَ لاَ شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.',
    count: 4,
    reference: 'رواه أبو داود'
  },
  {
    id: 'e7',
    category: 'evening',
    text: 'اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لاَ شَرِيكَ لَهُ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.',
    count: 1,
    virtue: 'مَنْ قَالَهَا حِينَ يُمْسِي فَقَدْ أَدَّى شُكْرَ لَيْلَتِهِ.',
    reference: 'رواه أبو داود'
  },
  {
    id: 'e8',
    category: 'evening',
    text: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.',
    count: 3,
    virtue: 'مَنْ قَالَهَا لَمْ تَضُرَّهُ حُمَةٌ (سُمٌّ أَوْ أَذًى) فِي تِلْكَ اللَّيْلَةِ.',
    reference: 'رواه مسلم'
  },
  {
    id: 'e9',
    category: 'evening',
    text: 'بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.',
    count: 3,
    reference: 'رواه الترمذي وأبو داود'
  },
  {
    id: 'e10',
    category: 'evening',
    text: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالإِسْلاَمِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.',
    count: 3,
    reference: 'رواه أحمد والترمذي'
  },
  {
    id: 'e11',
    category: 'evening',
    text: 'حَسْبِيَ اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.',
    count: 7,
    reference: 'رواه ابن السني'
  },
  {
    id: 'e12',
    category: 'evening',
    text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.',
    count: 100,
    reference: 'رواه مسلم'
  },

  // ==================== أذكار بعد الصلاة ====================
  {
    id: 'p1',
    category: 'prayer',
    text: 'أَسْتَغْفِرُ اللَّهَ (ثَلاَثًا). اللَّهُمَّ أَنْتَ السَّلاَمُ وَمِنْكَ السَّلاَمُ، تَبَارَكْتَ يَا ذَا الْجَلاَلِ وَالإِكْرَامِ.',
    count: 1,
    reference: 'رواه مسلم'
  },
  {
    id: 'p2',
    category: 'prayer',
    text: 'لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لاَ مَانِعَ لِمَا أَعْطَيْتَ، وَلاَ مُعْطِيَ لِمَا مَنَعْتَ، وَلاَ يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ.',
    count: 1,
    reference: 'رواه البخاري ومسلم'
  },
  {
    id: 'p3',
    category: 'prayer',
    text: 'سُبْحَانَ اللَّهِ.',
    count: 33,
    reference: 'رواه مسلم'
  },
  {
    id: 'p4',
    category: 'prayer',
    text: 'الْحَمْدُ لِلَّهِ.',
    count: 33,
    reference: 'رواه مسلم'
  },
  {
    id: 'p5',
    category: 'prayer',
    text: 'اللَّهُ أَكْبَرُ.',
    count: 33,
    reference: 'رواه مسلم'
  },
  {
    id: 'p6',
    category: 'prayer',
    text: 'تَمَامُ الْمَائَةِ: لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
    count: 1,
    virtue: 'غُفِرَتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ.',
    reference: 'رواه مسلم'
  },
  {
    id: 'p7',
    category: 'prayer',
    text: 'آيَةُ الْكُرْسِيِّ: {اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ...}.',
    count: 1,
    virtue: 'مَنْ قَرَأَهَا دُبُرَ كُلِّ صَلاَةٍ لَمْ يَمْنَعْهُ مِنْ دُخُولِ الْجَنَّةِ إِلاَّ أَنْ يَمُوتَ.',
    reference: 'رواه النسائي وصححه الألباني'
  },

  // ==================== أذكار النوم ====================
  {
    id: 's1',
    category: 'sleep',
    text: 'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.',
    count: 1,
    reference: 'رواه البخاري ومسلم'
  },
  {
    id: 's2',
    category: 'sleep',
    text: 'سُبْحَانَ اللَّهِ (33)، وَالْحَمْدُ لِلَّهِ (33)، وَاللَّهُ أَكْبَرُ (34).',
    count: 1,
    virtue: 'تَسْبِيحُ فَاطِمَةَ عِنْدَ النَّوْمِ (خَيْرٌ لَكُمَا مِنْ خَادِمٍ).',
    reference: 'رواه البخاري ومسلم'
  },
  {
    id: 's3',
    category: 'sleep',
    text: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.',
    count: 3,
    reference: 'رواه أبو داود والترمذي'
  },
  {
    id: 's4',
    category: 'sleep',
    text: 'آيَةُ الْكُرْسِيِّ: {اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ...}.',
    count: 1,
    virtue: 'لَنْ يَزَالَ عَلَيْكَ مِنَ اللَّهِ حَافِظٌ وَلاَ يَقْرَبُكَ شَيْطَانٌ حَتَّى تُصْبِحَ.',
    reference: 'رواه البخاري'
  },
  {
    id: 's5',
    category: 'sleep',
    text: 'خَوَاتِيمُ سُورَةِ الْبَقَرَةِ: {آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ...}.',
    count: 1,
    virtue: 'مَنْ قَرَأَهُمَا فِي لَيْلَةٍ كَفَتَاهُ.',
    reference: 'رواه البخاري ومسلم'
  },
  {
    id: 's6',
    category: 'sleep',
    text: 'اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لاَ مَلْجَأَ وَلاَ مَنْجَا مِنْكَ إِلاَّ إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ.',
    count: 1,
    virtue: 'إِنْ مِتَّ مِنْ لَيْلَتِكَ مِتَّ عَلَى الْفِطْرَةِ.',
    reference: 'رواه البخاري ومسلم'
  },

  // ==================== أدعية قرآنية ومأثورة ====================
  {
    id: 'd1',
    category: 'duas',
    text: '{رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ}.',
    count: 1,
    reference: 'سورة البقرة - 201'
  },
  {
    id: 'd2',
    category: 'duas',
    text: '{رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي يَفْقَهُوا قَوْلِي}.',
    count: 1,
    reference: 'سورة طه - 25-28'
  },
  {
    id: 'd3',
    category: 'duas',
    text: '{لاَّ إِلَهَ إِلاَّ أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ}.',
    count: 1,
    virtue: 'دَعْوَةُ ذِي النُّونِ، لَمْ يَدْعُ بِهَا رَجُلٌ مُسْلِمٌ فِي شَيْءٍ قَطُّ إِلاَّ اسْتَجَابَ اللَّهُ لَهُ.',
    reference: 'سورة الأنبياء - 87 (رواه الترمذي)'
  },
  {
    id: 'd4',
    category: 'duas',
    text: '{رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا}.',
    count: 1,
    reference: 'سورة الفرقان - 74'
  }
];

const TASBEEH_PRESETS = [
  'سُبْحَانَ اللَّهِ',
  'الْحَمْدُ لِلَّهِ',
  'اللَّهُ أَكْبَرُ',
  'لاَ إِلَهَ إِلاَّ اللَّهُ',
  'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
  'لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ',
  'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ'
];

export const AthkarSection: React.FC<{
  onGoHome?: () => void;
}> = () => {
  const [activeCategory, setActiveCategory] = useState<'morning' | 'evening' | 'prayer' | 'sleep' | 'duas' | 'misbaha'>('morning');
  
  // Track remaining counts for each athkar item in local state
  const [countsState, setCountsState] = useState<{ [key: string]: number }>(() => {
    try {
      const saved = localStorage.getItem('quran_athkar_counts');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    const init: { [key: string]: number } = {};
    ATHKAR_DATA.forEach(item => {
      init[item.id] = item.count;
    });
    return init;
  });

  // Track user completed Athkar count today
  const [favorites, setFavorites] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Electronic Misbaha State
  const [misbahaPhrase, setMisbahaPhrase] = useState<string>(TASBEEH_PRESETS[0]);
  const [misbahaCount, setMisbahaCount] = useState<number>(0);
  const [misbahaTarget, setMisbahaTarget] = useState<number>(33);
  const [misbahaTotalToday, setMisbahaTotalToday] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('quran_misbaha_today');
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  // Save counts state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('quran_athkar_counts', JSON.stringify(countsState));
    } catch (e) {
      console.error(e);
    }
  }, [countsState]);

  // Handle click on athkar count button
  const handleDecrementCount = (id: string, initialCount: number) => {
    setCountsState(prev => {
      const current = prev[id] !== undefined ? prev[id] : initialCount;
      if (current <= 0) return prev;
      
      // Haptic vibration feedback if available
      if (navigator.vibrate) {
        navigator.vibrate(30);
      }

      return {
        ...prev,
        [id]: current - 1
      };
    });
  };

  // Reset category Athkar
  const handleResetCategory = (cat: string) => {
    setCountsState(prev => {
      const next = { ...prev };
      ATHKAR_DATA.filter(a => a.category === cat).forEach(item => {
        next[item.id] = item.count;
      });
      return next;
    });
  };

  // Misbaha Click
  const handleMisbahaClick = () => {
    if (navigator.vibrate) {
      navigator.vibrate(40);
    }
    setMisbahaCount(prev => {
      const next = prev + 1;
      setMisbahaTotalToday(t => {
        const newTotal = t + 1;
        localStorage.setItem('quran_misbaha_today', newTotal.toString());
        return newTotal;
      });
      return next;
    });
  };

  // Filtered Athkar for current active tab
  const filteredAthkar = useMemo(() => {
    return ATHKAR_DATA.filter(item => {
      const matchCat = item.category === activeCategory;
      const matchSearch = searchQuery
        ? item.text.includes(searchQuery) || (item.virtue && item.virtue.includes(searchQuery))
        : true;
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  // Compute category completion progress
  const categoryProgress = useMemo(() => {
    const catItems = ATHKAR_DATA.filter(a => a.category === activeCategory);
    if (catItems.length === 0) return 0;

    let totalRequired = 0;
    let totalCompleted = 0;

    catItems.forEach(item => {
      totalRequired += item.count;
      const remaining = countsState[item.id] !== undefined ? countsState[item.id] : item.count;
      totalCompleted += (item.count - remaining);
    });

    return Math.round((totalCompleted / totalRequired) * 100);
  }, [activeCategory, countsState]);

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-6" dir="rtl">
      
      {/* Banner Header */}
      <div className="bg-gradient-to-r from-primary-dark via-primary to-primary-dark text-cream rounded-3xl p-6 md:p-8 border border-gold/30 shadow-xl mb-6 relative overflow-hidden">
        <div className="absolute left-0 top-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold/20 border border-gold/40 rounded-full text-gold text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>الأذكار والأدعية والسبحة الإلكترونية</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-amiri text-cream">
              أَلا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ
            </h2>
            <p className="text-xs sm:text-sm text-cream/80 mt-1 max-w-xl">
              حافظ على أذكار الصباح والمساء، أدعية القرآن والسنة، واستفد من السبحة الإلكترونية للعدّ الميسّر.
            </p>
          </div>

          {/* Daily Misbaha Badge */}
          <div className="bg-black/30 border border-gold/30 rounded-2xl p-4 text-center shrink-0 min-w-[180px]">
            <div className="text-[11px] text-gold font-bold mb-1">إجمالي التسبيح اليوم</div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-amber-300">
              {misbahaTotalToday.toLocaleString('ar-SA')}
            </div>
            <div className="text-[10px] text-cream/70 mt-1">تسبيحة ومغفرة</div>
          </div>
        </div>
      </div>

      {/* Categories Navigation Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar mb-6 text-xs font-bold">
        {[
          { id: 'morning', label: 'أذكار الصباح', icon: Sun },
          { id: 'evening', label: 'أذكار المساء', icon: Moon },
          { id: 'prayer', label: 'بعد الصلاة', icon: BookOpen },
          { id: 'sleep', label: 'أذكار النوم', icon: Moon },
          { id: 'duas', label: 'أدعية قرآنية', icon: Heart },
          { id: 'misbaha', label: 'السبحة الإلكترونية', icon: Zap },
        ].map((cat) => {
          const IconComp = cat.icon;
          const isActive = activeCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-5 py-3 rounded-2xl transition-all flex items-center gap-2 shrink-0 cursor-pointer shadow-sm ${
                isActive
                  ? 'bg-primary text-cream border border-gold/40 shadow-md scale-[1.02]'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <IconComp className={`w-4 h-4 ${isActive ? 'text-gold' : 'text-primary'}`} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* ELECTRONIC MISBAHA TAB */}
      {activeCategory === 'misbaha' ? (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm text-center max-w-2xl mx-auto">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold/20 text-primary-dark rounded-full text-xs font-bold mb-4">
            <Zap className="w-4 h-4 text-gold" />
            <span>السبحة الإلكترونية الذكية</span>
          </div>

          {/* Select Phrase */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-slate-600 mb-2">اختر الذكر المفضل:</label>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {TASBEEH_PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setMisbahaPhrase(p);
                    setMisbahaCount(0);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold font-amiri transition-all cursor-pointer ${
                    misbahaPhrase === p
                      ? 'bg-primary text-cream shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Current Phrase Display */}
          <div className="text-2xl sm:text-3xl font-bold font-amiri text-primary my-4 min-h-[48px] flex items-center justify-center">
            "{misbahaPhrase}"
          </div>

          {/* Target Selector */}
          <div className="flex items-center justify-center gap-2 mb-8 text-xs font-bold text-slate-600">
            <span>الهدف:</span>
            {[33, 100, 500, 1000].map((t) => (
              <button
                key={t}
                onClick={() => setMisbahaTarget(t)}
                className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                  misbahaTarget === t
                    ? 'bg-gold text-primary-dark font-extrabold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* GIANT CLICKABLE MISBAHA BUTTON */}
          <div className="relative my-8">
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={handleMisbahaClick}
              className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-br from-primary-dark via-primary to-emerald-950 text-gold border-8 border-gold/40 shadow-2xl mx-auto flex flex-col items-center justify-center p-4 cursor-pointer active:shadow-inner"
            >
              <span className="text-5xl sm:text-6xl font-black font-mono tracking-widest text-cream">
                {misbahaCount}
              </span>
              <span className="text-xs text-gold/80 mt-2 font-bold">اضغط للتسبيح</span>
            </motion.button>
          </div>

          {/* Progress Bar & Reset */}
          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-1">
              <span>التقدم: {misbahaCount} / {misbahaTarget}</span>
              <span>{Math.min(100, Math.round((misbahaCount / misbahaTarget) * 100))}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200 mb-6">
              <div
                className="bg-gold h-full transition-all duration-300"
                style={{ width: `${Math.min(100, (misbahaCount / misbahaTarget) * 100)}%` }}
              ></div>
            </div>

            <button
              onClick={() => setMisbahaCount(0)}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center justify-center gap-2 mx-auto transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>إعادة الضبط</span>
            </button>
          </div>

        </div>
      ) : (
        /* ATHKAR LIST TAB */
        <div className="space-y-4">
          
          {/* Header Controls: Search & Category Reset */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث في الأذكار والأدعية..."
                className="w-full pr-9 pl-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Category Progress & Reset */}
            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <div className="text-xs font-bold text-slate-600">
                إنجاز الأذكار: <span className="text-primary font-bold">{categoryProgress}%</span>
              </div>

              <button
                onClick={() => handleResetCategory(activeCategory)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                title="إعادة التكرارات للأصل"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>إعادة ضبط</span>
              </button>
            </div>
          </div>

          {/* Athkar Cards List */}
          <div className="grid grid-cols-1 gap-4">
            {filteredAthkar.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500 text-sm">
                لا توجد أذكار تطابق هذا البحث.
              </div>
            ) : (
              filteredAthkar.map((item) => {
                const remaining = countsState[item.id] !== undefined ? countsState[item.id] : item.count;
                const isCompleted = remaining === 0;

                return (
                  <div
                    key={item.id}
                    className={`bg-white rounded-2xl p-5 sm:p-6 border transition-all shadow-sm ${
                      isCompleted
                        ? 'bg-emerald-50/50 border-emerald-300 opacity-80'
                        : 'border-slate-200 hover:border-gold/50'
                    }`}
                  >
                    {/* Top Row: Reference & Status */}
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                      <span className="font-bold text-gold">{item.reference || 'أذكار مسنونة'}</span>
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold text-[10px]">
                          <CheckCircle2 className="w-3 h-3" /> تم الاكمال
                        </span>
                      )}
                    </div>

                    {/* Main Dhikr Text */}
                    <p className="text-base sm:text-lg md:text-xl font-bold font-amiri text-slate-800 leading-relaxed mb-4">
                      {item.text}
                    </p>

                    {/* Virtue / Explanation if present */}
                    {item.virtue && (
                      <div className="bg-amber-50/70 border border-amber-200/60 rounded-xl p-3 text-xs text-amber-900 mb-4 flex items-start gap-2">
                        <Info className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                        <span>{item.virtue}</span>
                      </div>
                    )}

                    {/* Bottom Action: Decrement Counter Button */}
                    <div className="flex items-center justify-between border-t border-slate-100 pt-3 mt-2">
                      <div className="text-xs text-slate-500 font-bold">
                        التكرار المطلوب: <span className="font-mono text-primary font-bold">{item.count}</span>
                      </div>

                      <button
                        onClick={() => handleDecrementCount(item.id, item.count)}
                        disabled={isCompleted}
                        className={`px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer shadow-sm ${
                          isCompleted
                            ? 'bg-emerald-600 text-white cursor-default'
                            : 'bg-primary hover:bg-primary-dark text-cream active:scale-95'
                        }`}
                      >
                        {isCompleted ? (
                          <>
                            <Check className="w-4 h-4 text-white" />
                            <span>مكتمل</span>
                          </>
                        ) : (
                          <>
                            <span>المتبقي:</span>
                            <span className="font-mono text-gold font-extrabold text-base">{remaining}</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                );
              })
            )}
          </div>

        </div>
      )}

    </div>
  );
};
