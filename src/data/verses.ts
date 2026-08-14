export interface QuranVerse {
  arabic: string;
  english: string;
  reference: string;
}

export const QURANIC_VERSES: QuranVerse[] = [
  // Surah Al-Fatiha
  { arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", english: "In the name of Allah, the Entirely Merciful, the Especially Merciful.", reference: "سورة الفاتحة [1:1]" },
  { arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", english: "All praise is due to Allah, Lord of the worlds.", reference: "سورة الفاتحة [1:2]" },
  { arabic: "الرَّحْمَٰنِ الرَّحِيمِ", english: "The Entirely Merciful, the Especially Merciful.", reference: "سورة الفاتحة [1:3]" },
  { arabic: "مَالِكِ يَوْمِ الدِّينِ", english: "Sovereign of the Day of Recompense.", reference: "سورة الفاتحة [1:4]" },
  { arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", english: "It is You we worship and You we ask for help.", reference: "سورة الفاتحة [1:5]" },
  { arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", english: "Guide us to the straight path.", reference: "سورة الفاتحة [1:6]" },

  // Surah Al-Baqarah
  { arabic: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ", english: "This is the Book about which there is no doubt, a guidance for those conscious of Allah.", reference: "سورة البقرة [2:2]" },
  { arabic: "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ", english: "Who believe in the unseen, establish prayer, and spend out of what We have provided for them.", reference: "سورة البقرة [2:3]" },
  { arabic: "وَإِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ ۖ لَّا إِلَٰهَ إِلَّا هُوَ الرَّحْمَٰنُ الرَّحِيمُ", english: "And your god is one God. There is no deity except Him, the Entirely Merciful, the Especially Merciful.", reference: "سورة البقرة [2:163]" },
  { arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ", english: "So remember Me; I will remember you. And be grateful to Me and do not deny Me.", reference: "سورة البقرة [2:152]" },
  { arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", english: "O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient.", reference: "سورة البقرة [2:153]" },
  { arabic: "وَبَشِّرِ الصَّابِرِينَ الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ", english: "And give good tidings to the patient, Who, when disaster strikes them, say, 'Indeed we belong to Allah, and indeed to Him we will return.'", reference: "سورة البقرة [2:155-156]" },
  { arabic: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ", english: "And when My servants ask you concerning Me, indeed I am near. I respond to the invocation of the supplicant when he calls upon Me.", reference: "سورة البقرة [2:186]" },
  { arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", english: "Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the punishment of the Fire.", reference: "سورة البقرة [2:201]" },
  { arabic: "كُتِبَ عَلَيْكُمُ الْقِتَالُ وَهُوَ كُرْهٌ لَّكُمْ ۖ وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ", english: "Perhaps you hate a thing and it is good for you; and perhaps you love a thing and it is bad for you. And Allah Knows, while you know not.", reference: "سورة البقرة [2:216]" },
  { arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ", english: "Allah - there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep.", reference: "سورة البقرة [2:255]" },
  { arabic: "لَّا إِكْرَاهَ فِي الدِّينِ ۖ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ", english: "There shall be no compulsion in acceptance of the religion. The right course has become clear from the wrong.", reference: "سورة البقرة [2:256]" },
  { arabic: "اللَّهُ وَلِيُّ الَّذِينَ آمَنُوا يُخْرِجُهُم مِّنَ الظُّلُمَاتِ إِلَى النُّورِ", english: "Allah is the Ally of those who believe. He brings them out from darknesses into the light.", reference: "سورة البقرة [2:257]" },
  { arabic: "مَّثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنْبُلَةٍ مِّائَةُ حَبَّةٍ", english: "The example of those who spend their wealth in the way of Allah is like a seed of grain which grows seven spikes; in each spike is a hundred grains.", reference: "سورة البقرة [2:261]" },
  { arabic: "الشَّيْطَانُ يَعِدُكُمُ الْفَقْرَ وَيَأْمُرُكُم بِالْفَحْشَاءِ ۖ وَاللَّهُ يَعِدُكُم مَّغْفِرَةً مِّنْهُ وَفَضْلًا", english: "Satan threatens you with poverty and orders you to immorality, while Allah promises you forgiveness from Him and bounty.", reference: "سورة البقرة [2:268]" },
  { arabic: "يُؤْتِي الْحِكْمَةَ مَن يَشَاءُ ۚ وَمَن يُؤْتَ الْحِكْمَةَ فَقَدْ أُوتِيَ خَيْرًا كَثِيرًا", english: "He gives wisdom to whom He wills, and whoever has been given wisdom has certainly been given much good.", reference: "سورة البقرة [2:269]" },
  { arabic: "لَّلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ", english: "To Allah belongs whatever is in the heavens and whatever is in the earth.", reference: "سورة البقرة [2:284]" },
  { arabic: "آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ", english: "The Messenger has believed in what was revealed to him from his Lord, and so have the believers.", reference: "سورة البقرة [2:285]" },
  { arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا", english: "Allah does not charge a soul except with that within its capacity.", reference: "سورة البقرة [2:286]" },
  { arabic: "رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا", english: "Our Lord, do not impose blame upon us if we have forgotten or erred.", reference: "سورة البقرة [2:286]" },

  // Surah Ali 'Imran
  { arabic: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ", english: "Our Lord, let not our hearts swerve after You have guided us and grant us from Yourself mercy. Indeed, You are the Bestower.", reference: "سورة آل عمران [3:8]" },
  { arabic: "قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ تُؤْتِي الْمُلْكَ مَن تَشَاءُ وَتَنزِعُ الْمُلْكَ مِمَّن تَشَاءُ", english: "Say, 'O Allah, Owner of Sovereignty, You give sovereignty to whom You will and You take sovereignty away from whom You will.'", reference: "سورة آل عمران [3:26]" },
  { arabic: "تُولِجُ اللَّيْلَ فِي النَّهَارِ وَتُولِجُ النَّهَارَ فِي اللَّيْلِ ۖ وَتُخْرِجُ الْحَيَّ مِنَ الْمَيِّتِ وَتُخْرِجُ الْمَيِّتَ مِنَ الْحَيِّ", english: "You cause the night to enter the day, and You cause the day to enter the night; and You bring the living out of the dead, and You bring the dead out of the living.", reference: "سورة آل عمران [3:27]" },
  { arabic: "قُلْ إِن كُنتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي يُحْبِبْكُمُ اللَّهُ وَيَغْفِرْ لَكُمْ ذُنُوبَكُمْ", english: "Say, 'If you should love Allah, then follow me, so Allah will love you and forgive you your sins.'", reference: "سورة آل عمران [3:31]" },
  { arabic: "وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا", english: "And hold firmly to the rope of Allah all together and do not become divided.", reference: "سورة آل عمران [3:103]" },
  { arabic: "كُنتُمْ خَيْرَ أُمَّةٍ أُخْرِجَتْ لِلنَّاسِ تَأْمُرُونَ بِالْمَعْرُوفِ وَتَنْهَوْنَ عَنِ الْمُنكَرِ", english: "You are the best nation produced for mankind. You enjoin what is right and forbid what is wrong.", reference: "سورة آل عمران [3:110]" },
  { arabic: "وَسَارِعُوا إِلَىٰ مَغْفِرَةٍ مِّن رَّبِّكُمْ وَجَنَّةٍ عَرْضُهَا السَّمَاوَاتُ وَالْأَرْضُ أُعِدَّتْ لِلْمُتَّقِينَ", english: "And hasten to forgiveness from your Lord and a garden as wide as the heavens and earth, prepared for the righteous.", reference: "سورة آل عمران [3:133]" },
  { arabic: "الَّذِينَ يُنفِقُونَ فِي السَّرَّاءِ وَالضَّرَّاءِ وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ", english: "Who spend during ease and hardship and who restrain anger and who pardon the people - and Allah loves the doers of good.", reference: "سورة آل عمران [3:134]" },
  { arabic: "وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ", english: "So do not weaken and do not grieve, and you will be superior if you are true believers.", reference: "سورة آل عمران [3:139]" },
  { arabic: "الَّذِينَ قَالَ لَهُمُ النَّاسُ إِنَّ النَّاسَ قَدْ جَمَعُوا لَكُمْ فَاخْشَوْهُمْ فَزَادَهُمْ إِيمَانًا وَقَالُوا حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", english: "Those to whom people said, 'Indeed, the people have gathered against you, so fear them.' But it increased them in faith, and they said, 'Sufficient for us is Allah, and He is the best Disposer of affairs.'", reference: "سورة آل عمران [3:173]" },
  { arabic: "فَانقَلَبُوا بِنِعْمَةٍ مِّنَ اللَّهِ وَفَضْلٍ لَّمْ يَمْسَسْهُمْ سُوءٌ", english: "So they returned with favor from Allah and bounty, no harm having touched them.", reference: "سورة آل عمران [3:174]" },
  { arabic: "كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ ۗ وَإِنَّمَا تُوَفَّوْنَ أُجُورَكُمْ يَوْمَ الْقِيَامَةِ", english: "Every soul will taste death, and you will only be given your full compensation on the Day of Resurrection.", reference: "سورة آل عمران [3:185]" },
  { arabic: "رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ", english: "Our Lord, You did not create all this aimlessly; exalted are You above such a thing; then protect us from the punishment of the Fire.", reference: "سورة آل عمران [3:191]" },
  { arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اصْبِرُوا وَصَابِرُوا وَرَابِطُوا وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُفْلِحُونَ", english: "O you who have believed, persevere and endure and remain stationed and fear Allah that you may succeed.", reference: "سورة آل عمران [3:200]" },

  // Surah An-Nisa
  { arabic: "يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمُ الَّذِي خَلَقَكُم مِّن نَّفْسٍ وَاحِدَةٍ", english: "O mankind, fear your Lord, who created you from one soul.", reference: "سورة النساء [4:1]" },
  { arabic: "إِنَّ اللَّهَ كَانَ عَلَيْكُمْ رَقِيبًا", english: "Indeed Allah is ever, over you, an Observer.", reference: "سورة النساء [4:1]" },
  { arabic: "إِنَّ اللَّهَ لَا يَظْلِمُ مِثْقَالَ ذَرَّةٍ ۖ وَإِن تَكُ حَسَنَةً يُضَاعِفْهَا وَيُؤْتِ مِن لَّدُنْهُ أَجْرًا عَظِيمًا", english: "Indeed, Allah does not do injustice, even as much as an atom's weight; while if there be a good deed, He multiplies it.", reference: "سورة النساء [4:40]" },
  { arabic: "إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا", english: "Indeed, Allah commands you to render trusts to whom they are due.", reference: "سورة النساء [4:58]" },
  { arabic: "وَمَن يُطِعِ اللَّهَ وَالرَّسُولَ فَأُولَٰئِكَ مَعَ الَّذِينَ أَنْعَمَ اللَّهُ عَلَيْهِم", english: "And whoever obeys Allah and the Messenger - those will be with the ones upon whom Allah has bestowed favor.", reference: "سورة النساء [4:69]" },
  { arabic: "مَّا أَصَابَكَ مِنْ حَسَنَةٍ فَمِنَ اللَّهِ ۖ وَمَا أَصَابَكَ مِن سَيِّئَةٍ فَمِن نَّفْسِكَ", english: "What comes to you of good is from Allah, but what comes to you of evil is from yourself.", reference: "سورة النساء [4:79]" },
  { arabic: "أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا", english: "Then do they not reflect upon the Quran? If it had been from other than Allah, they would have found within it much contradiction.", reference: "سورة النساء [4:82]" },
  { arabic: "وَإِذَا حُيِّيتُم بِتَحِيَّةٍ فَحَيُّوا بِأَحْسَنَ مِنْهَا أَوْ رُدُّوهَا", english: "And when you are greeted with a greeting, greet with one better than it or return it in like manner.", reference: "سورة النساء [4:86]" },
  { arabic: "وَمَن يَعْمَلْ سُوءًا أَوْ يَظْلِمْ نَفْسَهُ ثُمَّ يَسْتَغْفِرِ اللَّهَ يَجِدِ اللَّهَ غَفُورًا رَّحِيمًا", english: "And whoever does a wrong or wrongs himself but then asks forgiveness of Allah will find Allah Forgiving and Merciful.", reference: "سورة النساء [4:110]" },
  { arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ بِالْقِسْطِ شُهَدَاءَ لِلَّهِ", english: "O you who have believed, be persistently standing firm in justice, witnesses for Allah.", reference: "سورة النساء [4:135]" },

  // Surah Al-Ma'idah
  { arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ", english: "O you who have believed, fulfill all contracts.", reference: "سورة المائدة [5:1]" },
  { arabic: "وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ ۖ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ", english: "And cooperate in righteousness and piety, but do not cooperate in sin and aggression.", reference: "سورة المائدة [5:2]" },
  { arabic: "الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا", english: "This day I have perfected for you your religion and completed My favor upon you and have approved for you Islam as your religion.", reference: "سورة المائدة [5:3]" },
  { arabic: "مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا", english: "Whoever kills a soul unless for a soul or for corruption in the land - it is as if he had slain mankind entirely. And whoever saves one - it is as if he had saved mankind entirely.", reference: "سورة المائدة [5:32]" },
  { arabic: "وَأَنِ احْكُم بَيْنَهُم بِمَا أَنزَلَ اللَّهُ وَلَا تَتَّبِعْ أَهْوَاءَهُمْ", english: "And judge between them by what Allah has revealed and do not follow their inclinations.", reference: "سورة المائدة [5:49]" },

  // Surah Al-An'am
  { arabic: "الْحَمْدُ لِلَّهِ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ وَجَعَلَ الظُّلُمَاتِ وَالنُّورَ", english: "Praise be to Allah, who created the heavens and the earth and made the darknesses and the light.", reference: "سورة الأنعام [6:1]" },
  { arabic: "وَهُوَ اللَّهُ فِي السَّمَاوَاتِ وَفِي الْأَرْضِ ۖ يَعْلَمُ سِرَّكُمْ وَجَهْرَكُمْ وَيَعْلَمُ مَا تَكْسِبُونَ", english: "And He is Allah, in the heavens and of the earth. He knows your secret and what you make public, and He knows that which you earn.", reference: "سورة الأنعام [6:3]" },
  { arabic: "قُل لِّمَن مَّا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ قُل لِّلَّهِ ۚ كَتَبَ عَلَىٰ نَفْسِهِ الرَّحْمَةَ", english: "Say, 'To whom belongs whatever is in the heavens and earth?' Say, 'To Allah.' He has decreed upon Himself mercy.", reference: "سورة الأنعام [6:12]" },
  { arabic: "وَإِن يَمْسَسْكَ اللَّهُ بِضُرٍّ فَلَا كَاشِفَ لَهُ إِلَّا هُوَ ۖ وَإِن يَمْسَسْكَ بِخَيْرٍ فَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ", english: "And if Allah touches you with adversity, there is none who can remove it except Him. And if He touches you with good - then He is over all things competent.", reference: "سورة الأنعام [6:17]" },
  { arabic: "وَعِندَهُ مَفَاتِحُ الْغَيْبِ لَا يَعْلَمُهَا إِلَّا هُوَ ۚ وَيَعْلَمُ مَا فِي الْبَرِّ وَالْبَحْرِ", english: "And with Him are the keys of the unseen; none knows them except Him. And He knows what is on the land and in the sea.", reference: "سورة الأنعام [6:59]" },
  { arabic: "وَمَا تَسْقُطُ مِن وَرَقَةٍ إِلَّا يَعْلَمُهَا", english: "Not a leaf falls but that He knows it.", reference: "سورة الأنعام [6:59]" },
  { arabic: "قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ", english: "Say, 'Indeed, my prayer, my rites of sacrifice, my living and my dying are for Allah, Lord of the worlds.'", reference: "سورة الأنعام [6:162]" },

  // Surah Al-A'raf
  { arabic: "اتَّبِعُوا مَا أُنزِلَ إِلَيْكُم مِّن رَّبِّكُمْ وَلَا تَتَّبِعُوا مِن دُونِهِ أَوْلِيَاءَ", english: "Follow what has been revealed to you from your Lord and do not follow other allies besides Him.", reference: "سورة الأعراف [7:3]" },
  { arabic: "قَالَا رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ", english: "They said, 'Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.'", reference: "سورة الأعراف [7:23]" },
  { arabic: "يَا بَنِي آدَمَ خُذُوا زِينَتَكُمْ عِندَ كُلِّ مَسْجِدٍ وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا", english: "O children of Adam, take your adornment at every masjid, and eat and drink, but be not excessive.", reference: "سورة الأعراف [7:31]" },
  { arabic: "ادْعُوا رَبَّكُمْ تَضَرُّعًا وَخُفْيَةً ۚ إِنَّهُ لَا يُحِبُّ الْمُعْتَدِينَ", english: "Call upon your Lord in humility and privately; indeed, He does not like transgressors.", reference: "سورة الأعراف [7:55]" },
  { arabic: "إِنَّ رَحْمَتَ اللَّهِ قَرِيبٌ مِّنَ الْمُحْسِنِينَ", english: "Indeed, the mercy of Allah is near to the doers of good.", reference: "سورة الأعراف [7:56]" },
  { arabic: "وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ", english: "My mercy encompasses all things.", reference: "سورة الأعراف [7:156]" },
  { arabic: "وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا", english: "And to Allah belong the best names, so invoke Him by them.", reference: "سورة الأعراف [7:180]" },
  { arabic: "خُذِ الْعَفْوَ وَأْمُرْ بِالْعُرْفِ وَأَعْرِضْ عَنِ الْجَاهِلِينَ", english: "Take to pardoning, enjoin what is right, and turn away from the ignorant.", reference: "سورة الأعراف [7:199]" },
  { arabic: "وَإِمَّا يَنزَغَنَّكَ مِنَ الشَّيْطَانِ نَزْغٌ فَاسْتَعِذْ بِاللَّهِ ۚ إِنَّهُ سَمِيعٌ عَلِيمٌ", english: "And if an evil suggestion comes to you from Satan, then seek refuge in Allah. Indeed, He is Hearing and Knowing.", reference: "سورة الأعراف [7:200]" },
  { arabic: "وَإِذَا قُرِئَ الْقُرْآنُ فَاسْتَمِعُوا لَهُ وَأَنصِتُوا لَعَلَّكُمْ تُرْحَمُونَ", english: "So when the Quran is recited, then listen to it and pay attention that you may receive mercy.", reference: "سورة الأعراف [7:204]" },
  { arabic: "وَاذْكُر رَّبَّكَ فِي نَفْسِكَ تَضَرُّعًا وَخِيفَةً وَدُونَ الْجَهْرِ مِنَ الْقَوْلِ بِالْغُدُوِّ وَالْآصَالِ", english: "And remember your Lord within yourself in humility and in fear without being aloud in speech in the mornings and the evenings.", reference: "سورة الأعراف [7:205]" },

  // Surah Al-Anfal
  { arabic: "إِنَّمَا الْمُؤْمِنُونَ الَّذِينَ إِذَا ذُكِرَ اللَّهُ وَجِلَتْ قُلُوبُهُمْ وَإِذَا تُلِيَتْ عَلَيْهِمْ آيَاتُهُ زَادَتْهُمْ إِيمَانًا", english: "The believers are only those who, when Allah is mentioned, their hearts feel fear, and when His verses are recited to them, it increases them in faith.", reference: "سورة الأنفال [8:2]" },
  { arabic: "وَمَا كَانَ اللَّهُ لِيُعَذِّبَهُمْ وَأَنتَ فِيهِمْ ۚ وَمَا كَانَ اللَّهُ مُعَذِّبَهُمْ وَهُمْ يَسْتَغْفِرُونَ", english: "But Allah would not punish them while you were among them, and Allah would not punish them while they seek forgiveness.", reference: "سورة الأنفال [8:33]" },
  { arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَجِيبُوا لِلَّهِ وَلِلرَّسُولِ إِذَا دَعَاكُمْ لِمَا يُحْيِيكُمْ", english: "O you who have believed, respond to Allah and to the Messenger when he calls you to that which gives you life.", reference: "سورة الأنفال [8:24]" },
  { arabic: "وَاعْلَمُوا أَنَّ اللَّهَ يَحُولُ بَيْنَ الْمَرْءِ وَقَلْبِهِ وَأَنَّهُ إِلَيْهِ تُحْشَرُونَ", english: "And know that Allah intervenes between a man and his heart and that to Him you will be gathered.", reference: "سورة الأنفال [8:24]" },

  // Surah At-Tawbah
  { arabic: "قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا هُوَ مَوْلَانَا ۚ وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ", english: "Say, 'Never will we be struck except by what Allah has decreed for us; He is our protector.' And upon Allah let the believers rely.", reference: "سورة التوبة [9:51]" },
  { arabic: "إِلَّا تَنصُرُوهُ فَقَدْ نَصَرَهُ اللَّهُ إِذْ أَخْرَجَهُ الَّذِينَ كَفَرُوا ثَانِيَ اثْنَيْنِ إِذْ هُمَا فِي الْغَارِ إِذْ يَقُولُ لِصَاحِبِهِ لَا تَحْزَنَّ إِنَّ اللَّهَ مَعَنَا", english: "If you do not aid him - Allah has already aided him when those who disbelieved had driven him out as one of two, when they were in the cave and he said to his companion, 'Do not grieve; indeed Allah is with us.'", reference: "سورة التوبة [9:40]" },
  { arabic: "فَإِن تَوَلَّوْا فَقُلْ حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ", english: "But if they turn away, then say, 'Sufficient for me is Allah; there is no deity except Him. On Him I have relied, and He is the Lord of the Great Throne.'", reference: "سورة التوبة [9:129]" },

  // Surah Yunus
  { arabic: "أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ", english: "Unquestionably, for the allies of Allah there will be no fear concerning them, nor will they grieve.", reference: "سورة يونس [10:62]" },
  { arabic: "الَّذِينَ آمَنُوا وَكَانُوا يَتَّقُونَ", english: "Those who believed and were conscious of Allah.", reference: "سورة يونس [10:63]" },
  { arabic: "لَهُمُ الْبُشْرَىٰ فِي الْحَيَاةِ الدُّنْيَا وَفِي الْآخِرَةِ", english: "For them are good tidings in the worldly life and in the Hereafter.", reference: "سورة يونس [10:64]" },
  { arabic: "يَا أَيُّهَا النَّاسُ قَدْ جَاءَتْكُم مَّوْعِظَةٌ مِّن رَّبِّكُمْ وَشِفَاءٌ لِّمَا فِي الصُُّدُورِ وَهُدًى وَرَحْمَةٌ لِّلْمُؤْمِنِينَ", english: "O mankind, there has come to you an instruction from your Lord and healing for what is in the breasts and guidance and mercy for the believers.", reference: "سورة يونس [10:57]" },
  { arabic: "قُلْ بِفَضْلِ اللَّهِ وَبِرَحْمَتِهِ فَبِذَٰلِكَ فَلْيَفْرَحُوا هُوَ خَيْرٌ مِّمَّا يَجْمَعُونَ", english: "Say, 'In the bounty of Allah and in His mercy - in that let them rejoice; it is better than what they accumulate.'", reference: "سورة يونس [10:58]" },

  // Surah Hud
  { arabic: "وَمَا مِن دَابَّةٍ فِي الْأَرْضِ إِلَّا عَلَى اللَّهِ رِزْقُهَا", english: "And there is no creature on earth but that upon Allah is its provision.", reference: "سورة هود [11:6]" },
  { arabic: "إِنَّ رَبِّي غَفُورٌ رَّحِيمٌ", english: "Indeed, my Lord is Forgiving and Merciful.", reference: "سورة هود [11:41]" },
  { arabic: "وَأَقِمِ الصَّلَاةَ طَرَفَيِ النَّهَارِ وَزُلَفًا مِّنَ اللَّيْلِ ۚ إِنَّ الْحَسَنَاتِ يُذْهِبْنَ السَّيِّئَاتِ", english: "And establish prayer at the two ends of the day and at the approach of the night. Indeed, good deeds do away with misdeeds.", reference: "سورة هود [11:114]" },
  { arabic: "وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ", english: "And be patient, for indeed, Allah does not allow to be lost the reward of those who do good.", reference: "سورة هود [11:115]" },

  // Surah Yusuf
  { arabic: "إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ رَأَيْتُهُمْ لِي سَاجِدِينَ", english: "I saw eleven stars and the sun and the moon; I saw them prostrating to me.", reference: "سورة يوسف [12:4]" },
  { arabic: "وَاللَّهُ غَالِبٌ عَلَىٰ أَمْرِهِ وَلَٰكِنَّ أَكْثَرَ النَّاسِ لَا يَعْلَمُونَ", english: "And Allah is predominant over His affair, but most of the people do not know.", reference: "سورة يوسف [12:21]" },
  { arabic: "إِنَّهُ مَن يَتَّقِ وَيَصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ", english: "Indeed, he who fears Allah and is patient, then indeed, Allah does not allow to be lost the reward of those who do good.", reference: "سورة يوسف [12:90]" },
  { arabic: "قَالَ إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ وَأَعْلَمُ مِنَ اللَّهِ مَا لَا تَعْلَمُونَ", english: "He said, 'I only complain of my suffering and my grief to Allah, and I know from Allah that which you do not know.'", reference: "سورة يوسف [12:86]" },
  { arabic: "وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ ۖ إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ", english: "And despair not of relief from Allah. Indeed, no one despairs of relief from Allah except the disbelieving people.", reference: "سورة يوسف [12:87]" },
  { arabic: "رَبِّ قَدْ آتَيْتَنِي مِنَ الْمُلْكِ وَعَلَّمْتَنِي مِن تَأْوِيلِ الْأَحَادِيثِ ۚ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ أَنتَ وَلِيِّي فِي الدُّنْيَا وَالْآخِرَةِ ۖ تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِينَ", english: "My Lord, You have given me of sovereignty and taught me of the interpretation of dreams. Creator of the heavens and earth, You are my protector in this world and in the Hereafter. Cause me to die a Muslim and join me with the righteous.", reference: "سورة يوسف [12:101]" },

  // Surah Ar-Ra'd
  { arabic: "الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", english: "Those who have believed and whose hearts are assured by the remembrance of Allah. Unquestionably, by the remembrance of Allah hearts are assured.", reference: "سورة الرعد [13:28]" },
  { arabic: "إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ", english: "Indeed, Allah will not change the condition of a people until they change what is in themselves.", reference: "سورة الرعد [13:11]" },
  { arabic: "الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ طُوبَىٰ لَهُمْ وَحُسْنُ مَآبٍ", english: "Those who have believed and done righteous deeds - a good life is for them and a fine return.", reference: "سورة الرعد [13:29]" },

  // Surah Ibrahim
  { arabic: "وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ", english: "And when your Lord proclaimed, 'If you are grateful, I will surely increase you in favor.'", reference: "سورة إبراهيم [14:7]" },
  { arabic: "يُثَبِّتُ اللَّهُ الَّذِينَ آمَنُوا بِالْقَوْلِ الثَّابِتِ فِي الْحَيَاةِ الدُّنْيَا وَفِي الْآخِرَةِ", english: "Allah keeps firm those who believe, with the firm word, in worldly life and in the Hereafter.", reference: "سورة إبراهيم [14:27]" },
  { arabic: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ", english: "My Lord, make me an establisher of prayer, and from my descendants. Our Lord, and accept my supplication.", reference: "سورة إبراهيم [14:40]" },
  { arabic: "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ", english: "Our Lord, forgive me and my parents and the believers the Day the account is established.", reference: "سورة إبراهيم [14:41]" },

  // Surah Al-Hijr
  { arabic: "إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ", english: "Indeed, it is We who sent down the Quran and indeed, We will be its guardian.", reference: "سورة الحجر [15:9]" },
  { arabic: "وَلَقَدْ نَعْلَمُ أَنَّكَ يَضِيقُ صَدْرُكَ بِمَا يَقُولُونَ ۝ فَسَبِّحْ بِحَمْدِ رَبِّكَ وَكُن مِّنَ السَّاجِدِينَ ۝ وَاعْبُدْ رَبَّكَ حَتَّىٰ يَأْتِيَكَ الْيَقِينُ", english: "And We already know that your breast is constrained by what they say. So exalt with praise of your Lord and be of those who prostrate. And worship your Lord until there comes to you the certainty.", reference: "سورة الحجر [15:97-99]" },

  // Surah An-Nahl
  { arabic: "أَتَىٰ أَمْرُ اللَّهِ فَلَا تَسْتَعْجِلُوهُ", english: "The command of Allah is coming, so be not impatient for it.", reference: "سورة النحل [16:1]" },
  { arabic: "مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً", english: "Whoever does righteousness, whether male or female, while he is a believer - We will surely cause him to live a good life.", reference: "سورة النحل [16:97]" },
  { arabic: "ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ", english: "Invite to the way of your Lord with wisdom and good instruction.", reference: "سورة النحل [16:125]" },
  { arabic: "وَاصْبِرْ وَمَا صَبْرُكَ إِلَّا بِاللَّهِ ۚ وَلَا تَحْزَنْ عَلَيْهِمْ", english: "And be patient, and your patience is not but through Allah. And do not grieve over them.", reference: "سورة النحل [16:127]" },
  { arabic: "إِنَّ اللَّهَ مَعَ الَّذِينَ اتَّقَوا وَّالَّذِينَ هُم مُّحْسِنُونَ", english: "Indeed, Allah is with those who fear Him and those who are doers of good.", reference: "سورة النحل [16:128]" },

  // Surah Al-Isra
  { arabic: "إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ وَيُبَشِّرُ الْمُؤْمِنِينَ الَّذِينَ يَعْمَلُونَ الصَّالِحَاتِ أَنَّ لَهُمْ أَجْرًا كَبِيرًا", english: "Indeed, this Quran guides to that which is most suitable and gives good tidings to the believers who do righteous deeds that they will have a great reward.", reference: "سورة الإسراء [17:9]" },
  { arabic: "وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا", english: "And your Lord has decreed that you not worship except Him, and to parents, good treatment.", reference: "سورة الإسراء [17:23]" },
  { arabic: "وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا", english: "And say, 'My Lord, have mercy upon them as they brought me up when I was small.'", reference: "سورة الإسراء [17:24]" },
  { arabic: "وَقُل لِّعِبَادِي يَقُولُوا الَّتِي هِيَ أَحْسَنُ", english: "And tell My servants to say that which is best.", reference: "سورة الإسراء [17:53]" },
  { arabic: "وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ", english: "And We send down of the Quran that which is healing and mercy for the believers.", reference: "سورة الإسراء [17:82]" },
  { arabic: "قُلِ ادْعُوا اللَّهَ أَوِ ادْعُوا الرَّحْمَٰنَ ۖ أَيًّا مَّا تَدْعُوا فَلَهُ الْأَسْمَاءُ الْحُسْنَىٰ", english: "Say, 'Call upon Allah or call upon the Most Merciful. Whichever name you call - to Him belong the best names.'", reference: "سورة الإسراء [17:110]" },

  // Surah Al-Kahf
  { arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَنزَلَ عَلَىٰ عَبْدِهِ الْكِتَابَ وَلَمْ يَجْعَل لَّهُ عِوَجًا", english: "Praise be to Allah, who has sent down upon His Servant the Book and has not made therein any deviance.", reference: "سورة الكهف [18:1]" },
  { arabic: "إِنَّهُمْ فِتْيَةٌ آمَنُوا بِرَبِّهِمْ وَزِدْنَاهُمْ هُدًى", english: "Indeed, they were youths who believed in their Lord, and We increased them in guidance.", reference: "سورة الكهف [18:13]" },
  { arabic: "إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ إِنَّا لَا نُضِيعُ أَجْرَ مَنْ أَحْسَنَ عَمَلًا", english: "Indeed, those who have believed and done righteous deeds - indeed, We will not allow to be lost the reward of any who did well in deed.", reference: "سورة الكهف [18:30]" },
  { arabic: "الْمَالُ وَالْبَنُونَ زِينَةُ الْحَيَاةِ الدُّنْيَا ۖ وَالْبَاقِيَاتُ الصَّالِحَاتُ خَيْرٌ عِندَ رَبِّكَ ثَوَابًا وَخَيْرٌ أَمَلًا", english: "Wealth and children are adornment of the worldly life. But the enduring good deeds are better to your Lord for reward and better for one's hope.", reference: "سورة الكهف [18:46]" },
  { arabic: "قُل لَّوْ كَانَ الْبَحْرُ مِدَادًا لِّكَلِمَاتِ رَبِّي لَنَفِدَ الْبَحْرُ قَبْلَ أَن تَنفَدَ كَلِمَاتُ رَبِّي وَلَوْ جِئْنَا بِمِثْلِهِ مَدَدًا", english: "Say, 'If the sea were ink for the words of my Lord, the sea would be exhausted before the words of my Lord were exhausted, even if We brought the like of it as a supplement.'", reference: "سورة الكهف [18:109]" },

  // Surah Maryam
  { arabic: "ذِكْرُ رَحْمَتِ رَبِّكَ عَبْدَهُ زَكَرِيَّا ۝ إِذْ نَادَىٰ رَبَّهُ نِدَاءً خَفِيًّا", english: "A mention of the mercy of your Lord to His servant Zechariah when he called to his Lord a private supplication.", reference: "سورة مريم [19:2-3]" },
  { arabic: "قَالَ رَبِّ إِنِّي وَهَنَ الْعَظْمُ مِنِّي وَاشْتَعَلَ الرَّأْسُ شَيْبًا وَلَمْ أَكُن بِدُعَائِكَ رَبِّ شَقِيًّا", english: "He said, 'My Lord, indeed my bones have weakened, and my head has flared with white hair, and never have I been in my supplication to You, my Lord, unhappy.'", reference: "سورة مريم [19:4]" },
  { arabic: "قَالَ كَذَٰلِكِ قَالَ رَبُّكِ هُوَ عَلَيَّ هَيِّنٌ", english: "He said, 'Thus said your Lord: It is easy for Me.'", reference: "سورة مريم [19:21]" },
  { arabic: "إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ سَيَجْعَلُ لَهُمُ الرَّحْمَٰنُ وُدًّا", english: "Indeed, those who have believed and done righteous deeds - the Most Merciful will appoint for them affection.", reference: "سورة مريم [19:96]" },

  // Surah Taha
  { arabic: "طه ۝ مَا أَنزَلْنَا عَلَيْكَ الْقُرْآنَ لِتَشْقَىٰ", english: "Ta-Ha. We have not sent down to you the Quran that you should be distressed.", reference: "سورة طه [20:1-2]" },
  { arabic: "الرَّحْمَٰنُ عَلَى الْعَرْشِ اسْتَوَىٰ", english: "The Most Merciful established Himself above the Throne.", reference: "سورة طه [20:5]" },
  { arabic: "رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي", english: "My Lord, expand for me my breast and ease for me my task and untie the knot from my tongue that they may understand my speech.", reference: "سورة طه [20:25-28]" },
  { arabic: "وَقُل رَّبِّ زِدْنِي عِلْمًا", english: "And say: My Lord, increase me in knowledge.", reference: "سورة طه [20:114]" },
  { arabic: "وَمَنْ أَعْرَضَ عَن ذِكْرِي فَإِنَّ لَهُ مَعِيشَةً ضَنكًا", english: "And whoever turns away from My remembrance - indeed, he will have a depressed life.", reference: "سورة طه [20:124]" },

  // Surah Al-Anbiya
  { arabic: "اقْتَرَبَ لِلنَّاسِ حِسَابُهُمْ وَهُمْ فِي غَفْلَةٍ مُُّعْرِضُونَ", english: "Draws near for mankind their account, while they are in heedlessness turning away.", reference: "سورة الأنبياء [21:1]" },
  { arabic: "وَنَضَعُ الْمَوَازِينَ الْقِسْطَ لِيَوْمِ الْقِيَامَةِ فَلَا تُظْلَمُ نَفْسٌ شَيْئًا", english: "And We place the scales of justice for the Day of Resurrection, so no soul will be treated unjustly at all.", reference: "سورة الأنبياء [21:47]" },
  { arabic: "وَذَا النُّونِ إِذ ذَّهَبَ مُغَاضِبًا فَظَنَّ أَن لَّن نَّقْدِرَ عَلَيْهِ فَنَادَىٰ فِي الظُّلُمَاتِ أَن لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ", english: "And mention the man of the fish when he went off in anger and thought that We would not decree upon him. And he called out within the darknesses, 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.'", reference: "سورة الأنبياء [21:87]" },
  { arabic: "فَاسْتَجَبْنَا لَهُ وَنَجَّيْنَاهُ مِنَ الْغَمِّ ۚ وَكَذَٰلِكِ نُنجِي الْمُؤْمِنِينَ", english: "So We responded to him and saved him from the distress. And thus do We save the believers.", reference: "سورة الأنبياء [21:88]" },
  { arabic: "وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ", english: "And We have not sent you, [O Muhammad], except as a mercy to the worlds.", reference: "سورة الأنبياء [21:107]" },

  // Surah Al-Hajj
  { arabic: "ذَٰلِكَ وَمَن يُعَظِّمْ شَعَائِرَ اللَّهِ فَإِنَّهَا مِن تَقْوَى الْقُلُوبِ", english: "That is so. And whoever honors the symbols of Allah - indeed, it is from the piety of hearts.", reference: "سورة الحج [22:32]" },
  { arabic: "لَن يَنَالَ اللَّهَ لُحُومُهَا وَلَا دِمَاؤُهَا وَلَٰكِن يَنَالُهُ التَّقْوَىٰ مِنكُمْ", english: "Their meat will not reach Allah, nor will their blood, but what reaches Him is piety from you.", reference: "سورة الحج [22:37]" },
  { arabic: "إِنَّ اللَّهَ يُدَافِعُ عَنِ الَّذِينَ آمَنُوا", english: "Indeed, Allah defends those who believe.", reference: "سورة الحج [22:38]" },

  // Surah Al-Mu'minun
  { arabic: "قَدْ أَفْلَحَ الْمُؤْمِنُونَ ۝ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ", english: "Certainly will the believers have succeeded: They who are during their prayer humbly submissive.", reference: "سورة المؤمنون [23:1-2]" },
  { arabic: "وَالَّذِينَ هُمْ عَنِ اللَّغْوِ مُعْرِضُونَ", english: "And they who turn away from ill speech.", reference: "سورة المؤمنون [23:3]" },
  { arabic: "فَتَبَارَكَ اللَّهُ أَحْسَنُ الْخَالِقِينَ", english: "So blessed is Allah, the best of creators.", reference: "سورة المؤمنون [23:14]" },
  { arabic: "وَقُل رَّبِّ اغْفِرْ وَارْحَمْ وَأَنتَ خَيْرُ الرَّاحِمِينَ", english: "And say, 'My Lord, forgive and have mercy, and You are the best of the merciful.'", reference: "سورة المؤمنون [23:118]" },

  // Surah An-Nur
  { arabic: "اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ ۚ مَثَلُ نُورِهِ كَمِشْكَاةٍ فِيهَا مِصْبَاحٌ", english: "Allah is the Light of the heavens and the earth. The example of His light is like a niche within which is a lamp.", reference: "سورة النور [24:35]" },
  { arabic: "نُورٌ عَلَىٰ نُورٍ ۗ يَهْدِي اللَّهُ لِنُورِهِ مَن يَشَاءُ", english: "Light upon light. Allah guides to His light whom He wills.", reference: "سورة النور [24:35]" },

  // Surah Al-Furqan
  { arabic: "تَبَارَكَ الَّذِي نَزَّلَ الْفُرْقَانَ عَلَىٰ عَبْدِهِ لِيَكُونَ لِلْعَالَمِينَ نَذِيرًا", english: "Blessed is He who sent down the Criterion upon His Servant that he may be to the worlds a warner.", reference: "سورة الفرقان [25:1]" },
  { arabic: "وَتَوَكَّلْ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ وَسَبِّحْ بِحَمْدِهِ", english: "And rely upon the Ever-Living who does not die, and exalt with His praise.", reference: "سورة الفرقان [25:58]" },
  { arabic: "وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا وَإِذَا خَاطَبَهُمُ الْجَاهِلُونَ قَالُوا سَلَامًا", english: "And the servants of the Most Merciful are those who walk upon the earth easily, and when the ignorant address them, they say words of peace.", reference: "سورة الفرقان [25:63]" },
  { arabic: "وَالَّذِينَ يَقُولُونَ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا", english: "And those who say, 'Our Lord, grant us from among our wives and offspring comfort to our eyes and make us an example for the righteous.'", reference: "سورة الفرقان [25:74]" },

  // Surah Ash-Shu'ara
  { arabic: "الَّذِي خَلَقَنِي فَهُوَ يَهْدِينِ ۝ وَالَّذِي هُوَ يُطْعِمُنِي وَيَسْقِينِ ۝ وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ", english: "Who created me, and it is He who guides me. And it is He who feeds me and gives me drink. And when I am ill, it is He who cures me.", reference: "سورة الشعراء [26:78-80]" },
  { arabic: "وَالَّذِي يُمِيتُنِي ثُمَّ يُحْيِينِ ۝ وَالَّذِي أَطْمَعُ أَن يَغْفِرَ لِي خَطِيئَتِي يَوْمَ الدِّينِ", english: "And who will cause me to die and then bring me to life. And who I aspire that He will forgive me my sin on the Day of Recompense.", reference: "سورة الشعراء [26:81-82]" },
  { arabic: "رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ ۝ وَاجْعَل لِّي لِسَانَ صِدْقٍ فِي الْآخِرِينَ", english: "My Lord, grant me authority and join me with the righteous. And grant me a reputation of honor among later generations.", reference: "سورة الشعراء [26:83-84]" },
  { arabic: "يَوْمَ لَا يَنفَعُ مَالٌ وَلَا بَنُونَ ۝ إِلَّا مَنْ أَتَى اللَّهَ بِقَلْبٍ سَلِيمٍ", english: "The Day when there will not benefit wealth or children, But only one who comes to Allah with a sound heart.", reference: "سورة الشعراء [26:88-89]" },

  // Surah An-Naml
  { arabic: "فَتَبَسَّمَ ضَاحِكًا مِّن قَوْلِهَا وَقَالَ رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ", english: "So he smiled, amused at her speech, and said, 'My Lord, enable me to be grateful for Your favor which You have bestowed upon me and upon my parents.'", reference: "سورة النمل [27:19]" },
  { arabic: "أَمَّن يُجِيبُ الْمُضْطَرَّ إِذَا دَعَاهُ وَيَكْشِفُ السُّوءَ", english: "Is not He best who responds to the desperate one when he calls upon Him and removes evil?", reference: "سورة النمل [27:62]" },

  // Surah Al-Qasas
  { arabic: "رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ", english: "My Lord, indeed I am, for whatever good You would send down to me, in need.", reference: "سورة القصص [28:24]" },
  { arabic: "وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ ۖ وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا ۖ وَأَحْسِن كَمَا أَحْسَنَ اللَّهُ إِلَيْكَ", english: "But seek, through that which Allah has given you, the home of the Hereafter; and do not forget your share of the world. And do good as Allah has done good to you.", reference: "سورة القصص [28:77]" },
  { arabic: "كُلُّ شَيْءٍ هَالِكٌ إِلَّا وَجْهَهُ ۚ لَهُ الْحُكْمُ وَإِلَيْهِ تُرْجَعُونَ", english: "Everything will be destroyed except His Face. His is the judgement, and to Him you will be returned.", reference: "سورة القصص [28:88]" },

  // Surah Al-Ankabut
  { arabic: "أَحَسِبَ النَّاسُ أَن يُتْرَكُوا أَن يَقُولُوا آمَنَّا وَهُمْ لَا يُفْتَنُونَ", english: "Do the people think that they will be left to say, 'We believe' and they will not be tried?", reference: "سورة العنكبوت [29:2]" },
  { arabic: "وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ", english: "And those who strive for Us - We will surely guide them to Our ways. And indeed, Allah is with the doers of good.", reference: "سورة العنكبوت [29:69]" },

  // Surah Ar-Rum
  { arabic: "فَسُبْحَانَ اللَّهِ حِينَ تُمْسُونَ وَحِينَ تُصْبِحُونَ", english: "So exalted is Allah when you reach the evening and when you reach the morning.", reference: "سورة الروم [30:17]" },
  { arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً", english: "And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.", reference: "سورة الروم [30:21]" },
  { arabic: "فَاصْبِرْ إِنَّ وَعْدَ اللَّهِ حَقٌّ ۖ وَلَا يَسْتَخِفَّنَّكَ الَّذِينَ لَا يُوقِنُونَ", english: "So be patient. Indeed, the promise of Allah is truth. And let them not disquiet you who are not certain in faith.", reference: "سورة الروم [30:60]" },

  // Surah Luqman
  { arabic: "وَوَصَّيْنَا الْإِنسَانَ بِوَالِدَيْهِ حَمَلَتْهُ أُمُّهُ وَهْنًا عَلَىٰ وَهْنٍ وَفِصَالُهُ فِي عَامَيْنِ أَنِ اشْكُرْ لِي وَلِوَالِدَيْكَ", english: "And We have enjoined upon man care for his parents. His mother carried him, increasing in weakness upon weakness, and his weaning is in two years. Be grateful to Me and to your parents.", reference: "سورة لقمان [31:14]" },
  { arabic: "يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ وَانْهَ عَنِ الْمُنكَرِ وَاصْبِرْ عَلَىٰ مَا أَصَابَكَ", english: "O my son, establish prayer, enjoin what is right, forbid what is wrong, and be patient over what befalls you.", reference: "سورة لقمان [31:17]" },
  { arabic: "وَلَا تُصَعِّرْ خَدَّكَ لِلنَّاسِ وَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا ۖ إِنَّ اللَّهَ لَا يُحِبُّ كُلَّ مُخْتَالٍ فَخُورٍ", english: "And do not turn your cheek away from people in contempt and do not walk through the earth exultantly. Indeed, Allah does not like everyone self-deluded and boastful.", reference: "سورة لقمان [31:18]" },

  // Surah As-Sajdah
  { arabic: "تَتَجَافَىٰ جُنُوبُهُمْ عَنِ الْمَضَاجِعِ يَدْعُونَ رَبَّهُمْ خَوْفًا وَطَمَعًا وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ", english: "They arise from their beds; they supplicate their Lord in fear and aspiration, and from what We have provided them, they spend.", reference: "سورة السجدة [32:16]" },
  { arabic: "فَلَا تَعْلَمُ نَفْسٌ مَّا أُخْفِيَ لَهُم مِّن قُرَّةِ أَعْيُنٍ جَزَاءً بِمَا كَانُوا يَعْمَلُونَ", english: "And no soul knows what has been hidden for them of comfort for eyes as reward for what they used to do.", reference: "سورة السجدة [32:17]" },

  // Surah Al-Ahzab
  { arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللَّهَ ذِكْرًا كَثِيرًا ۝ وَسَبِّحُوهُ بُكْرَةً وَأَصِيلًا", english: "O you who have believed, remember Allah with much remembrance. And exalt Him morning and afternoon.", reference: "سورة الأحزاب [33:41-42]" },
  { arabic: "إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا", english: "Indeed, Allah confers blessing upon the Prophet, and His angels ask Him to do so. O you who have believed, ask Allah to confer blessing upon him and ask Him to grant him peace.", reference: "سورة الأحزاب [33:56]" },

  // Surah Saba
  { arabic: "الْحَمْدُ لِلَّهِ الَّذِي لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ وَلَهُ الْحَمْدُ فِي الْآخِرَةِ ۚ وَهُوَ الْحَكِيمُ الْخَبِيرُ", english: "Praise be to Allah, to whom belongs whatever is in the heavens and whatever is in the earth, and to Him belongs all praise in the Hereafter. And He is the Wise, the Acquainted.", reference: "سورة سبأ [34:1]" },

  // Surah Fatir
  { arabic: "يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ", english: "O mankind, you are those in need of Allah, while Allah is the Free of need, the Praiseworthy.", reference: "سورة فاطر [35:15]" },

  // Surah Ya-Sin
  { arabic: "يس ۝ وَالْقُرْآنِ الْحَكِيمِ ۝ إِنَّكَ لَمِنَ الْمُرْسَلِينَ ۝ عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ", english: "Ya-Sin. By the wise Quran. Indeed you, [O Muhammad], are from among the messengers, On a straight path.", reference: "سورة يس [36:1-4]" },
  { arabic: "إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ", english: "His command is only when He intends a thing that He says to it, 'Be,' and it is.", reference: "سورة يس [36:82]" },
  { arabic: "فَسُبْحَانَ الَّذِي بِيَدِهِ مَلَكُوتُ كُلِّ شَيْءٍ وَإِلَيْهِ تُرْجَعُونَ", english: "So exalted is He in whose hand is the realm of all things, and to Him you will be returned.", reference: "سورة يس [36:83]" },

  // Surah As-Saffat
  { arabic: "سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِوفُونَ ۝ وَسَلَامٌ عَلَى الْمُرْسَلِينَ ۝ وَالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", english: "Exalted is your Lord, the Lord of might, above what they describe. And peace be upon the messengers. And praise to Allah, Lord of the worlds.", reference: "سورة الصافات [37:180-182]" },

  // Surah Sad
  { arabic: "كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَكٌ لِّيَدَّبَّرُوا آيَاتِهِ وَلِيَتَذَكَّرَ أُولُو الْأَلْبَابِ", english: "This is a blessed Book which We have revealed to you, that they might reflect upon its verses and that those of understanding would be reminded.", reference: "سورة ص [38:29]" },

  // Surah Az-Zumar
  { arabic: "أَلَيْسَ اللَّهُ بِكَافٍ عَبْدَهُ", english: "Is not Allah sufficient for His Servant?", reference: "سورة الزمر [39:36]" },
  { arabic: "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ", english: "Say, 'O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed, Allah forgives all sins. Indeed, it is He who is the Forgiving, the Merciful.'", reference: "سورة الزمر [39:53]" },

  // Surah Ghafir
  { arabic: "وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ", english: "And your Lord says, 'Call upon Me; I will respond to you.'", reference: "سورة غافر [40:60]" },
  { arabic: "فَاصْبِرْ إِنَّ وَعْدَ اللَّهِ حَقٌّ وَاسْتَغْفِرْ لِذَنبِكَ وَسَبِّحْ بِحَمْدِ رَبِّكَ بِالْعَشِيِّ وَالْإِبْكَارِ", english: "So be patient. Indeed, the promise of Allah is truth. And ask forgiveness for your sin and exalt with praise of your Lord in the evening and the morning.", reference: "سورة غافر [40:55]" },

  // Surah Fussilat
  { arabic: "إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا تَتَنَزَّلُ عَلَيْهِمُ الْمَلَائِكَةُ أَلَّا تَخَافُوا وَلَا تَحْزَنُوا وَأَبْشِرُوا بِالْجَنَّةِ الَّتِي كُنتُمْ تُوعَدُونَ", english: "Indeed, those who have said, 'Our Lord is Allah' and then remained on a right course - the angels will descend upon them, saying, 'Do not fear and do not grieve but receive the good tidings of Paradise which you were promised.'", reference: "سورة فصلت [41:30]" },
  { arabic: "ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ فَإِذَا الَّذِي بَيْنَكَ وَبَيْنَهُ عَدَاوَةٌ كَأَنَّهُ وَلِيٌّ حَمِيمٌ", english: "Repel evil with that which is better; then he between whom and you was enmity will become as though he were a devoted friend.", reference: "سورة فصلت [41:34]" },

  // Surah Ash-Shura
  { arabic: "وَهُوَ الَّذِي يَقْبَلُ التَّوْبَةَ عَنْ عِبَادِهِ وَيَعْفُو عَنِ السَّيِّئَاتِ", english: "And it is He who accepts repentance from his servants and pardons misdeeds.", reference: "سورة الشورى [42:25]" },
  { arabic: "وَلَمَن صَبَرَ وَغَفَرَ إِنَّ ذَٰلِكَ لَمِنْ عَزْمِ الْأُمُورِ", english: "And whoever is patient and forgives - indeed, that is of the matters requiring determination.", reference: "سورة الشورى [42:43]" },

  // Surah Az-Zukhruf & Ad-Dukhan & Al-Jathiyah & Al-Ahqaf
  { arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ ۝ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ", english: "Exalted is He who has subjected this to us, and we could not have otherwise subdued it. And indeed, to our Lord we will return.", reference: "سورة الزخرف [43:13-14]" },
  { arabic: "إِنَّا أَنزَلْنَاهُ فِي لَيْلَةٍ مُّبَارَكَةٍ", english: "Indeed, We sent it down during a blessed night.", reference: "سورة الدخان [44:3]" },
  { arabic: "رَبَّنَا اللَّهُ ثُمَّ اسْتَقَامُوا فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ", english: "Those who say 'Our Lord is Allah' and then remain steadfast - no fear shall come upon them, nor shall they grieve.", reference: "سورة الأحقاف [46:13]" },

  // Surah Muhammad & Al-Fath & Al-Hujurat & Qaf
  { arabic: "فَاعْلَمْ أَنَّهُ لَا إِلَٰهَ إِلَّا اللَّهُ وَاسْتَغْفِرْ لِذَنبِكَ", english: "So know, [O Muhammad], that there is no deity except Allah and ask forgiveness for your sin.", reference: "سورة محمد [47:19]" },
  { arabic: "إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا", english: "Indeed, We have given you, [O Muhammad], a clear conquest.", reference: "سورة الفتح [48:1]" },
  { arabic: "هُوَ الَّذِي أَنزَلَ السَّكِينَةَ فِي قُلُوبِ الْمُؤْمِنِينَ لِيَزْدَادُوا إِيمَانًا مَّعَ إِيمَانِهِمْ", english: "It is He who sent down tranquility into the hearts of the believers that they would increase in faith along with their present faith.", reference: "سورة الفتح [48:4]" },
  { arabic: "إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ ۚ وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُفْلِحُونَ", english: "The believers are but brothers, so make settlement between your brothers and fear Allah that you may receive mercy.", reference: "سورة الحجرات [49:10]" },
  { arabic: "يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ", english: "O mankind, indeed We have created you from male and female and made you peoples and tribes that you may know one another. Indeed, the most noble of you in the sight of Allah is the most righteous of you.", reference: "سورة الحجرات [49:13]" },
  { arabic: "وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ", english: "And We are closer to him than his jugular vein.", reference: "سورة ق [50:16]" },
  { arabic: "مَّا يَلْفِظُ مِن قَوْلٍ إِلَّا لَدَيْهِ رَقِيبٌ عَتِيدٌ", english: "Man does not utter any word except that with him is an observer prepared.", reference: "سورة ق [50:18]" },

  // Surah Adh-Dhariyat & At-Tur & An-Najm & Al-Qamar & Ar-Rahman
  { arabic: "وَفِي السَّمَاءِ رِزْقُكُمْ وَمَا تُوعَدُونَ", english: "And in the heaven is your provision and whatever you are promised.", reference: "سورة الذاريات [51:22]" },
  { arabic: "فَفِرُّوا إِلَى اللَّهِ ۖ إِنِّي لَكُم مِّنْهُ نَذِيرٌ مُّبِينٌ", english: "So flee to Allah. Indeed, I am to you from Him a clear warner.", reference: "سورة الذاريات [51:50]" },
  { arabic: "وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ", english: "And I did not create the jinn and mankind except to worship Me.", reference: "سورة الذاريات [51:56]" },
  { arabic: "وَاصْبِرْ لِحُكْمِ رَبِّكَ فَإِنَّكَ بِأَعْيُنِنَا ۖ وَسَبِّحْ بِحَمْدِ رَبِّكَ حِينَ تَقُومُ", english: "And be patient, for the decision of your Lord, for indeed, you are in Our eyes. And exalt with praise of your Lord when you arise.", reference: "سورة الطور [52:48]" },
  { arabic: "وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ ۝ وَأَنَّ سَعْيَهُ سَوْفَ يُرَىٰ", english: "And that there is not for man except that for which he strives. And that his effort is going to be seen.", reference: "سورة النجم [53:39-40]" },
  { arabic: "وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مَُّدَّكِرٍ", english: "And We have certainly made the Quran easy for remembrance, so is there any who will remember?", reference: "سورة القمر [54:17]" },
  { arabic: "الرَّحْمَٰنُ ۝ عَلَّمَ الْقُرْآنَ ۝ خَلَقَ الْإِنسَانَ ۝ عَلَّمَهُ الْبَيَانَ", english: "The Most Merciful. Taught the Quran. Created man. Taught him eloquence.", reference: "سورة الرحمن [55:1-4]" },
  { arabic: "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ", english: "So which of the favors of your Lord would you deny?", reference: "سورة الرحمن [55:13]" },
  { arabic: "كُلُّ مَنْ عَلَيْهَا فَانٍ ۝ وَيَبْقَىٰ وَجْهُ رَبِّكَ ذُو الْجَلَالِ وَالْإِكْرَامِ", english: "Everyone upon the earth will perish, And there will remain the Face of your Lord, Owner of Majesty and Honor.", reference: "سورة الرحمن [55:26-27]" },
  { arabic: "هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ", english: "Is the reward for good anything but good?", reference: "سورة الرحمن [55:60]" },

  // Surah Al-Waqi'ah & Al-Hadid & Al-Hashr & Al-Mumtahanah & As-Saff & Al-Jumu'ah & Al-Munafiqun & At-Taghabun & At-Talaq & At-Tahrim
  { arabic: "إِذَا وَقَعَتِ الْوَاقِعَةُ ۝ لَيْسَ لِوَقْعَتِهَا كَاذِبَةٌ", english: "When the Occurrence occurs, There is, at its occurrence, no denial.", reference: "سورة الواقعة [56:1-2]" },
  { arabic: "فَسَبِّحْ بِاسْمِ رَبِّكَ الْعَظِيمِ", english: "So exalt the name of your Lord, the Most Great.", reference: "سورة الواقعة [56:96]" },
  { arabic: "سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ", english: "Whatever is in the heavens and earth exalts Allah, and He is the Exalted in Might, the Wise.", reference: "سورة الحديد [57:1]" },
  { arabic: "هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ ۖ وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ", english: "He is the First and the Last, the Ascendant and the Intimate, and He is, of all things, Knowing.", reference: "سورة الحديد [57:3]" },
  { arabic: "وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ ۚ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ", english: "And He is with you wherever you are. And Allah, of what you do, is Seeing.", reference: "سورة الحديد [57:4]" },
  { arabic: "اعْلَمُوا أَنَّ اللَّهَ يُحْيِي الْأَرْضَ بَعْدَ مَوْتِهَا ۚ قَدْ بَيَّنَّا لَكُمُ الْآيَاتِ لَعَلَّكُمْ تَعْقِلُونَ", english: "Know that Allah gives life to the earth after its lifelessness. We have made clear to you the signs that perhaps you will understand.", reference: "سورة الحديد [57:17]" },
  { arabic: "لِّكَيْلَا تَأْسَوْا عَلَىٰ مَا فَاتَكُمْ وَلَا تَفْرَحُوا بِمَا آتَاكُمْ", english: "In order that you not despair over what has eluded you nor exult in pride over what He has given you.", reference: "سورة الحديد [57:23]" },
  { arabic: "لَوْ أَنزَلْنَا هَٰذَا الْقُرْآنَ عَلَىٰ جَبَلٍ لَّرَأَيْتَهُ خَاشِعًا مَُّتَصَدِّعًا مِّنْ خَشْيَةِ اللَّهِ", english: "If We had sent down this Quran upon a mountain, you would have seen it humbled and coming apart from fear of Allah.", reference: "سورة الحشر [59:21]" },
  { arabic: "هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ ۖ هُوَ الرَّحْمَٰنُ الرَّحِيمُ", english: "He is Allah, other than whom there is no deity, Knower of the unseen and the witnessed. He is the Entirely Merciful, the Especially Merciful.", reference: "سورة الحشر [59:22]" },
  { arabic: "هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ ۖ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ", english: "He is Allah, the Creator, the Inventor, the Fashioner; to Him belong the best names.", reference: "سورة الحشر [59:24]" },
  { arabic: "رَبَّنَا عَلَيْكَ تَوَكَّلْنَا وَإِلَيْكَ أَنَبْنَا وَإِلَيْكَ الْمَصِيرُ", english: "Our Lord, upon You we have relied, and to You we have returned, and to You is the destination.", reference: "سورة الممتحنة [60:4]" },
  { arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا هَلْ أَدُلُّكُمْ عَلَىٰ تِجَارَةٍ تُنجِيكُم مِّنْ عَذَابٍ أَلِيمٍ ۝ تُؤْمِنُونَ بِاللَّهِ وَرَسُولِهِ وَتُجَاهِدُونَ فِي سَبِيلِ اللَّهِ بِأَمْوَالِكُمْ وَأَنفُسِكُمْ", english: "O you who have believed, shall I guide you to a transaction that will save you from a painful punishment? You believe in Allah and His Messenger and strive in the cause of Allah with your wealth and your lives.", reference: "سورة الصف [61:10-11]" },
  { arabic: "نَصْرٌ مِّنَ اللَّهِ وَفَتْحٌ قَرِيبٌ ۗ وَبَشِّرِ الْمُؤْمِنِينَ", english: "Victory from Allah and an imminent conquest; and give good tidings to the believers.", reference: "سورة الصف [61:13]" },
  { arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ", english: "O you who have believed, when the adhan is called for the prayer on the day of Jumu'ah, proceed to the remembrance of Allah and leave trade.", reference: "سورة الجمعة [62:9]" },
  { arabic: "وَإِذَا قُضِيَتِ الصَّلَاةُ فَانتَشِرُوا فِي الْأَرْضِ وَابْتَغُوا مِن فَضْلِ اللَّهِ وَاذْكُرُوا اللَّهَ كَثِيرًا لَّعَلَّكُمْ تُفْلِحُونَ", english: "And when the prayer has been concluded, disperse within the land and seek from the bounty of Allah, and remember Allah often that you may succeed.", reference: "سورة الجمعة [62:10]" },
  { arabic: "فَاتَّقُوا اللَّهَ مَا اسْتَطَعْتُمْ وَاسْمَعُوا وَأَطِيعُوا وَأَنفِقُوا خَيْرًا لِّأَنفُسِكُمْ", english: "So fear Allah as much as you are able and listen and obey and spend in charity; it is better for your souls.", reference: "سورة التغابن [64:16]" },
  { arabic: "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ۝ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ", english: "And whoever fears Allah - He will make for him a way out and will provide for him from where he does not expect.", reference: "سورة الطلاق [65:2-3]" },
  { arabic: "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ", english: "And whoever relies upon Allah - then He is sufficient for him. Indeed, Allah will accomplish His purpose.", reference: "سورة الطلاق [65:3]" },
  { arabic: "سَيَجْعَلُ اللَّهُ بَعْدَ عُسْرٍ يُسْرًا", english: "Allah will bring about, after hardship, ease.", reference: "سورة الطلاق [65:7]" },
  { arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا تُوبُوا إِلَى اللَّهِ تَوْبَةً نَّصُوحًا", english: "O you who have believed, repent to Allah with sincere repentance.", reference: "سورة التحريم [66:8]" },

  // Surah Al-Mulk & Al-Qalam & Al-Haqqah & Al-Ma'arij & Nuh & Al-Jinn & Al-Muzzammil & Al-Muddaththir & Al-Qiyamah & Al-Insan & Al-Mursalat
  { arabic: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ", english: "Blessed is He in whose hand is dominion, and He is over all things competent.", reference: "سورة الملك [67:1]" },
  { arabic: "الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا", english: "[He] who created death and life to test you as to which of you is best in deed.", reference: "سورة الملك [67:2]" },
  { arabic: "قُلْ هُوَ الرَّحْمَٰنُ آمَنَّا بِهِ وَعَلَيْهِ تَوَكَّلْنَا", english: "Say, 'He is the Most Merciful; we have believed in Him, and upon Him we have relied.'", reference: "سورة الملك [67:29]" },
  { arabic: "وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ", english: "And indeed, you are of a great moral character.", reference: "سورة القلم [68:4]" },
  { arabic: "فَاصْبِرْ لِحُكْمِ رَبِّكَ وَلَا تَكُن كَصَاحِبِ الْحُوتِ إِذْ نَادَىٰ وَهُوَ مَكْظُومٌ", english: "So be patient for the decision of your Lord and be not like the companion of the fish when he called out while he was distressed.", reference: "سورة القلم [68:48]" },
  { arabic: "فَاصْبِرْ صَبْرًا جَمِيلًا", english: "So be patient with gracious patience.", reference: "سورة المعارج [70:5]" },
  { arabic: "فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا ۝ يُرْسِلِ السَّمَاءَ عَلَيْكُم مِّدْرَارًا ۝ وَيُمْدِدْكُم بِأَمْوَالٍ وَبَنِينَ وَيَجْعَل لَّكُمْ جَنَّاتٍ وَيَجْعَل لَّكُمْ أَنْهَارًا", english: "And said, 'Ask forgiveness of your Lord. Indeed, He is ever a Perpetual Forgiver. He will send rain from the sky upon you in continuing showers, And give you increase in wealth and children and provide for you gardens and provide for you rivers.'", reference: "سورة نوح [71:10-12]" },
  { arabic: "رَّبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَن دَخَلَ بَيْتِيَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ", english: "My Lord, forgive me and my parents and whoever enters my house a believer and the believing men and believing women.", reference: "سورة نوح [71:28]" },
  { arabic: "يَا أَيُّهَا الْمُزَّمِّلُ ۝ قُمِ اللَّيْلَ إِلَّا قَلِيلًا", english: "O you wrapped in garments, Arise to pray the night, except for a little.", reference: "سورة المزمل [73:1-2]" },
  { arabic: "وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا", english: "And recite the Quran with measured recitation.", reference: "سورة المزمل [73:4]" },
  { arabic: "إِنَّا سَنُلْقِي عَلَيْكَ قَوْلًا ثَقِيلًا", english: "Indeed, We will cast upon you a heavy word.", reference: "سورة المزمل [73:5]" },
  { arabic: "وَاذْكُرِ اسْمَ رَبِّكَ وَتَبَتَّلْ إِلَيْهِ تَبْتِيلًا ۝ رَّبُّ الْمَشْرِقِ وَالْمَغْرِبِ لَا إِلَٰهَ إِلَّا هُوَ فَاتَّخِذْهُ وَكِيلًا", english: "And remember the name of your Lord and devote yourself to Him with complete devotion. The Lord of the East and the West; there is no deity except Him, so take Him as Disposer of affairs.", reference: "سورة المزمل [73:8-9]" },
  { arabic: "وَمَا تُقَدِّمُوا لِأَنفُسِكُم مِّنْ خَيْرٍ تَجِدُوهُ عِندَ اللَّهِ هُوَ خَيْرًا وَأَعْظَمَ أَجْرًا ۚ وَاسْتَغْفِرُوا اللَّهَ ۖ إِنَّ اللَّهَ غَفُورٌ رَّحِيمٌ", english: "And whatever good you put forward for yourselves - you will find it with Allah. It is better and greater in reward. And seek forgiveness of Allah. Indeed, Allah is Forgiving and Merciful.", reference: "سورة المزمل [73:20]" },
  { arabic: "وَلِرَبِّكَ فَاصْبِرْ", english: "And for your Lord be patient.", reference: "سورة المدثر [74:7]" },
  { arabic: "وُجُوهٌ يَوْمَئِذٍ نَّاضِرَةٌ ۝ إِلَىٰ رَبِّهَا نَاظِرَةٌ", english: "Faces, that Day, will be radiant, Looking at their Lord.", reference: "سورة القيامة [75:22-23]" },
  { arabic: "هَلْ أَتَىٰ عَلَى الْإِنسَانِ حِينٌ مِّنَ الدَّهْرِ لَمْ يَكُن شَيْئًا مَّذْكُورًا", english: "Has there come upon man a period of time when he was not a thing even mentioned?", reference: "سورة الإنسان [76:1]" },
  { arabic: "إِنَّا هَدَيْنَاهُ السَّبِيلَ إِمَّا شَاكِرًا وَإِمَّا كَفُورًا", english: "Indeed, We guided him to the way, be he grateful or be he ungrateful.", reference: "سورة الإنسان [76:3]" },
  { arabic: "وَيُطْعِمُونَ الطَّعَامَ عَلَىٰ حُبِّهِ مِسْكِينًا وَيَتِيمًا وَأَسِيرًا ۝ إِنَّمَا نُطْعِمُكُمْ لِوَجْهِ اللَّهِ لَا نُرِيدُ مِنكُمْ جَزَاءً وَلَا شُكُورًا", english: "And they give food in spite of love for it to the needy, the orphan, and the captive, Saying, 'We feed you only for the countenance of Allah. We wish not from you reward or thanks.'", reference: "سورة الإنسان [76:8-9]" },

  // Juz 'Amma (Surah An-Naba' through An-Nas)
  { arabic: "عَمَّ يَتَسَاءَلُونَ ۝ عَنِ النَّبَإِ الْعَظِيمِ", english: "About what are they asking one another? About the great news.", reference: "سورة النبأ [78:1-2]" },
  { arabic: "وَجَعَلْنَا نَوْمَكُمْ سُبَاتًا ۝ وَجَعَلْنَا اللَّيْلَ لِبَاسًا ۝ وَجَعَلْنَا النَّهَارَ مَعَاشًا", english: "And We made your sleep a rest, And made the night as clothing, And made the day for livelihood.", reference: "سورة النبأ [78:9-11]" },
  { arabic: "إِنَّ لِلْمُتَّقِينَ مَفَازًا", english: "Indeed, for the righteous is attainment.", reference: "سورة النبأ [78:31]" },
  { arabic: "فَأَمَّا مَن طَغَىٰ ۝ وَآثَرَ الْحَيَاةَ الدُّنْيَا ۝ فَإِنَّ الْجَحِيمَ هِيَ الْمَأْوَىٰ", english: "So as for he who transgressed, And preferred the life of the world, Then indeed, Hellfire will be his refuge.", reference: "سورة النازعات [79:37-39]" },
  { arabic: "وَأَمَّا مَنْ خَافَ مَقَامَ رَبِّهِ وَنَهَى النَّفْسَ عَنِ الْهَوَىٰ ۝ فَإِنَّ الْجَنَّةَ هِيَ الْمَأْوَىٰ", english: "But as for he who feared the position of his Lord and prevented the soul from inclination, Then indeed, Paradise will be his refuge.", reference: "سورة النازعات [79:40-41]" },
  { arabic: "يَا أَيُّهَا الْإِنسَانُ مَا غَرَّكَ بِرَبِّكَ الْكَرِيمِ", english: "O mankind, what has deceived you concerning your Lord, the Generous,", reference: "سورة الانفطار [82:6]" },
  { arabic: "الَّذِي خَلَقَكَ فَسَوَّاكَ فَعَدَلَكَ", english: "Who created you, proportioned you, and balanced you?", reference: "سورة الانفطار [82:7]" },
  { arabic: "وَإِنَّ عَلَيْكُمْ لَحَافِظِينَ ۝ كِرَامًا كَاتِبِينَ ۝ يَعْلَمُونَ مَا تَفْعَلُونَ", english: "And indeed, over you are keepers, Noble and recording, They know whatever you do.", reference: "سورة الانفطار [82:10-12]" },
  { arabic: "إِنَّ الْأَبْرَارَ لَفِي نَعِيمٍ", english: "Indeed, the righteous will be in pleasure.", reference: "سورة الانفطار [82:13]" },
  { arabic: "وَفِي ذَٰلِكَ فَلْيَتَنَافَسِ الْمُتَنَافِسُونَ", english: "So for this let the competitors compete.", reference: "سورة المطففين [83:26]" },
  { arabic: "يَا أَيُّهَا الْإِنسَانُ إِنَّكَ كَادِحٌ إِلَىٰ رَبِّكَ كَدْحًا فَمُلَاقِيهِ", english: "O mankind, indeed you are laboring toward your Lord with great exertion and will meet Him.", reference: "سورة الانشقاق [84:6]" },
  { arabic: "وَهُوَ الْغَفُورُ الْوَدُودُ ۝ ذُو الْعَرْشِ الْمَجِيدُ ۝ فَعَّالٌ لِّمَا يُرِيدُ", english: "And He is the Forgiving, the Loving, Honorable Owner of the Throne, Effecter of what He intends.", reference: "سورة البروج [85:14-16]" },
  { arabic: "إِنَّ كُلُّ نَفْسٍ لَّمَّا عَلَيْهَا حَافِظٌ", english: "There is no soul but that it has over it a protector.", reference: "سورة الطارق [86:4]" },
  { arabic: "إِنَّهُ عَلَىٰ رَجْعِهِ لَقَادِرٌ", english: "Indeed, Allah, to return him to life, is Able.", reference: "سورة الطارق [86:8]" },
  { arabic: "سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى", english: "Exalt the name of your Lord, the Most High,", reference: "سورة الأعلى [87:1]" },
  { arabic: "قَدْ أَفْلَحَ مَن تَزَكَّىٰ ۝ وَذَكَرَ اسْمَ رَبِّهِ فَصَلَّىٰ", english: "He has certainly succeeded who purifies himself, And mentions the name of his Lord and prays.", reference: "سورة الأعلى [87:14-15]" },
  { arabic: "وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ", english: "While the Hereafter is better and more enduring.", reference: "سورة الأعلى [87:17]" },
  { arabic: "وُجُوهٌ يَوْمَئِذٍ نَّاعِمَةٌ ۝ لِّسَعْيِهَا رَاضِيَةٌ ۝ فِي جَنَّةٍ عَالِيَةٍ", english: "Optionally, faces that Day will show pleasure, With their effort satisfied, In an elevated garden.", reference: "سورة الغاشية [88:8-10]" },
  { arabic: "أَفَلَا يَنظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ ۝ وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ ۝ وَإِلَى الْجِبَالِ كَيْفَ نُصِبَتْ ۝ وَإِلَى الْأَرْضِ كَيْفَ سُطِحَتْ", english: "Then do they not look at the camels - how they are created? And at the sky - how it is raised? And at the mountains - how they are erected? And at the earth - how it is spread out?", reference: "سورة الغاشية [88:17-20]" },
  { arabic: "فَذَكِّرْ إِنَّمَا أَنتَ مُذَكِّرٌ", english: "So remind, [O Muhammad]; you are only a reminder.", reference: "سورة الغاشية [88:21]" },
  { arabic: "يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ ۝ ارْجِعِي إِلَىٰ رَبِّكِ رَاضِيَةً مَّرْضِيَّةً ۝ فَادْخُلِي فِي عِبَادِي ۝ وَادْخُلِي جَنَّتِي", english: "O reassured soul, Return to your Lord, well-pleased and pleasing to Him, And enter among My righteous servants, And enter My Paradise.", reference: "سورة الفجر [89:27-30]" },
  { arabic: "فَلَا اقْتَحَمَ الْعَقَبَةَ ۝ وَمَا أَدْرَاكَ مَا الْعَقَبَةُ ۝ فَكُّ رَقَبَةٍ ۝ أَوْ إِطْعَامٌ فِي يَوْمٍ ذِي مَسْغَبَةٍ", english: "But he has not broken through the difficult pass. And what can make you know what is the difficult pass? It is the freeing of a slave, Or feeding on a day of severe hunger.", reference: "سورة البلد [90:11-14]" },
  { arabic: "ثُمَّ كَانَ مِنَ الَّذِينَ آمَنُوا وَتَوَاصَوْا بِالصَّبْرِ وَتَوَاصَوْا بِالْمَرْحَمَةِ ۝ أُولَٰئِكَ أَصْحَابُ الْمَيْمَنَةِ", english: "And then being of those who believed and advised one another to patience and advised one another to compassion. Those are the companions of the right.", reference: "سورة البلد [90:17-18]" },
  { arabic: "قَدْ أَفْلَحَ مَن زَكَّاهَا ۝ وَقَدْ خَابَ مَن دَسَّاهَا", english: "He has succeeded who purifies it, And he has failed who instills it with corruption.", reference: "سورة الشمس [91:9-10]" },
  { arabic: "فَأَمَّا مَنْ أَعْطَىٰ وَاتَّقَىٰ ۝ وَصَدَّقَ بِالْحُسْنَىٰ ۝ فَسَنُيَسِّرُهُ لِلْيُسْرَىٰ", english: "As for he who gives and fears Allah, And believes in the best reward, We will ease him toward ease.", reference: "سورة الليل [92:5-7]" },
  { arabic: "وَسَيُجَنَّبُهَا الْأَتْقَى ۝ الَّذِي يُؤْتِي مَالَهُ يَتَزَكَّىٰ", english: "But the righteous one will avoid it - He who gives his wealth to purify himself.", reference: "سورة الليل [92:17-18]" },
  { arabic: "وَالضُُّحَىٰ ۝ وَاللَّيْلِ إِذَا سَجَىٰ ۝ مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ", english: "By the morning brightness, And by the night when it covers with darkness, Your Lord has not taken leave of you, nor has He detested you.", reference: "سورة الضحى [93:1-3]" },
  { arabic: "وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ", english: "And the Hereafter is better for you than the first life.", reference: "سورة الضحى [93:4]" },
  { arabic: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ", english: "And your Lord is going to give you, and you will be satisfied.", reference: "سورة الضحى [93:5]" },
  { arabic: "أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ ۝ وَوَجَدَكَ ضَالًّا فَهَدَىٰ ۝ وَوَجَدَكَ عَائِلًا فَأَغْنَىٰ", english: "Did He not find you an orphan and give you refuge? And He found you lost and guided you, And He found you poor and made you self-sufficient.", reference: "سورة الضحى [93:6-8]" },
  { arabic: "فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ ۝ وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ ۝ وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ", english: "So as for the orphan, do not oppress him. And as for the petitioner, do not repel him. And as for the favor of your Lord, report it.", reference: "سورة الضحى [93:9-11]" },
  { arabic: "أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ ۝ وَوَضَعْنَا عَنكَ وِزْرَكَ ۝ الَّذِي أَنقَضَ ظَهْرَكَ ۝ وَرَفَعْنَا لَكَ ذِكْرَكَ", english: "Did We not expand for you, [O Muhammad], your breast? And We removed from you your burden Which weighed upon your back, And raised high for you your repute.", reference: "سورة الشرح [94:1-4]" },
  { arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا", english: "For indeed, with hardship comes ease. Indeed, with hardship comes ease.", reference: "سورة الشرح [94:5-6]" },
  { arabic: "فَإِذَا فَرَغْتَ فَانصَبْ ۝ وَإِلَىٰ رَبِّكَ فَارْغَب", english: "So when you have finished your duties, then stand up for worship, And to your Lord direct your longing.", reference: "سورة الشرح [94:7-8]" },
  { arabic: "لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ", english: "We have certainly created man in the best of stature.", reference: "سورة التين [95:4]" },
  { arabic: "أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ", english: "Is not Allah the most just of judges?", reference: "سورة التين [95:8]" },
  { arabic: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ۝ خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ", english: "Recite in the name of your Lord who created - Created man from a clinging substance.", reference: "سورة العلق [96:1-2]" },
  { arabic: "اقْرَأْ وَرَبُّكَ الْأَكْرَمُ ۝ الَّذِي عَلَّمَ بِالْقَلَمِ ۝ عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ", english: "Recite, and your Lord is the Most Generous - Who taught by the pen - Taught man that which he knew not.", reference: "سورة العلق [96:3-5]" },
  { arabic: "كَلَّا لَا تُطِعْهُ وَاسْجُدْ وَاقْتَرِب", english: "No! Do not obey him. But prostrate and draw near to Allah.", reference: "سورة العلق [96:19]" },
  { arabic: "إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ", english: "Indeed, We sent the Quran down during the Night of Decree.", reference: "سورة القدر [97:1]" },
  { arabic: "لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ", english: "The Night of Decree is better than a thousand months.", reference: "سورة القدر [97:3]" },
  { arabic: "تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍ ۝ سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ", english: "The angels and the Spirit descend therein by permission of their Lord for every matter. Peace it is until the emergence of dawn.", reference: "سورة القدر [97:4-5]" },
  { arabic: "رَضِيَ اللَّهُ عَنْهُمْ وَرَضُوا عَنْهُ ۚ ذَٰلِكَ لِمَنْ خَشِيَ رَبَّهُ", english: "Allah is pleased with them and they are pleased with Him. That is for whoever has feared his Lord.", reference: "سورة البينة [98:8]" },
  { arabic: "فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ ۝ وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ", english: "So whoever does an atom's weight of good will see it, And whoever does an atom's weight of evil will see it.", reference: "سورة الزلزلة [99:7-8]" },
  { arabic: "إِنَّ الْإِنسَانَ لِرَبِّهِ لَكَنُودٌ", english: "Indeed mankind, to his Lord, is ungrateful.", reference: "سورة العاديات [100:6]" },
  { arabic: "أَفَلَا يَعْلَمُ إِذَا بُعْثِرَ مَا فِي الْقُبُورِ ۝ وَحُصِّلَ مَا فِي الصُُّدُورِ ۝ إِنَّ رَبَّهُم بِهِمْ يَوْمَئِذٍ لَّخَبِيرٌ", english: "Does he not know that when the contents of the graves are scattered, And that within the breasts is obtained, Indeed, their Lord with them, that Day, is Fully Acquainted?", reference: "سورة العاديات [100:9-11]" },
  { arabic: "أَلْهَاكُمُ التَّكَاثُرُ ۝ حَتَّىٰ زُرْتُمُ الْمَقَابِرَ", english: "Competition in worldly increase diverts you, Until you visit the graveyards.", reference: "سورة التكاثر [102:1-2]" },
  { arabic: "ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ", english: "Then you will surely be asked that Day about pleasure.", reference: "سورة التكاثر [102:8]" },
  { arabic: "وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ ۝ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ", english: "By time, Indeed, mankind is in loss, Except for those who have believed and done righteous deeds and advised one another to truth and advised one another to patience.", reference: "سورة العصر [103:1-3]" },
  { arabic: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ۝ فَصَلِّ لِرَبِّكَ وَانْحَرۡ ۝ إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ", english: "Indeed, We have granted you, [O Muhammad], al-Kawthar. So pray to your Lord and sacrifice [to Him alone]. Indeed, your enemy is the one cut off.", reference: "سورة الكوثر [108:1-3]" },
  { arabic: "قُلْ يَا أَيُّهَا الْكَافِرُونَ ۝ لَا أَعْبُدُ مَا تَعْبُدُونَ ۝ ... ۝ لَكُمْ دِينُكُمْ وَلِيَ دِينِ", english: "Say, 'O disbelievers, I do not worship what you worship ... For you is your religion, and for me is my religion.'", reference: "سورة الكافرون [109:1-6]" },
  { arabic: "إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ ۝ وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا ۝ فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا", english: "When the victory of Allah has come and the conquest, And you see the people entering the religion of Allah in multitudes, Then exalt with praise of your Lord and ask forgiveness of Him. Indeed, He is ever Accepting of repentance.", reference: "سورة النصر [110:1-3]" },
  { arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", english: "Say, 'He is Allah, [who is] One, Allah, the Eternal Refuge. He neither begets nor is born, Nor is there to Him any equivalent.'", reference: "سورة الإخلاص [112:1-4]" },
  { arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ...", english: "Say, 'I seek refuge in the Lord of daybreak From the evil of that which He created...'", reference: "سورة الفلق [113:1-2]" },
  { arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ", english: "Say, 'I seek refuge in the Lord of mankind, The Sovereign of mankind, The God of mankind, From the evil of the retreating whisperer...'", reference: "سورة الناس [114:1-4]" },
  { arabic: "الم ۝ ذَلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ هُدًى لِلْمُتَّقِينَ", english: "Alif, Lam, Meim. This is the Book about which there is no doubt, a guidance for those conscious of Allah.", reference: "سورة البقرة [2:1-2]" },
  { arabic: "وَاتَّقُوا يَوْمًا تُرْجَعُونَ فِيهِ إِلَى اللَّهِ ثُمَّ تُوَفَّى كُلُّ نَفْسٍ مَا كَسَبَتْ وَهُمْ لَا يُظْلَمُونَ", english: "And fear a Day in which you will be returned to Allah. Then every soul will be compensated for what it earned, and they will not be treated unjustly.", reference: "سورة البقرة [2:281]" },
  { arabic: "شَهِدَ اللَّهُ أَنَّهُ لَا إِلَهَ إِلَّا هُوَ وَالْمَلَائِكَةُ وَأُولُو الْعِلْمِ قَائِمًا بِالْقِسْطِ", english: "Allah witnesses that there is no deity except Him, and [so do] the angels and those of knowledge - maintaining [creation] in justice.", reference: "سورة آل عمران [3:18]" },
  { arabic: "رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ", english: "Our Lord, forgive us our sins and the excess [committed] in our affairs and plant our firmly and give us victory over the disbelieving people.", reference: "سورة آل عمران [3:147]" },
  { arabic: "وَمَنْ يَعْمَلْ صَالِحًا مِنْ ذَكَرٍ أَوْ أُنْثَى وَهُوَ مُؤْمِنٌ فَأُولَئِكَ يَدْخُلُونَ الْجَنَّةَ وَلَا يُظْلَمُونَ نَقِيرًا", english: "And whoever does righteous deeds, whether male or female, while being a believer - those will enter Paradise and will not be wronged.", reference: "سورة النساء [4:124]" },
  { arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ لِلَّهِ شُهَدَاءَ بِالْقِسْطِ", english: "O you who have believed, be persistently standing firm for Allah, witnesses in justice.", reference: "سورة المائدة [5:8]" },
  { arabic: "وَإِنْ تَمْسَسْكَ اللَّهُ بِضُرٍّ فَلَا كَاشِفَ لَهُ إِلَّا هُوَ وَإِنْ تَمْسَسْكَ بِخَيْرٍ فَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", english: "And if Allah should touch you with adversity, there is none can remove it except Him.", reference: "سورة الأنعام [6:17]" },
  { arabic: "وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَى فَادْعُوهُ بِهَا وَذَرُوا الَّذِينَ يُلْحِدُونَ فِي أَسْمَائِهِ", english: "And to Allah belong the best names, so invoke Him by them.", reference: "سورة الأعراف [7:180]" },
  { arabic: "وَأَطِيعُوا اللَّهَ وَرَسُولَهُ وَلَا تَنَازَعُوا فَتَفْشَلُوا وَتَذْهَبَ رِيحُكُمْ وَاصْبِرُوا إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", english: "And obey Allah and His Messenger and do not dispute and thus lose courage. And be patient.", reference: "سورة الأنفال [8:46]" },
  { arabic: "التَّائِبُونَ الْعَابِدُونَ الْحَامِدُونَ السَّائِحُونَ الرَّاكِعُونَ السَّاجِدُونَ", english: "[The believers are] the repentant, the worshippers, the praisers, the travelers, the ruku', the sujood.", reference: "سورة التوبة [9:112]" },
  { arabic: "الر كِتَابٌ أُحْكِمَتْ آيَاتُهُ ثُمَّ فُصَّلَتْ مِنْ لَدُنْ حَكِيمٍ خَبِيرٍ", english: "Alif, Lam, Ra. [This is] a Book whose verses are perfected and then presented in detail.", reference: "سورة هود [11:1]" },
  { arabic: "رَبِّ قَدْ آتَيْتَنِي مِنَ الْمُلْكِ وَعَلَّمْتَنِي مِنْ تَأْوِيلِ الْأَحَادِيثِ", english: "My Lord, You have given me of sovereignty and taught me of the interpretation of dreams.", reference: "سورة يوسف [12:101]" },
  { arabic: "وَسَخَّرَ لَكُمُ الشَّمْسَ وَالْقَمَرَ دَائِبَيْنِ وَسَخَّرَ لَكُمُ الَّيْلَ وَالنَّهَارَ", english: "And He has subjected for you the sun and the moon, continuous, and has subjected for you the night and the day.", reference: "سورة إبراهيم [14:33]" },
  { arabic: "وَلَقَدْ نَعْلَمُ أَنَّكَ يَضِيقُ صَدْرُكَ بِمَا يَقُولُونَ فَسَبِّحْ بِحَمْدِ رَبِّكَ وَكُنْ مِنَ السَّاجِدِينَ", english: "And We already know that your breast is constrained by what they say. So exalt with praise of your Lord.", reference: "سورة الحجر [15:97-98]" },
  { arabic: "وَقُلْ رَبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ", english: "And say, 'My Lord, cause me to enter a sound entrance and to exit a sound exit.'", reference: "سورة الإسراء [17:80]" },
  { arabic: "طَه ۝ مَا أَنْزَلْنَا عَلَيْكَ الْقُرْآنَ لِتَشْقَى", english: "Ta, Ha. We have not revealed to you the Quran that you would be distressed.", reference: "سورة طه [20:1-2]" },
  { arabic: "وَقُلْ رَبِّ زِدْنِي عِلْمًا", english: "And say, 'My Lord, increase me in knowledge.'", reference: "سورة طه [20:114]" },
  { arabic: "وَذَا النُّونِ إِذْ ذَهَبَ مُغَاضِبًا فَظَنَّ أنْ لَنْ نَقْدِرَ عَلَيْهِ فَنَادَى فِي الظُّلُمَاتِ", english: "And [mention] the man of the fish, when he went off in anger and called out within the darknesses.", reference: "سورة الأنبياء [21:87]" },
  { arabic: "قَدْ أَفْلَحَ الْمُؤْمِنُونَ ۝ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ", english: "Certainly will the believers have succeeded: Who are during their prayer humbly submissive.", reference: "سورة المؤمنون [23:1-2]" },
  { arabic: "اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ ۚ مَثَلُ نُورِهِ كَمِشْكَاةٍ فِيهَا مِصْبَاحٍ", english: "Allah is the Light of the heavens and the earth. The example of His light is like a niche within which is a lamp.", reference: "سورة النور [24:35]" },
  { arabic: "وَتَوَكَّلْ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ وَسَبِّحْ بِحَمْدِهِ", english: "And rely upon the Ever-Living who does not die, and exalt [Allah] with His praise.", reference: "سورة الفرقان [25:58]" },
  { arabic: "أَمَّنْ يُجِيبُ الْمُضْطَرَّ إِذَا دَعَاهُ وَيَكْشِفُ السُّوءَ", english: "Is not He who responds to the desperate one when he calls upon Him and removes adversity?", reference: "سورة النمل [27:62]" },
  { arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً", english: "And of His signs is that He created for you from yourselves mates that you may find tranquility in them.", reference: "سورة الروم [30:21]" },
  { arabic: "إِنَّمَا يُؤْمِنُ بِآيَاتِنَا الَّذِينَ إِذَا ذُكِرُوا بِهَا خَرُّوا سُجَّدًا", english: "Only those believe in Our verses who, when they are reminded by them, fall down in prostration.", reference: "سورة السجدة [32:15]" },
  { arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللَّهَ ذِكْرًا كَثِيرًا ۝ وَسَبِّحُوهُ بُكْرَةً وَأَصِيلًا", english: "O you who have believed, remember Allah with much remembrance. And exalt Him morning and afternoon.", reference: "سورة الأحزاب [33:41-42]" }
];
