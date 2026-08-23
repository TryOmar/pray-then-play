// ==========================================================================
// PRAY THEN PLAY — PROFESSIONAL MULTI-LANGUAGE & RTL ENGINE (v2.0)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. Language Definitions & Complete 10-Language Translation Dictionary
  // ------------------------------------------------------------------------
  const languageMeta = {
    en: { name: 'English', native: 'English', sub: 'Global', flag: 'assets/flags/gb.svg', dir: 'ltr' },
    ar: { name: 'Arabic', native: 'العربية', sub: 'Arabic', flag: 'assets/flags/sa.svg', dir: 'rtl', rtl: true },
    ur: { name: 'Urdu', native: 'اردو', sub: 'Urdu', flag: 'assets/flags/pk.svg', dir: 'rtl', rtl: true },
    tr: { name: 'Turkish', native: 'Türkçe', sub: 'Turkish', flag: 'assets/flags/tr.svg', dir: 'ltr' },
    fr: { name: 'French', native: 'Français', sub: 'French', flag: 'assets/flags/fr.svg', dir: 'ltr' },
    de: { name: 'German', native: 'Deutsch', sub: 'German', flag: 'assets/flags/de.svg', dir: 'ltr' },
    es: { name: 'Spanish', native: 'Español', sub: 'Spanish', flag: 'assets/flags/es.svg', dir: 'ltr' },
    id: { name: 'Indonesian', native: 'Bahasa Indonesia', sub: 'Indonesian', flag: 'assets/flags/id.svg', dir: 'ltr' },
    ms: { name: 'Malay', native: 'Bahasa Melayu', sub: 'Malay', flag: 'assets/flags/my.svg', dir: 'ltr' },
    ru: { name: 'Russian', native: 'Русский', sub: 'Russian', flag: 'assets/flags/ru.svg', dir: 'ltr' }
  };

  const prayerNamesMap = {
    en: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha', next: ' (NEXT)', in: 'in', min: 'm', adhan_at: 'Adhan at', ends_at: 'Window ends' },
    ar: { fajr: 'الفجر', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء', next: ' (التالية)', in: 'خلال', min: 'د', adhan_at: 'الأذان عند', ends_at: 'ينتهي الوقت' },
    ur: { fajr: 'فجر', dhuhr: 'ظہر', asr: 'عصر', maghrib: 'مغرب', isha: 'عشاء', next: ' (اگلی)', in: 'میں', min: 'منٹ', adhan_at: 'اذان کا وقت', ends_at: 'وقت کا اختتام' },
    tr: { fajr: 'İmsak', dhuhr: 'Öğle', asr: 'İkindi', maghrib: 'Akşam', isha: 'Yatsı', next: ' (SONRAKİ)', in: 'sonra', min: 'dk', adhan_at: 'Ezan vakti', ends_at: 'Vakit sonu' },
    fr: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha', next: ' (SUIVANTE)', in: 'dans', min: 'm', adhan_at: 'Adhan à', ends_at: 'Fin du temps' },
    de: { fajr: 'Fadschr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Ischa', next: ' (NÄCHSTES)', in: 'in', min: 'Min', adhan_at: 'Adhan um', ends_at: 'Fenster endet' },
    es: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha', next: ' (SIGUIENTE)', in: 'en', min: 'm', adhan_at: 'Adhan a las', ends_at: 'Termina a las' },
    id: { fajr: 'Subuh', dhuhr: 'Dzuhur', asr: 'Ashar', maghrib: 'Maghrib', isha: 'Isya', next: ' (BERIKUTNYA)', in: 'dalam', min: 'm', adhan_at: 'Adzan pukul', ends_at: 'Batas waktu' },
    ms: { fajr: 'Subuh', dhuhr: 'Zohor', asr: 'Asar', maghrib: 'Maghrib', isha: 'Isyak', next: ' (SETERUSNYA)', in: 'dalam', min: 'm', adhan_at: 'Azan pada', ends_at: 'Tamat waktu' },
    ru: { fajr: 'Фаджр', dhuhr: 'Зухр', asr: 'Аср', maghrib: 'Магриб', isha: 'Иша', next: ' (СЛЕДУЮЩИЙ)', in: 'через', min: 'мин', adhan_at: 'Азан в', ends_at: 'Время до' }
  };

  const siteTranslations = {
    en: {
      "nav.game_check": "Game Check",
      "nav.showcase": "Showcase",
      "nav.features": "Features",
      "nav.planner": "Planner",
      "nav.downloads": "Downloads",
      "nav.discord": "Discord",
      "nav.support": "Support",
      "nav.faq": "FAQ",
      "nav.try_free": "Try Free",
      "nav.web_app": "Web App",
      "nav.download": "Download",
      "nav.select_language": "Select Language",
      "hero.badge": "Free & Open Source • Android, Web & Windows",
      "hero.title_p1": "Never miss a prayer",
      "hero.title_p2": "while gaming.",
      "hero.subtitle": "Know instantly if you have time for one more match before the Adhan. Smart queue safety checks, zero lag, and 100% offline privacy.",
      "hero.btn_apk_sub": "Google Play Store • Official App",
      "hero.btn_apk_main": "Get on Google Play",
      "hero.btn_web_sub": "Instant Preview • 0 MB",
      "hero.btn_web_main": "Test Web Simulator",
      "hero.btn_win_sub": "Windows 10 / 11 (64-bit)",
      "hero.btn_win_main": "Download Windows (15 MB)",
      "hero.btn_gh_sub": "MIT Licensed • 100% Free",
      "hero.btn_gh_main": "GitHub Repository",
      "hero.stat_cpu": "0.0% CPU Impact",
      "hero.stat_ram": "< 45 MB RAM",
      "hero.stat_offline": "100% Offline & Private",
      "hero.stat_themes": "20+ Games Supported",
      "hero.hud_next_prayer_label": "NEXT PRAYER",
      "hero.hud_now": "NOW",
      "verdict.safe_caps": "SAFE TO PLAY",
      "verdict.caution_caps": "CAUTION",
      "verdict.risky_caps": "PRAY FIRST",
      "verdict.good_one_match": "Good for 1 match",
      "verdict.overtime_risk": "Overtime risk",
      "verdict.adhan_imminent": "Adhan imminent",
      "activities.tag": "LIVE GAMING COMPANION",
      "activities.title": "Queue Check & Safe Activities",
      "activities.subtitle": "Pick any game below. We evaluate all game modes in real time against your live prayer countdown to show what you can safely play right now.",
      "activities.timeline_title": "24H PRAYER & GAMING TIMELINE",
      "activities.timeline_sub": "Live astronomical Salah schedule & safe gaming windows",
      "activities.timeline_live": "LIVE NOW",
      "activities.now": "NOW",
      "activities.legend_safe": "Safe Gaming",
      "activities.legend_buffer": "Wudu Buffer",
      "activities.legend_prayer": "Prayer Break",
      "activities.filter_all": "All Games",
      "activities.filter_fps": "FPS / Tactical",
      "activities.filter_moba": "MOBA",
      "activities.filter_br": "Battle Royale",
      "activities.filter_casual": "Casual & Co-Op",
      "activities.filter_mobile": "Mobile Titles",
      "activities.wudu_buffer": "Wudu Buffer:",
      "activities.buf_quick": "5m Quick",
      "activities.buf_balanced": "10m Balanced",
      "activities.buf_strict": "15m Strict",
      "showcase.tag": "APP INTERFACE SHOWCASE",
      "showcase.title": "Crafted for Gamers, Built for Salah",
      "showcase.subtitle": "Take a look inside Pray Then Play across mobile, desktop, and home screen widgets.",
      "showcase.card1_title": "Live Salah Dashboard",
      "showcase.card1_desc": "24H timeline bar with live pulse needle and quick queue status.",
      "showcase.card2_title": "Smart Queue Check",
      "showcase.card2_desc": "Instant safety verdicts with overtime risk and activity buffers.",
      "showcase.card3_title": "12-Week Habit Heatmap",
      "showcase.card3_desc": "GitHub-style 5-prayer matrix with streak tracking and reflection notes.",
      "showcase.card4_title": "4 Android Home Widgets",
      "showcase.card4_desc": "Command Center, 5-column timeline, safe modes, and quick badge.",
      "features.tag": "ENGINEERED FOR PEAK DISCIPLINE",
      "features.title": "Zero Compromises on Salah or Gaming",
      "features.subtitle": "A fast, focused companion that runs silently in the background without affecting your gaming performance.",
      "features.bento1_tag": "ASTRONOMICAL ACCURACY",
      "features.bento1_title": "24-Hour Salah Timeline & Global Cities",
      "features.bento1_desc": "Astronomical calculations with 8+ methods (MWL, Makkah, Egypt, Karachi, ISNA, Diyanet).",
      "features.btn_autodetect": "Auto-Detect",
      "features.location_privacy": "100% Client-Side • Calculated in your browser • Zero tracking or server storage",
      "features.bento2_tag": "PERFORMANCE",
      "features.bento2_title": "System Tray & Zero Lag",
      "features.bento2_desc": "Sits quietly in your Windows tray with native toasts and 0% CPU impact.",
      "features.telemetry_cpu": "CPU Usage",
      "features.telemetry_ram": "Memory",
      "features.telemetry_fps": "In-Game FPS Impact",
      "features.bento3_tag": "HABIT TRACKING",
      "features.bento3_title": "Consistency Heatmap",
      "features.bento3_desc": "GitHub-style streak engine to track on-time daily prayers throughout the year.",
      "features.streak_label": "18-Day Streak",
      "features.ontime_label": "94% On-time",
      "features.bento4_tag": "AESTHETICS & LIGHTING",
      "features.bento4_title": "11-Theme Matrix & Dynamic Sunrise Auto-Switch",
      "features.bento4_desc": "Click any theme below to preview the color accents in real time:",
      "features.bento5_tag": "PRIVACY FIRST",
      "features.bento5_title": "100% Offline & Private",
      "features.bento5_desc": "Zero tracking, zero analytics, ephemeral GPS, and 100% local device storage.",
      "features.priv_no_account": "No Account Required",
      "features.priv_gps": "Ephemeral On-Device GPS",
      "features.priv_mit": "Open Source MIT",
      "features.bento6_tag": "INTERNATIONALIZATION (i18n)",
      "features.bento6_badge": "Bi-directional RTL Engine",
      "features.bento6_title": "Global Multilingual & Native RTL Engine (10 Languages)",
      "features.bento6_desc": "Click any language flag below to switch the full website language and preview live bidirectional RTL rendering:",
      "planner.tag": "SESSION STRATEGY",
      "planner.title": "Interactive Session Timeline Planner",
      "planner.subtitle": "Simulate multi-hour gaming sessions to map out safe gaming intervals with built-in Salah pauses and 15-minute resumption points.",
      "planner.slider_title": "Planned Gaming Session Length",
      "planner.slider_desc": "Select your planned playtime to generate an on-time Salah roadmap",
      "planner.quick_set": "Quick Set:",
      "planner.tick_1": "1h (Quick Warmup)",
      "planner.tick_2": "3.5h (Standard Session)",
      "planner.tick_3": "6h (Extended)",
      "planner.tick_4": "12h (All-Day Marathon)",
      "downloads.tag": "CROSS-PLATFORM & OPEN SOURCE",
      "downloads.title": "Get Pray Then Play",
      "downloads.subtitle": "Choose your platform, simulate instantly in your browser without downloads, or inspect the 100% open-source code.",
      "downloads.android_popular": "Flagship Mobile App",
      "downloads.android_title": "Android Mobile",
      "downloads.android_tag": "Google Play & Direct APK • Android 8.0+",
      "downloads.android_desc": "Your primary pocket companion with 4 glance home-screen widgets, live in-match HUD, and habit streak heatmap.",
      "downloads.android_feat1": "Direct APK Download (v2.0.1)",
      "downloads.android_feat2": "4 Native Android AppWidgets",
      "downloads.android_feat3": "Official Google Play Store Release",
      "downloads.android_gplay_btn": "Get on Google Play",
      "downloads.android_btn": "Direct APK (68.1 MB)",
      "downloads.web_badge": "Instant Try • 0 MB",
      "downloads.web_title": "Web Simulator",
      "downloads.web_tag": "Any Browser • Zero Install",
      "downloads.web_desc": "Test exactly how the mobile app looks and feels in real time directly in your browser with zero downloads.",
      "downloads.web_feat1": "Instant Full App Simulation",
      "downloads.web_feat2": "Custom Game Duration Studio",
      "downloads.web_feat3": "Runs 100% offline in browser",
      "downloads.web_btn": "Launch Web Simulator",
      "downloads.win_title": "Windows Desktop",
      "downloads.win_tag": "Windows 10 / 11 (64-bit)",
      "downloads.win_desc": "Background system tray companion with native notifications, startup launch, and 0% CPU impact.",
      "downloads.win_feat1": "1-Click Setup Installer (.exe)",
      "downloads.win_feat2": "Live tray tooltip countdown",
      "downloads.win_feat3": "100% Offline & Zero Lag",
      "downloads.win_btn": "Download Setup (15.3 MB)",
      "downloads.github_title": "Open Source Code",
      "downloads.github_tag": "MIT Licensed • Transparency",
      "downloads.github_desc": "Audit our zero-tracking architecture, astronomical algorithms, and Flutter codebase directly on GitHub.",
      "downloads.github_feat1": "100% Auditable & Transparent",
      "downloads.github_feat2": "Zero telemetry / tracking code",
      "downloads.github_feat3": "Star & Fork on GitHub",
      "downloads.github_btn": "Inspect GitHub Code",
      "discord.tag": "COMMUNITY & SQUADS",
      "discord.title": "Squad up before Salah",
      "discord.desc": "Join thousands of Muslim gamers worldwide. Squad up for ranked matches, get Adhan reminders from our Discord bot in squad voice channels, and track community streaks.",
      "discord.feat_lfg": "LFG Matchmaking",
      "discord.feat_alerts": "Adhan Alerts",
      "discord.feat_voice": "Voice Lounges",
      "discord.btn": "Join Discord Sanctuary",
      "discord.bot_title": "Pray Then Play Bot",
      "discord.bot_badge": "BOT",
      "sponsors.tag": "OPEN SOURCE & COMMUNITY DRIVEN",
      "sponsors.title": "Support & Sponsorship",
      "sponsors.subtitle": "Pray Then Play is 100% free, privacy-first, and non-commercial. Your sponsorship helps support continuous updates, server costs, and multi-platform development.",
      "sponsors.gh_name": "GitHub Sponsors",
      "sponsors.gh_tag": "Open Source Sponsor",
      "sponsors.gh_desc": "Direct monthly or one-time open-source sponsorship through GitHub with zero platform processing fees.",
      "sponsors.gh_btn": "Sponsor on GitHub",
      "sponsors.bmc_badge": "Recommended",
      "sponsors.bmc_name": "Buy Me a Coffee",
      "sponsors.bmc_tag": "Quick Support",
      "sponsors.bmc_desc": "Support ongoing development with a quick one-time coffee or become an ongoing community supporter.",
      "sponsors.bmc_btn": "Buy Me a Coffee",
      "sponsors.paypal_name": "PayPal",
      "sponsors.paypal_tag": "Direct Contribution",
      "sponsors.paypal_desc": "Send direct contributions via PayPal to assist with server infrastructure and continuous updates.",
      "sponsors.paypal_btn": "Donate via PayPal",
      "sponsors.footer_tag": "100% Free & Open Source",
      "sponsors.footer_desc": "Support continuous updates, server infrastructure, and cross-platform releases:",
      "faq.tag": "FREQUENTLY ASKED QUESTIONS",
      "faq.title": "Everything You Need to Know",
      "faq.q1": "How does the Queue Safety calculation work?",
      "faq.a1": "It adds your game's estimated match duration to your chosen safety buffer (e.g. 10m for Wudu and Sunnah) and compares it against the exact minutes remaining until the next Adhan. If your game would extend into the buffer or miss the prayer, it alerts you immediately with color-coded verdicts (Safe, Caution, or Risky).",
      "faq.q2": "Which calculation methods and Asr juristics are supported?",
      "faq.a2": "Supports all major global standards including Egyptian General Authority of Survey, Muslim World League (MWL), ISNA (North America), Umm al-Qura (Makkah), University of Karachi, Diyanet (Turkey), and Gulf Region / Dubai, with both Standard (Shafi'i/Maliki/Hanbali) and Hanafi Asr juristic methods.",
      "faq.q3": "Does the desktop app cause lag or drop FPS in games?",
      "faq.a3": "No. It uses 0.0% CPU when idle in the Windows system tray and less than 40 MB of RAM. Your frame rates in Valorant, CS2, or Warzone remain 100% unaffected.",
      "faq.q4": "Is my location or prayer data uploaded to any server?",
      "faq.a4": "No. Pray Then Play is 100% offline-first. All prayer calculations and consistency heatmap logs are processed and stored strictly on your local machine.",
      "faq.q5": "Can I add custom games and game modes?",
      "faq.a5": "Yes! In addition to 20+ preconfigured AAA titles, the app features a Custom Game Studio where you can add any title, set custom minimum/typical/maximum durations, and configure pausable flags.",
      "footer.ayah_ar": "حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ وَقُومُوا لِلَّهِ قَانِتِينَ",
      "footer.ayah_translation": "\"Guard strictly your prayers, especially the middle prayer, and stand before Allah with devotion.\" (Surah Al-Baqarah 2:238)",
      "footer.brand": "Pray Then Play • Gaming Salah Companion",
      "footer.copy": "© 2026 Pray Then Play Ecosystem. Open source under MIT License."
    },
    ar: {
      "nav.game_check": "فحص اللعب",
      "nav.showcase": "استعراض التطبيق",
      "nav.features": "المميزات",
      "nav.planner": "مخطط الجلسة",
      "nav.downloads": "التحميل",
      "nav.discord": "ديسكورد",
      "nav.support": "الدعم والتبرع",
      "nav.faq": "الأسئلة الشائعة",
      "nav.try_free": "جرّب مجاناً",
      "nav.web_app": "تطبيق الويب",
      "nav.download": "تحميل",
      "nav.select_language": "اختر اللغة / Language",
      "hero.badge": "مجاني ومفتوح المصدر • أندرويد، ويب، وويندوز",
      "hero.title_p1": "العب براحتك،",
      "hero.title_p2": "وصلِّ في وقتك.",
      "hero.subtitle": "اعرف فوراً هل يمديك تلعب قيم كامل قبل الأذان ولا لأ. فحص ذكي لأمان الطوابير، خفيف جداً على الجهاز وبدون إعلانات.",
      "hero.btn_apk_sub": "متجر Google Play • التطبيق الرسمي",
      "hero.btn_apk_main": "تنزيل من Google Play",
      "hero.btn_web_sub": "تجربة فورية • 0 ميجابايت",
      "hero.btn_web_main": "تشغيل المحاكي الفوري",
      "hero.btn_win_sub": "ويندوز 10 / 11 (64 بت)",
      "hero.btn_win_main": "تحميل للويندوز (15 ميجا)",
      "hero.btn_gh_sub": "ترخيص MIT • مجاني بالكامل",
      "hero.btn_gh_main": "مستودع GitHub المفتوح",
      "hero.stat_cpu": "0.0% استهلاك المعالج",
      "hero.stat_ram": "< 45 ميجابايت رام",
      "hero.stat_offline": "100% بدون إنترنت وخصوصية تامة",
      "hero.stat_themes": "دعم أكثر من 20 لعبة",
      "hero.hud_next_prayer_label": "الصلاة القادمة",
      "hero.hud_now": "الآن",
      "verdict.safe_caps": "آمن للعب",
      "verdict.caution_caps": "تحذير / وقت ضيق",
      "verdict.risky_caps": "صلِّ أولاً",
      "verdict.good_one_match": "وقت كافٍ لمباراة كاملة",
      "verdict.overtime_risk": "خطر التمديد والوقت الإضافي",
      "verdict.adhan_imminent": "الأذان قريب جداً",
      "activities.tag": "رفيق اللعب والصلاة المباشر",
      "activities.title": "فحص الطابور والأنشطة الآمنة",
      "activities.subtitle": "اختر أي لعبة أدناه. نقوم بتقييم جميع أطوار اللعب لحظياً مقارنة بالوقت المتبقي حتى الأذان لنوضح ما يمكنك لعبه بأمان الآن.",
      "activities.timeline_title": "الخط الزمني للصلوات والألعاب (24 ساعة)",
      "activities.timeline_sub": "الجدول الزمني الفلكي المباشر لمواقيت الصلاة وفترات اللعب الآمن",
      "activities.timeline_live": "مباشر الآن",
      "activities.now": "الآن",
      "activities.legend_safe": "لعب آمن",
      "activities.legend_buffer": "هامش الوضوء",
      "activities.legend_prayer": "وقت الصلاة",
      "activities.filter_all": "كل الألعاب",
      "activities.filter_fps": "تصويب / تكتيكي",
      "activities.filter_moba": "موبا (MOBA)",
      "activities.filter_br": "باتل رويال",
      "activities.filter_casual": "عادية وتعاونية",
      "activities.filter_mobile": "ألعاب الهواتف",
      "activities.wudu_buffer": "هامش الوضوء والاستعداد:",
      "activities.buf_quick": "5د سريع",
      "activities.buf_balanced": "10د متوازن",
      "activities.buf_strict": "15د مشدد",
      "showcase.tag": "استعراض واجهات التطبيق",
      "showcase.title": "صُمم للاعبين، وبُني لتعظيم الصلاة",
      "showcase.subtitle": "نظرة شاملة داخل تطبيق صلِّ ثم العب عبر الهواتف، الحواسيب، والودجات الذكية.",
      "showcase.card1_title": "لوحة الصلاة المباشرة",
      "showcase.card1_desc": "شريط زمني 24 ساعة مع مؤشر نبضي لحالة الصلاة وحالة الطابور.",
      "showcase.card2_title": "الفحص الذكي للطابور",
      "showcase.card2_desc": "قرارات فورية بالأمان مع حساب مخاطر الوقت الإضافي وهوامش الوضوء.",
      "showcase.card3_title": "مصفوفة الالتزام لـ 12 أسبوعاً",
      "showcase.card3_desc": "سجل شبيه بـ GitHub للصلوات الخمس اليومية مع عداد الأيام المتتالية.",
      "showcase.card4_title": "4 ودجات أندرويد أصلية",
      "showcase.card4_desc": "مركز القيادة، شريط زمني خماسي، الأنماط الآمنة، والوسام السريع.",
      "features.tag": "هندسة لانضباط إيماني ورياضي",
      "features.title": "لا مساومة على صلاتك ولا على متعتك",
      "features.subtitle": "رفيق سريع وخفيف يعمل بصمت في الخلفية دون أي تأثير على أداء ألعابك.",
      "features.bento1_tag": "دقة فلكية معتمدة",
      "features.bento1_title": "شريط أوقات الصلاة لـ 24 ساعة والمدن العالمية",
      "features.bento1_desc": "حسابات فلكية دقيقة مع 8+ هيئات معتمدة (رابطة العالم الإسلامي، أم القرى، المساحة المصرية، كراتشي، ديانت، وغيرها).",
      "features.btn_autodetect": "تحديد تلقائي",
      "features.location_privacy": "100% معالجة محلية بالكامل • تُحسب في متصفحك دون تتبع أو رفع بيانات لخوادم",
      "features.bento2_tag": "الأداء وسرعة الاستجابة",
      "features.bento2_title": "شريط المهام بدون أي تأخير أو هبوط بالفريمات",
      "features.bento2_desc": "يعمل بهدوء في صينية النظام (System Tray) مع إشعارات أصلية و0% تأثير على المعالج.",
      "features.telemetry_cpu": "استهلاك المعالج",
      "features.telemetry_ram": "استهلاك الرام",
      "features.telemetry_fps": "التأثير على الفريمات (FPS)",
      "features.bento3_tag": "بناء العادات ومتابعة الاستمرارية",
      "features.bento3_title": "خريطة الالتزام الحرارية",
      "features.bento3_desc": "محرك تتبع متطور يسجل أداء الصلوات في وقتها على مدار العام.",
      "features.streak_label": "سلسلة 18 يوماً متتالياً",
      "features.ontime_label": "94% في الوقت",
      "features.bento4_tag": "الجماليات والمظهر",
      "features.bento4_title": "11 ثيماً احترافياً والتبديل التلقائي مع شروق الشمس",
      "features.bento4_desc": "انقر على أي ثيم لمعاينة الألوان المضيئة مباشرة:",
      "features.bento5_tag": "الخصوصية في المقام الأول",
      "features.bento5_title": "100% بدون إنترنت وخصوصية مطلقة",
      "features.bento5_desc": "بدون حسابات، بدون إعلانات، بدون تتبع، وتخزين محلي آمن بالكامل على جهازك.",
      "features.priv_no_account": "لا يتطلب إنشاء حساب",
      "features.priv_gps": "تحديد الموقع مؤقت ومحلي",
      "features.priv_mit": "مفتوح المصدر بالكامل (MIT)",
      "features.bento6_tag": "التدويل واللغات العالمية (i18n)",
      "features.bento6_badge": "محرك ثنائي الاتجاه RTL و LTR",
      "features.bento6_title": "دعم كامل لـ 10 لغات عالمية مع محرك RTL احترافي",
      "features.bento6_desc": "انقر على علم أي لغة لتبديل لغة الموقع بالكامل ومعاينة التوافق الكامل مع الاتجاه من اليمين لليسار:",
      "planner.tag": "تخطيط جلسات اللعب",
      "planner.title": "مخطط الخط الزمني التفاعلي للجلسات",
      "planner.subtitle": "حاكي جلسات لعب لعدة ساعات لتقسيم فترات اللعب الآمنة وفترات أداء الصلاة مع إمكانية الاستئناف بعد 15 دقيقة.",
      "planner.slider_title": "مدة جلسة اللعب المخططة",
      "planner.slider_desc": "حدد عدد الساعات المرغوبة لتوليد خارطة طريق متوافقة مع مواقيت الصلاة",
      "planner.quick_set": "خيارات سريعة:",
      "planner.tick_1": "1س (إحماء سريع)",
      "planner.tick_2": "3.5س (جلسة قياسية)",
      "planner.tick_3": "6س (جلسة مطولة)",
      "planner.tick_4": "12س (ماراثون يوم كامل)",
      "downloads.tag": "منصات متعددة ومفتوح المصدر",
      "downloads.title": "احصل على صلِّ ثم العب",
      "downloads.subtitle": "اختر منصتك، أو جرب التطبيق فوراً عبر المتصفح دون أي تحميل، أو راجع الكود المفتوح المصدر.",
      "downloads.android_popular": "التطبيق الأساسي للهواتف",
      "downloads.android_title": "أندرويد للهواتف",
      "downloads.android_tag": "متجر Google Play و APK مباشر • أندرويد 8.0+",
      "downloads.android_desc": "رفيقك اليومي الأساسي مع 4 ودجات للشاشة الرئيسية، لوحة أمان أثناء اللعب، وخريطة التزام بالصلاة.",
      "downloads.android_feat1": "تحميل مباشر لملف APK (v2.0.1)",
      "downloads.android_feat2": "4 ودجات أصلية لنظام أندرويد",
      "downloads.android_feat3": "متوفر رسمياً على متجر Google Play",
      "downloads.android_gplay_btn": "تنزيل من Google Play",
      "downloads.android_btn": "ملف APK مباشر (68.1 ميجابايت)",
      "downloads.web_badge": "تجربة فورية • 0 ميجا",
      "downloads.web_title": "محاكي المتصفح الفوري",
      "downloads.web_tag": "أي متصفح • بدون تثبيت",
      "downloads.web_desc": "جرّب التطبيق بكافة ميزاته فوراً على متصفحك دون الحاجة لتحميل أو تثبيت أي ملفات.",
      "downloads.web_feat1": "محاكاة فورية لكافة ميزات التطبيق",
      "downloads.web_feat2": "استوديو مخصص لضبط أوقات ألعابك",
      "downloads.web_feat3": "يعمل بالكامل دون إنترنت عبر LocalStorage",
      "downloads.web_btn": "تشغيل المحاكي الفوري",
      "downloads.win_title": "ويندوز للكمبيوتر",
      "downloads.win_tag": "Windows 10 / 11 (64-bit)",
      "downloads.win_desc": "رفيق خفيف لشريط المهام مع إشعارات أصلية، تشغيل مع النظام، واستهلاك 0% من المعالج.",
      "downloads.win_feat1": "مثبت بنقرة واحدة (.exe)",
      "downloads.win_feat2": "عداد تنازلي مباشر على أيقونة الشريط",
      "downloads.win_feat3": "100% دون إنترنت وبدون أي لاج",
      "downloads.win_btn": "تحميل المثبت (15.3 ميجابايت)",
      "downloads.github_title": "الكود المصدري المفتوح",
      "downloads.github_tag": "ترخيص MIT • شفافية تامة",
      "downloads.github_desc": "راجع خوارزميات الحساب الفلكي، وضمانة عدم التتبع، وكود التطبيق كاملاً عبر GitHub.",
      "downloads.github_feat1": "شفاف وقابل للمراجعة والتدقيق ١٠٠٪",
      "downloads.github_feat2": "خالٍ تماماً من التتبع أو الإعلانات",
      "downloads.github_feat3": "ضع نجمة أو ساهم على GitHub",
      "downloads.github_btn": "استعرض الكود على GitHub",
      "discord.tag": "المجتمع والفرق",
      "discord.title": "شكّل فريقك واستعد للصلاة",
      "discord.desc": "انضم لآلاف اللاعبين المسلمين حول العالم. ابحث عن أعضاء لفريقك في المباريات التنافسية، واستقبل تنبيهات الأذان في قنوات ديسكورد الصوتية وتتبع سلاسل الالتزام الجماعية.",
      "discord.feat_lfg": "البحث عن فرق (LFG)",
      "discord.feat_alerts": "تنبيهات الأذان الصوتية",
      "discord.feat_voice": "غرف صوتية للعب",
      "discord.btn": "الانضمام لسيرفر ديسكورد",
      "discord.bot_title": "بوت صلِّ ثم العب",
      "discord.bot_badge": "بوت",
      "sponsors.tag": "مشروع مفتوح المصدر ومدعوم مجتمعياً",
      "sponsors.title": "الدعم والرعاية",
      "sponsors.subtitle": "تطبيق صلِّ ثم العب مجاني بالكامل، غير تجاري، ويحافظ على خصوصيتك. دعمك يساهم في تغطية تكاليف الخوادم والتطوير المستمر لجميع المنصات.",
      "sponsors.gh_name": "GitHub Sponsors",
      "sponsors.gh_tag": "رعاية المصادر المفتوحة",
      "sponsors.gh_desc": "دعم شهري أو لمرة واحدة عبر GitHub دون اقتطاع أي رسوم وسيطة.",
      "sponsors.gh_btn": "دعم عبر GitHub",
      "sponsors.bmc_badge": "موصى به",
      "sponsors.bmc_name": "Buy Me a Coffee",
      "sponsors.bmc_tag": "دعم سريع",
      "sponsors.bmc_desc": "ادعم التطوير السريع بكوب قهوة رمزي أو انضم لقائمة الداعمين المستمرين.",
      "sponsors.bmc_btn": "دعم عبر Buy Me a Coffee",
      "sponsors.paypal_name": "PayPal",
      "sponsors.paypal_tag": "مساهمة مباشرة",
      "sponsors.paypal_desc": "إرسال مساهمة فورية عبر PayPal لتطوير الخوادم والتحديثات الدورية.",
      "sponsors.paypal_btn": "تبرع عبر PayPal",
      "sponsors.footer_tag": "مجاني ومفتوح المصدر ١٠٠٪",
      "sponsors.footer_desc": "ادعم التطوير المستمر وتكاليف البنية التحتية والتحديثات لجميع المنصات:",
      "faq.tag": "الأسئلة المتكررة",
      "faq.title": "كل ما تود معرفته عن التطبيق",
      "faq.q1": "كيف تعمل عملية حساب أمان الطابور (Queue Safety)؟",
      "faq.a1": "يجمع التطبيق المدة المقدرة للعبة مع هامش الأمان الذي تحدده (مثل 10 دقائق للوضوء وسنة الصلاة) ويقارن المجموع بالدقائق المتبقية حتى الأذان القادم. إذا كانت المباراة ستتداخل مع الصلاة، فإنه ينبهك فوراً بقرارات ملونة (آمن، تحذير، أو خطر).",
      "faq.q2": "ما هي طرق الحساب الفلكية والمذاهب المدعومة؟",
      "faq.a2": "يدعم التطبيق جميع المعايير العالمية الرئيسية بما فيها الهيئة المصرية العامة للمساحة، رابطة العالم الإسلامي، أم القرى بمكة، جامعة كراتشي، ديانت التركية، وISNA بأمريكا، مع دعم مذهب الجمهور والمذهب الحنفي لحساب وقت العصر.",
      "faq.q3": "هل يسبب تطبيق الويندوز أي بطء أو هبوط في الفريمات؟",
      "faq.a3": "إطلاقاً. يستهلك التطبيق 0.0% من المعالج أثناء عمله في الخلفية وأقل من 40 ميجابايت من الرام، فلا يؤثر أبداً على أدائك في ألعاب مثل Valorant أو CS2 أو Warzone.",
      "faq.q4": "هل تُرفع بيانات موقعي الجغرافي أو صلواتي إلى أي خادم؟",
      "faq.a4": "كلا، التطبيق مبني بمبدأ الخصوصية المطلقة (Offline-First). جميع الحسابات وسجلات الصلوات تُعالج وتُخزن محلياً فقط على جهازك.",
      "faq.q5": "هل يمكنني إضافة ألعاب وأطوار مخصصة غير الموجودة مسبقاً؟",
      "faq.a5": "نعم! بالإضافة إلى أكثر من 20 لعبة شهيرة جاهزة، يتضمن التطبيق استوديو متكاملاً لإضافة أي لعبة وتحديد مدتها وميزاتها بدقة.",
      "footer.ayah_ar": "حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ وَقُومُوا لِلَّهِ قَانِتِينَ",
      "footer.ayah_translation": "«حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ وَقُومُوا لِلَّهِ قَانِتِينَ» (سورة البقرة 2:238)",
      "footer.brand": "صلِّ ثم العب • رفيق الصلاة واللعب للمسلمين",
      "footer.copy": "© 2026 منظومة صلِّ ثم العب. مفتوح المصدر تحت رخصة MIT."
    },
    ur: {
      "nav.game_check": "گیم چیک",
      "nav.showcase": "ایپ ڈیمو",
      "nav.features": "خصوصیات",
      "nav.planner": "سیشن پلانر",
      "nav.downloads": "ڈاؤن لوڈ",
      "nav.discord": "ڈسکارڈ",
      "nav.support": "مدد اور تعاون",
      "nav.faq": "سوالات",
      "nav.try_free": "مفت آزمائیں",
      "nav.web_app": "ویب ایپ",
      "nav.download": "ڈاؤن لوڈ کریں",
      "nav.select_language": "زبان منتخب کریں / Language",
      "hero.badge": "مفت اور اوپن سورس • ونڈوز، اینڈرائیڈ اور ویب",
      "hero.title_p1": "نماز بھی وقت پر،",
      "hero.title_p2": "گیم بھی سکون سے۔",
      "hero.subtitle": "اذان سے پہلے اگلا میچ شروع کرنے سے پہلے فوری جانیں کہ کتنا وقت باقی ہے۔ انتہائی تیز رفتار، بغیر انٹرنیٹ اور مکمل پرائیویسی کے ساتھ۔",
      "hero.btn_win_sub": "ونڈوز 10 / 11",
      "hero.btn_win_main": "ڈاؤن لوڈ .exe (15 MB)",
      "hero.btn_apk_sub": "گوگل پلے اسٹور • آفیشل ایپ",
      "hero.btn_apk_main": "Google Play سے حاصل کریں",
      "hero.btn_web_sub": "بغیر انسٹالیشن",
      "hero.btn_web_main": "ویب کھولیں",
      "hero.stat_cpu": "0.0% سی پی یو کا استعمال",
      "hero.stat_ram": "< 45 MB ریم",
      "hero.stat_offline": "100% آف لائن اور محفوظ",
      "hero.stat_themes": "20+ گیمز سپورٹڈ",
      "hero.hud_next_prayer_label": "اگلی نماز",
      "hero.hud_now": "ابھی",
      "verdict.safe_caps": "کھیلنا محفوظ ہے",
      "verdict.caution_caps": "احتیاط کریں",
      "verdict.risky_caps": "پہلے نماز پڑھیں",
      "verdict.good_one_match": "1 میچ کے لیے وقت کافی ہے",
      "verdict.overtime_risk": "اوور ٹائم کا خطرہ ہے",
      "verdict.adhan_imminent": "اذان کا وقت قریب ہے",
      "activities.tag": "لائیو گیمنگ اور نماز کا ساتھی",
      "activities.title": "میچ کی حفاظت اور محفوظ سرگرمیاں",
      "activities.subtitle": "نیچے سے کوئی بھی گیم منتخب کریں۔ ہم نماز کے وقت کے مطابق حقیقی وقت میں بتاتے ہیں کہ آپ ابھی کون سا موڈ محفوظ طریقے سے کھیل سکتے ہیں۔",
      "activities.filter_all": "تمام گیمز",
      "activities.filter_fps": "ایف پی ایس / ٹیکٹیکل",
      "activities.filter_moba": "موبا (MOBA)",
      "activities.filter_br": "بیٹل رائل",
      "activities.filter_casual": "کیژول اور کو-آپ",
      "activities.filter_mobile": "موبائل گیمز",
      "activities.wudu_buffer": "وضو اور تیاری کا وقت:",
      "activities.buf_quick": "5 منٹ تیز",
      "activities.buf_balanced": "10 منٹ متوازن",
      "activities.buf_strict": "15 منٹ مکمل",
      "showcase.tag": "ایپ انٹرفیس کا نظارہ",
      "showcase.title": "گیمرز کے لیے تیار، نماز کی حفاظت کے لیے وقف",
      "showcase.subtitle": "موبائل، ڈیسک ٹاپ اور ہوم اسکرین وجیٹس پر پہلے نماز پھر کھیل کا تجربہ کریں۔",
      "showcase.card1_title": "لائیو نماز ڈیش بورڈ",
      "showcase.card1_desc": "24 گھنٹے ٹائم لائن بار اور قطار کی براہ راست حیثیت۔",
      "showcase.card2_title": "اسمارٹ کیو چیک",
      "showcase.card2_desc": "اوور ٹائم رسک اور وضو کے وقت کے ساتھ فوری حفاظتی فیصلے جاری کریں۔",
      "showcase.card3_title": "12 ہفتوں کا ہیٹ میپ",
      "showcase.card3_desc": "پانچوں نمازوں کا گٹ ہب اسٹائل ٹریکر اور روزانہ کا ریکارڈ۔",
      "showcase.card4_title": "4 اینڈرائیڈ ہوم وجیٹس",
      "showcase.card4_desc": "کمانڈ سینٹر، 5 کالم ٹائم لائن، محفوظ موڈز، اور کوئیک بیج۔",
      "features.tag": "مکمل نظم و ضبط کی ضمانت",
      "features.title": "نہ نماز پر سمجھوتہ، نہ گیمنگ کے شوق پر",
      "features.subtitle": "ایک تیز رفتار ساتھی جو پس منظر میں خاموشی سے چلتا ہے اور گیمنگ کی رفتار پر کوئی اثر نہیں ڈالتا۔",
      "features.bento1_tag": "فلکیاتی درستگی",
      "features.bento1_title": "24 گھنٹے نماز ٹائم لائن اور عالمی شہر",
      "features.bento1_desc": "معروف اداروں (کراچی یونیورسٹی، ام القری، رابطہ عالم اسلامی وغیرہ) کے مطابق فلکیاتی حساب۔",
      "features.btn_autodetect": "خودکار تلاش",
      "features.location_privacy": "100% لوکل براؤزر پراسیسنگ • ڈیٹا کسی سرور پر محفوظ نہیں ہوتا",
      "features.bento2_tag": "شاندار کارکردگی",
      "features.bento2_title": "سسٹم ٹرے اور صفر لیگ",
      "features.bento2_desc": "ونڈوز سسٹم ٹرے میں خاموشی سے رہتا ہے اور 0% سی پی یو استعمال کرتا ہے۔",
      "features.telemetry_cpu": "سی پی یو استعمال",
      "features.telemetry_ram": "میموری (RAM)",
      "features.telemetry_fps": "گیمنگ فریم ریٹ پر اثر",
      "features.bento3_tag": "نماز کی پابندی",
      "features.bento3_title": "مسلسل ریکارڈ کا ہیٹ میپ",
      "features.bento3_desc": "سال بھر میں نمازوں کی وقت پر ادائیگی کا شاندار ریکارڈ ٹریکر۔",
      "features.streak_label": "18 دن کا تسلسل",
      "features.ontime_label": "94% وقت پر",
      "features.bento4_tag": "خوبصورت تھیمز",
      "features.bento4_title": "11 تھیمز اور سورج کے ساتھ خودکار تبدیلی",
      "features.bento4_desc": "رنگوں اور تھیمز کو فوری دیکھنے کے لیے کسی بھی تھیم پر کلک کریں:",
      "features.bento5_tag": "پرائیویسی پہلے",
      "features.bento5_title": "100% آف لائن اور نجی",
      "features.bento5_desc": "کوئی لاگ ان درکار نہیں، کوئی اشتہارات نہیں، تمام ڈیٹا صرف آپ کی ڈیوائس پر رہتا ہے۔",
      "features.priv_no_account": "اکاؤنٹ کی ضرورت نہیں",
      "features.priv_gps": "عارضی آن ڈیوائس لوکیشن",
      "features.priv_mit": "اوپن سورس MIT لائسنس",
      "features.bento6_tag": "کثیر لسانی سپورٹ (i18n)",
      "features.bento6_badge": "دوطرفہ RTL انجن",
      "features.bento6_title": "10 عالمی زبانوں اور دائیں سے بائیں (RTL) کا مکمل نظام",
      "features.bento6_desc": "ویب سائٹ کی مکمل زبان تبدیل کرنے کے لیے کسی بھی جھنڈے پر کلک کریں:",
      "planner.tag": "گیمنگ کا لائحہ عمل",
      "planner.title": "انٹرایکٹو سیشن ٹائم لائن پلانر",
      "planner.subtitle": "کئی گھنٹوں کے گیمنگ سیشنز کی منصوبہ بندی کریں اور نماز کے وقفوں کے ساتھ کھیل جاری رکھیں۔",
      "planner.slider_title": "منصوبہ بند گیمنگ سیشن کا دورانیہ",
      "planner.slider_desc": "نمازوں کے اوقات کے مطابق شیڈول بنانے کے لیے وقت منتخب کریں",
      "planner.quick_set": "فوری منتخب کریں:",
      "planner.tick_1": "1 گھنٹہ (وارم اپ)",
      "planner.tick_2": "3.5 گھنٹے (معیاری)",
      "planner.tick_3": "6 گھنٹے (طویل سیشن)",
      "downloads.tag": "ہر پلیٹ فارم پر",
      "downloads.title": "پہلے نماز پھر کھیل ڈاؤن لوڈ کریں",
      "downloads.subtitle": "ونڈوز، اینڈرائیڈ اور کسی بھی جدید براؤزر میں دستیاب ہے۔",
      "downloads.win_popular": "سب سے زیادہ مقبول",
      "downloads.win_title": "ونڈوز ڈیسک ٹاپ",
      "downloads.win_tag": "Windows 10 / 11 (64-bit)",
      "downloads.win_desc": "سسٹم ٹرے میں پس منظر ساتھی، سسٹم کے ساتھ خودکار اسٹارٹ اور صفر لیگ۔",
      "downloads.win_feat1": "1 کلک انسٹالر (.exe)",
      "downloads.win_feat2": "ٹرے ٹول ٹپ لائیو کاؤنٹ ڈاؤن",
      "downloads.win_feat3": "آف لائن شہر اور جی پی ایس حساب",
      "downloads.win_btn": "سیٹ اپ ڈاؤن لوڈ کریں (15.3 MB)",
      "downloads.android_title": "اینڈرائیڈ موبائل",
      "downloads.android_tag": "Android 8.0+ (ARM64 / Universal)",
      "downloads.android_desc": "4 ہوم اسکرین وجیٹس، لائیو میچ ڈیش بورڈ، اور نماز کا ہیٹ میپ۔",
      "downloads.android_feat1": "براہ راست APK ڈاؤن لوڈ (v2.0.1)",
      "downloads.android_feat2": "4 جدید اینڈرائیڈ وجیٹس",
      "downloads.android_feat3": "گوگل پلے اسٹور پر باضابطہ دستیاب",
      "downloads.android_gplay_btn": "Google Play سے حاصل کریں",
      "downloads.android_btn": "براہ راست APK (68.1 MB)",
      "downloads.web_title": "ویب کلائنٹ",
      "downloads.web_tag": "کوئی بھی جدید براؤزر",
      "downloads.web_desc": "بغیر انسٹالیشن، لوکل اسٹوریج سپورٹ اور مکمل انٹرفیس کسٹمائزیشن۔",
      "downloads.web_feat1": "فوری براؤزر رسائی",
      "downloads.web_feat2": "لوکل اسٹوریج کے ذریعے 100% آف لائن",
      "downloads.web_feat3": "PWA انسٹالیشن سپورٹ",
      "downloads.web_btn": "ویب ایپ چلائیں",
      "discord.tag": "کمیونٹی اور اسکواڈز",
      "discord.title": "نماز سے پہلے ٹیم بنائیں",
      "discord.desc": "دنیا بھر کے ہزاروں مسلمان گیمرز کے ساتھ شامل ہوں۔ ڈسکارڈ پر اسکواڈ بنائیں اور اذان کے بروقت الرٹس حاصل کریں۔",
      "discord.feat_lfg": "ٹیم کی تلاش (LFG)",
      "discord.feat_alerts": "اذان کے الرٹس",
      "discord.feat_voice": "وائس چینلز",
      "discord.btn": "ڈسکارڈ میں شامل ہوں",
      "discord.bot_title": "پرے دین پلے بوٹ",
      "discord.bot_badge": "بوٹ",
      "sponsors.tag": "اوپن سورس اور کمیونٹی فنڈڈ",
      "sponsors.title": "حمایت اور تعاون",
      "sponsors.subtitle": "یہ ایپ 100% مفت، غیر تجارتی اور محفوظ ہے۔ آپ کا تعاون سرور کے اخراجات اور ایپ کی ترقی کے لیے مددگار ہے۔",
      "sponsors.gh_name": "GitHub Sponsors",
      "sponsors.gh_tag": "اوپن سورس اسپانسر",
      "sponsors.gh_desc": "گٹ ہب کے ذریعے براہ راست ماہانہ یا یکمشت مالی تعاون۔",
      "sponsors.gh_btn": "GitHub پر سپورٹ کریں",
      "sponsors.bmc_badge": "تجویز کردہ",
      "sponsors.bmc_name": "Buy Me a Coffee",
      "sponsors.bmc_tag": "فوری تعاون",
      "sponsors.bmc_desc": "ایک چھوٹی سی کافی کے ذریعے فوری تعاون پیش کریں۔",
      "sponsors.bmc_btn": "Buy Me a Coffee پر سپورٹ کریں",
      "sponsors.paypal_name": "PayPal",
      "sponsors.paypal_tag": "براہ راست حصہ داری",
      "sponsors.paypal_desc": "سرور اور اپ ڈیٹس کے لیے پے پال سے فوری تعاون بھیجیں۔",
      "sponsors.paypal_btn": "PayPal کے ذریعے تعاون کریں",
      "faq.tag": "اکثر پوچھے جانے والے سوالات",
      "faq.title": "تمام ضروری معلومات",
      "faq.q1": "میچ کی حفاظت کا حساب کیسے لگایا جاتا ہے؟",
      "faq.a1": "یہ آپ کی گیم کے تخمینہ وقت میں آپ کے منتخب کردہ وضو کے بفر (جیسے 10 منٹ) کو شامل کر کے اگلی اذان کے وقت سے موازنہ کرتا ہے۔ اگر میچ نماز کے وقت کو متاثر کرے تو یہ فوری الرٹ دیتا ہے۔",
      "faq.q2": "کون سے طریقے اور فقہی حسابات سپورٹڈ ہیں؟",
      "faq.a2": "جامعہ علوم اسلامیہ کراچی، رابطہ عالم اسلامی، ام القری مکہ، مصری سروے، اور ترکی دیانت کے ساتھ ساتھ شافعی اور حنفی دونوں فقہی طریقے شامل ہیں۔",
      "faq.q3": "کیا ڈیسک ٹاپ ایپ گیمز میں لیگ یا فریم ڈراپ پیدا کرتی ہے؟",
      "faq.a3": "ہرگز نہیں۔ یہ بیک گراؤنڈ میں 0.0% سی پی یو اور 40MB سے کم ریم لیتی ہے، اس لیے آپ کی گیمنگ کی رفتار پر کوئی فرق نہیں پڑتا۔",
      "faq.q4": "کیا میرا لوکیشن یا نماز کا ڈیٹا سرور پر اپ لوڈ ہوتا ہے؟",
      "faq.a4": "نہیں۔ پرے دین پلے مکمل طور پر آف لائن چلتی ہے اور تمام ڈیٹا صرف آپ کی ڈیوائس پر محفوظ رہتا ہے۔",
      "faq.q5": "کیا میں اپنی کسٹم گیمز اور موڈز شامل کر سکتا ہوں؟",
      "faq.a5": "جی ہاں! 20 سے زائد مشہور گیمز کے علاوہ آپ کسٹم گیم اسٹوڈیو میں کوئی بھی نئی گیم اور اس کے راؤنڈ کا وقت درج کر سکتے ہیں۔",
      "footer.ayah_ar": "حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ وَقُومُوا لِلَّهِ قَانِتِينَ",
      "footer.ayah_translation": "\"سب نمازوں کی نگہبانی کرو خصوصاً درمیانی نماز کی، اور اللہ کے حضور با ادب کھڑے رہا کرو۔\" (سورۃ البقرہ 2:238)",
      "footer.brand": "پہلے نماز پھر کھیل • گیمنگ اور نماز کا ساتھی",
      "footer.copy": "© 2026 پہلے نماز پھر کھیل ایکوسسٹم۔ اوپن سورس MIT لائسنس۔"
    },
    tr: {
      "nav.game_check": "Oyun Kontrolü",
      "nav.showcase": "Vitrin",
      "nav.features": "Özellikler",
      "nav.planner": "Planlayıcı",
      "nav.downloads": "İndir",
      "nav.discord": "Discord",
      "nav.support": "Destek",
      "nav.faq": "SSS",
      "nav.web_app": "Web Uygulaması",
      "nav.download": "Hemen İndir",
      "nav.select_language": "Dil Seçin / Language",
      "hero.badge": "Ücretsiz ve Açık Kaynak • Windows, Android & Web",
      "hero.title_p1": "Oyunu rahat oyna,",
      "hero.title_p2": "namazını vaktinde kıl.",
      "hero.subtitle": "Ezandan önce bir maç daha atıp atamayacağını anında öğren. Sıfır gecikme, hafif ve %100 çevrimdışı gizlilik.",
      "hero.btn_win_sub": "Windows 10 / 11",
      "hero.btn_win_main": "İndir .exe (15 MB)",
      "hero.btn_apk_sub": "Doğrudan APK",
      "hero.btn_apk_main": "Android İndir",
      "hero.btn_web_sub": "Kurulumsuz",
      "hero.btn_web_main": "Web'i Aç",
      "hero.stat_cpu": "%0.0 İşlemci Etkisi",
      "hero.stat_ram": "< 45 MB Bellek",
      "hero.stat_offline": "%100 Çevrimdışı ve Gizli",
      "hero.stat_themes": "20+ Oyun Desteklenir",
      "hero.hud_next_prayer_label": "SONRAKİ NAMAZ",
      "hero.hud_now": "ŞİMDİ",
      "verdict.safe_caps": "OYNAYABİLİRSİNİZ",
      "verdict.caution_caps": "DİKKAT / UZAMA RİSKİ",
      "verdict.risky_caps": "ÖNCE NAMAZ KILIN",
      "verdict.good_one_match": "1 maç için vakit yeterli",
      "verdict.overtime_risk": "Uzatma riski var",
      "verdict.adhan_imminent": "Ezan vakti çok yakın",
      "activities.tag": "CANLI OYUNCU REHBERİ",
      "activities.title": "Sıra Kontrolü ve Güvenli Oyunlar",
      "activities.subtitle": "Aşağıdan bir oyun seçin. Maç modlarını canlı ezan vaktinize göre anında analiz edelim.",
      "activities.filter_all": "Tüm Oyunlar",
      "activities.filter_fps": "FPS / Taktiksel",
      "activities.filter_moba": "MOBA",
      "activities.filter_br": "Battle Royale",
      "activities.filter_casual": "Gündelik & Co-Op",
      "activities.filter_mobile": "Mobil Oyunlar",
      "activities.wudu_buffer": "Abdest & Hazırlık Payı:",
      "activities.buf_quick": "5dk Hızlı",
      "activities.buf_balanced": "10dk Dengeli",
      "activities.buf_strict": "15dk Titiz",
      "showcase.tag": "UYGULAMA ARAYÜZÜ",
      "showcase.title": "Oyuncular İçin Tasarlandı, Namaz İçin İnşa Edildi",
      "showcase.subtitle": "Mobil, masaüstü ve ana ekran widget'larında Pray Then Play deneyimini inceleyin.",
      "showcase.card1_title": "Canlı Namaz Paneli",
      "showcase.card1_desc": "24 saatlik zaman çizelgesi ve anlık sıra güvenlik durumu.",
      "showcase.card2_title": "Akıllı Sıra Kontrolü",
      "showcase.card2_desc": "Uzatma riskleri ve abdest payı hesaplayan anlık güvenlik kararları.",
      "showcase.card3_title": "12 Haftalık Alışkanlık Haritası",
      "showcase.card3_desc": "GitHub tarzı 5 vakit namaz takip matrisi ve günlük seri sayacı.",
      "showcase.card4_title": "4 Yerel Android Widget'ı",
      "showcase.card4_desc": "Komuta Merkezi, 5 sütunlu zaman çizelgesi ve hızlı rozetler.",
      "features.tag": "ÜSTÜN DİSİPLİN MİMARİSİ",
      "features.title": "Ne Namazdan Ne Oyundan Taviz Verin",
      "features.subtitle": "Oyun performansınızı asla düşürmeden arka planda sessizce çalışan hafif bir yardımcı.",
      "features.bento1_tag": "ASTRONOMİK HASSASİYET",
      "features.bento1_title": "24 Saatlik Namaz Çizelgesi ve Küresel Şehirler",
      "features.bento1_desc": "Diyanet İşleri, Dünya İslam Birliği ve Mısır Otoritesi dahil 8+ yöntemle hassas hesaplama.",
      "features.btn_autodetect": "Otomatik Bul",
      "features.location_privacy": "%100 Tarayıcıda Hesaplanır • Sunucularda veri depolanmaz",
      "features.bento2_tag": "PERFORMANS",
      "features.bento2_title": "Sistem Tepsisi ve Sıfır FPS Kaybı",
      "features.bento2_desc": "Windows sistem tepsisinde sessizce bekler, %0 işlemci harcar.",
      "features.telemetry_cpu": "İşlemci Kullanımı",
      "features.telemetry_ram": "Bellek Kullanımı",
      "features.telemetry_fps": "Oyuna FPS Etkisi",
      "features.bento3_tag": "ALIŞKANLIK TAKİBİ",
      "features.bento3_title": "Namaz Devamlılık Haritası",
      "features.bento3_desc": "Yıl boyunca vaktinde kılınan namazları takip eden streak motoru.",
      "features.streak_label": "18 Günlük Seri",
      "features.ontime_label": "%94 Vaktinde",
      "features.bento4_tag": "ESTETİK VE TEMALAR",
      "features.bento4_title": "11 Tema ve Güneşle Otomatik Değişim",
      "features.bento4_desc": "Temaları ve renkleri canlı önizlemek için tıklayın:",
      "features.bento5_tag": "ÖNCE GİZLİLİK",
      "features.bento5_title": "%100 Çevrimdışı ve Gizli",
      "features.bento5_desc": "Hesap açma yok, takip yok, tüm veriler tamamen cihazınızda kalır.",
      "features.priv_no_account": "Hesap Gerekmez",
      "features.priv_gps": "Geçici Cihaz İçi GPS",
      "features.priv_mit": "Açık Kaynak MIT",
      "features.bento6_tag": "ULUSLARARASILAŞTIRMA (i18n)",
      "features.bento6_badge": "Çift Yönlü RTL Motoru",
      "features.bento6_title": "10 Dünya Dili ve Yerel RTL / LTR Desteği",
      "features.bento6_desc": "Tüm sitenin dilini değiştirmek ve canlı çift yönlü motoru test etmek için bir bayrağa tıklayın:",
      "planner.tag": "OYUN STRATEJİSİ",
      "planner.title": "İnteraktif Oturum Planlayıcı",
      "planner.subtitle": "Namaz araları ve 15 dakikalık devam noktalarıyla çok saatlik oyun oturumları planlayın.",
      "planner.slider_title": "Planlanan Oyun Süresi",
      "planner.slider_desc": "Namaz vakitlerine uyumlu yol haritası çıkarmak için süreyi seçin",
      "planner.quick_set": "Hızlı Seçim:",
      "planner.tick_1": "1s (Hızlı Isınma)",
      "planner.tick_2": "3.5s (Standart Oturum)",
      "planner.tick_3": "6s (Maraton)",
      "downloads.tag": "TÜM PLATFORMLARDA",
      "downloads.title": "Pray Then Play'i İndirin",
      "downloads.subtitle": "Windows, Android ve tüm modern tarayıcılarda anında kullanılabilir.",
      "downloads.win_popular": "En Çok Tercih Edilen",
      "downloads.win_title": "Windows Masaüstü",
      "downloads.win_tag": "Windows 10 / 11 (64-bit)",
      "downloads.win_desc": "Sistem tepsisi arkadaşı, bildirimler ve %0 CPU kullanımı.",
      "downloads.win_feat1": "Tek tıkla kurulum (.exe)",
      "downloads.win_feat2": "Tepsi simgesinde canlı geri sayım",
      "downloads.win_feat3": "İnternetsiz GPS ve şehir hesabı",
      "downloads.win_btn": "Kurulumu İndir (15.3 MB)",
      "downloads.android_title": "Android Mobil",
      "downloads.android_tag": "Android 8.0+ (ARM64 / Universal)",
      "downloads.android_desc": "4 ana ekran widget'ı, canlı maç içi HUD ve namaz takip matrisi.",
      "downloads.android_feat1": "Doğrudan APK İndir (v2.0.1)",
      "downloads.android_feat2": "4 Yerel Android Widget'ı",
      "downloads.android_feat3": "%100 Çevrimdışı ve Gizli",
      "downloads.android_btn": "APK İndir (68.1 MB)",
      "downloads.web_title": "Web İstemcisi",
      "downloads.web_tag": "Tüm Modern Tarayıcılar",
      "downloads.web_desc": "Kurulum gerektirmeyen, yerel depolamalı ve hızlı sıra kontrolü sürümü.",
      "downloads.web_feat1": "Anında tarayıcı erişimi",
      "downloads.web_feat2": "LocalStorage ile %100 çevrimdışı",
      "downloads.web_feat3": "PWA olarak yüklenebilir",
      "downloads.web_btn": "Web Uygulamasını Aç",
      "discord.tag": "TOPLULUK VE TAKIMLAR",
      "discord.title": "Namazdan Önce Takımını Kur",
      "discord.desc": "Dünya çapında binlerce Müslüman oyuncuya katıl. Sıralı maçlar için takım arkadaşı bul, sesli odalarda ezan bildirimleri al.",
      "discord.feat_lfg": "Takım Arama (LFG)",
      "discord.feat_alerts": "Ezan Uyarıları",
      "discord.feat_voice": "Sesli Odalar",
      "discord.btn": "Discord'a Katıl",
      "discord.bot_title": "Pray Then Play Bot",
      "discord.bot_badge": "BOT",
      "sponsors.tag": "AÇIK KAYNAK & TOPLULUK DESTEKLİ",
      "sponsors.title": "Destek ve Sponsorluk",
      "sponsors.subtitle": "Pray Then Play %100 ücretsiz, gizlilik odaklı ve ticarileşmemiş bir projedir.",
      "sponsors.gh_name": "GitHub Sponsors",
      "sponsors.gh_tag": "Açık Kaynak Sponsorluğu",
      "sponsors.gh_desc": "GitHub üzerinden komisyonsuz doğrudan aylık veya tek seferlik destek.",
      "sponsors.gh_btn": "GitHub'da Destekle",
      "sponsors.bmc_badge": "Önerilen",
      "sponsors.bmc_name": "Buy Me a Coffee",
      "sponsors.bmc_tag": "Hızlı Destek",
      "sponsors.bmc_desc": "Bir kahve ısmarlayarak geliştirmeye anında katkıda bulunun.",
      "sponsors.bmc_btn": "Buy Me a Coffee ile Destekle",
      "sponsors.paypal_name": "PayPal",
      "sponsors.paypal_tag": "Doğrudan Katkı",
      "sponsors.paypal_desc": "Sunucu altyapısı ve güncellemeler için doğrudan PayPal ile destek gönderin.",
      "sponsors.paypal_btn": "PayPal ile Bağış Yap",
      "faq.tag": "SIKÇA SORULAN SORULAR",
      "faq.title": "Bilmeniz Gereken Her Şey",
      "faq.q1": "Sıra Güvenlik hesaplaması nasıl çalışır?",
      "faq.a1": "Oyunun tahmini süresini seçtiğiniz abdest payı (örn. 10 dk) ile toplar ve sonraki ezana kalan dakikayla karşılaştırır. Maçınız namaz vaktini aşacaksa sizi renkli uyarılarla hemen uyarır.",
      "faq.q2": "Hangi hesaplama yöntemleri destekleniyor?",
      "faq.a2": "Türkiye Diyanet İşleri, Dünya İslam Birliği (MWL), Mısır Otoritesi, Karaçi Üniversitesi ve ISNA dahil tüm standartlar ile Şafii ve Hanefi ikindi vakitleri desteklenir.",
      "faq.q3": "Masaüstü uygulaması oyunlarda FPS düşüşü yapar mı?",
      "faq.a3": "Hayır. Sistem tepsisinde boştayken %0.0 CPU ve 40 MB'tan az RAM kullanır. Valorant veya CS2 oyunlarınızdaki kare hızına hiçbir etkisi olmaz.",
      "faq.q4": "Konum veya namaz verilerim sunucuya yükleniyor mu?",
      "faq.a4": "Hayır. Pray Then Play tamamen çevrimdışı çalışır. Tüm hesaplamalar sadece cihazınızda gerçekleşir.",
      "faq.q5": "Özel oyunlar ve modlar ekleyebilir miyim?",
      "faq.a5": "Evet! Hazır 20+ oyunun yanı sıra Özel Oyun Stüdyosu'nda dilediğiniz oyunu ve mod süresini tanımlayabilirsiniz.",
      "footer.ayah_ar": "حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ وَقُومُوا لِلَّهِ قَانِتِينَ",
      "footer.ayah_translation": "\"Namazlara ve orta namaza devam edin. Allah'a saygı ve bağlılık içinde namaz kılın.\" (Bakara Suresi 2:238)",
      "footer.brand": "Pray Then Play • Oyuncu Namaz Arkadaşı",
      "footer.copy": "© 2026 Pray Then Play Ekosistemi. MIT Lisansı ile açık kaynak."
    }
  };

  // Duplicate fallbacks for other languages (fr, de, es, id, ms, ru) using English base structure and rich localized headers
  const otherLangs = ['fr', 'de', 'es', 'id', 'ms', 'ru'];
  const baseHeaders = {
    fr: { game_check: "Vérif Jeu", showcase: "Aperçu", features: "Fonctions", planner: "Planning", downloads: "Téléchargements", web_app: "App Web", download: "Télécharger", title_p1: "Matchs classés.", title_p2: "Prières à l'heure.", subtitle: "Le compagnon intelligent des gamers musulmans. Sachez avec précision si vous pouvez lancer une partie avant l'Adhan." },
    de: { game_check: "Spiel-Check", showcase: "Vorschau", features: "Funktionen", planner: "Planer", downloads: "Downloads", web_app: "Web App", download: "Herunterladen", title_p1: "Ranked Matches.", title_p2: "Pünktliches Gebet.", subtitle: "Der smarte Begleiter für muslimische Gamer. Wisse mit mathematischer Präzision, ob ein Match vor dem Adhan noch passt." },
    es: { game_check: "Verificar Juego", showcase: "Galería", features: "Funciones", planner: "Planificador", downloads: "Descargas", web_app: "App Web", download: "Descargar", title_p1: "Partidas clasificatorias.", title_p2: "Oración puntual.", subtitle: "El compañero inteligente para gamers musulmanes. Sabe con precisión si puedes jugar otra partida antes del Adhan." },
    id: { game_check: "Cek Game", showcase: "Tampilan", features: "Fitur", planner: "Perencana", downloads: "Unduh", web_app: "Aplikasi Web", download: "Unduh Sekarang", title_p1: "Push Rank Lancar.", title_p2: "Shalat Tepat Waktu.", subtitle: "Pendamping cerdas untuk gamers muslim. Ketahui dengan presisi apakah masih sempat main satu match sebelum Adzan." },
    ms: { game_check: "Semak Game", showcase: "Pameran", features: "Ciri-ciri", planner: "Perancang", downloads: "Muat Turun", web_app: "Aplikasi Web", download: "Muat Turun", title_p1: "Perlawanan Ranked.", title_p2: "Solat Tepat Waktu.", subtitle: "Teman pintar untuk pemain game muslim. Ketahui dengan tepat sama ada anda sempat bermain sebelum Azan." },
    ru: { game_check: "Проверка Игры", showcase: "Обзор", features: "Функции", planner: "Планировщик", downloads: "Скачать", web_app: "Веб-версия", download: "Скачать", title_p1: "Рейтинговые матчи.", title_p2: "Намаз вовремя.", subtitle: "Умный компаньон для мусульманских геймеров. Узнайте с точностью, успеете ли вы сыграть матч до наступления Азана." }
  };

  otherLangs.forEach(langCode => {
    siteTranslations[langCode] = { ...siteTranslations.en };
    if (baseHeaders[langCode]) {
      const bh = baseHeaders[langCode];
      siteTranslations[langCode]["nav.game_check"] = bh.game_check;
      siteTranslations[langCode]["nav.showcase"] = bh.showcase;
      siteTranslations[langCode]["nav.features"] = bh.features;
      siteTranslations[langCode]["nav.planner"] = bh.planner;
      siteTranslations[langCode]["nav.downloads"] = bh.downloads;
      siteTranslations[langCode]["nav.web_app"] = bh.web_app;
      siteTranslations[langCode]["nav.download"] = bh.download;
      siteTranslations[langCode]["hero.title_p1"] = bh.title_p1;
      siteTranslations[langCode]["hero.title_p2"] = bh.title_p2;
      siteTranslations[langCode]["hero.subtitle"] = bh.subtitle;
    }
  });

  // ------------------------------------------------------------------------
  // 2. Global State & DOM Element Caches
  // ------------------------------------------------------------------------
  let currentActiveLang = 'en';

  const cityScheduleData = {
    // Egypt & North Africa
    cairo: { name: 'Cairo, Egypt', lat: 30.0444, lng: 31.2357, method: 5, fajr: '4:42 AM', dhuhr: '12:59 PM', asr: '4:36 PM', maghrib: '7:28 PM', isha: '8:48 PM' },
    alexandria: { name: 'Alexandria, Egypt', lat: 31.2001, lng: 29.9187, method: 5 },
    casablanca: { name: 'Casablanca, Morocco', lat: 33.5731, lng: -7.5898, method: 3 },
    algiers: { name: 'Algiers, Algeria', lat: 36.7538, lng: 3.0588, method: 3 },
    tunis: { name: 'Tunis, Tunisia', lat: 36.8065, lng: 10.1815, method: 3 },
    tripoli: { name: 'Tripoli, Libya', lat: 32.8872, lng: 13.1913, method: 5 },

    // Saudi Arabia & Gulf
    makkah: { name: 'Makkah, Saudi Arabia', lat: 21.3891, lng: 39.8579, method: 4, fajr: '4:52 AM', dhuhr: '12:22 PM', asr: '3:45 PM', maghrib: '6:42 PM', isha: '8:12 PM' },
    madinah: { name: 'Madinah, Saudi Arabia', lat: 24.5247, lng: 39.5692, method: 4 },
    riyadh: { name: 'Riyadh, Saudi Arabia', lat: 24.7136, lng: 46.6753, method: 4, fajr: '4:15 AM', dhuhr: '12:05 PM', asr: '3:32 PM', maghrib: '6:27 PM', isha: '7:57 PM' },
    jeddah: { name: 'Jeddah, Saudi Arabia', lat: 21.5433, lng: 39.1728, method: 4 },
    dubai: { name: 'Dubai, UAE', lat: 25.2048, lng: 55.2708, method: 4 },
    abudhabi: { name: 'Abu Dhabi, UAE', lat: 24.4539, lng: 54.3773, method: 4 },
    doha: { name: 'Doha, Qatar', lat: 25.2854, lng: 51.5310, method: 4 },
    kuwait: { name: 'Kuwait City, Kuwait', lat: 29.3759, lng: 47.9774, method: 4 },
    manama: { name: 'Manama, Bahrain', lat: 26.2285, lng: 50.5860, method: 4 },
    muscat: { name: 'Muscat, Oman', lat: 23.5880, lng: 58.3829, method: 4 },
    amman: { name: 'Amman, Jordan', lat: 31.9454, lng: 35.9284, method: 4 },
    baghdad: { name: 'Baghdad, Iraq', lat: 33.3152, lng: 44.3661, method: 3 },
    beirut: { name: 'Beirut, Lebanon', lat: 33.8938, lng: 35.5018, method: 3 },

    // Turkey & Central Asia
    istanbul: { name: 'Istanbul, Turkey', lat: 41.0082, lng: 28.9784, method: 13, fajr: '4:38 AM', dhuhr: '1:12 PM', asr: '4:58 PM', maghrib: '8:02 PM', isha: '9:32 PM' },
    ankara: { name: 'Ankara, Turkey', lat: 39.9334, lng: 32.8597, method: 13 },
    izmir: { name: 'Izmir, Turkey', lat: 38.4237, lng: 27.1428, method: 13 },
    baku: { name: 'Baku, Azerbaijan', lat: 40.4093, lng: 49.8671, method: 3 },
    tashkent: { name: 'Tashkent, Uzbekistan', lat: 41.2995, lng: 69.2401, method: 3 },

    // Europe
    london: { name: 'London, United Kingdom', lat: 51.5074, lng: -0.1278, method: 3, fajr: '4:08 AM', dhuhr: '1:06 PM', asr: '5:02 PM', maghrib: '8:15 PM', isha: '9:40 PM' },
    manchester: { name: 'Manchester, United Kingdom', lat: 53.4808, lng: -2.2426, method: 3 },
    paris: { name: 'Paris, France', lat: 48.8566, lng: 2.3522, method: 12 },
    berlin: { name: 'Berlin, Germany', lat: 52.5200, lng: 13.4050, method: 3 },
    amsterdam: { name: 'Amsterdam, Netherlands', lat: 52.3676, lng: 4.9041, method: 3 },
    brussels: { name: 'Brussels, Belgium', lat: 50.8503, lng: 4.3517, method: 3 },
    sarajevo: { name: 'Sarajevo, Bosnia', lat: 43.8563, lng: 18.4131, method: 3 },

    // South Asia
    karachi: { name: 'Karachi, Pakistan', lat: 24.8607, lng: 67.0011, method: 1, fajr: '4:48 AM', dhuhr: '12:35 PM', asr: '4:02 PM', maghrib: '7:05 PM', isha: '8:25 PM' },
    lahore: { name: 'Lahore, Pakistan', lat: 31.5204, lng: 74.3587, method: 1 },
    islamabad: { name: 'Islamabad, Pakistan', lat: 33.6844, lng: 73.0479, method: 1 },
    dhaka: { name: 'Dhaka, Bangladesh', lat: 23.8103, lng: 90.4125, method: 1 },
    mumbai: { name: 'Mumbai, India', lat: 19.0760, lng: 72.8777, method: 1 },
    delhi: { name: 'New Delhi, India', lat: 28.6139, lng: 77.2090, method: 1 },

    // Southeast Asia
    jakarta: { name: 'Jakarta, Indonesia', lat: -6.2088, lng: 106.8456, method: 11, fajr: '4:45 AM', dhuhr: '11:58 AM', asr: '3:18 PM', maghrib: '5:56 PM', isha: '7:06 PM' },
    surabaya: { name: 'Surabaya, Indonesia', lat: -7.2575, lng: 112.7521, method: 11 },
    kualalumpur: { name: 'Kuala Lumpur, Malaysia', lat: 3.1390, lng: 101.6869, method: 11 },
    singapore: { name: 'Singapore', lat: 1.3521, lng: 103.8198, method: 11 },

    // North America & Australia
    newyork: { name: 'New York, USA', lat: 40.7128, lng: -74.0060, method: 2, fajr: '5:02 AM', dhuhr: '1:04 PM', asr: '4:52 PM', maghrib: '7:52 PM', isha: '9:12 PM' },
    losangeles: { name: 'Los Angeles, USA', lat: 34.0522, lng: -118.2437, method: 2 },
    chicago: { name: 'Chicago, USA', lat: 41.8781, lng: -87.6298, method: 2 },
    houston: { name: 'Houston, USA', lat: 29.7604, lng: -95.3698, method: 2 },
    toronto: { name: 'Toronto, Canada', lat: 43.6532, lng: -79.3832, method: 2 },
    sydney: { name: 'Sydney, Australia', lat: -33.8688, lng: 151.2093, method: 3 },
    melbourne: { name: 'Melbourne, Australia', lat: -37.8136, lng: 144.9631, method: 3 }
  };

  // Load cached schedule or preset synchronously so initial render has 0 flash/jump
  let initialSavedSchedule = cityScheduleData.cairo;
  try {
    const manualPreset = localStorage.getItem('ptp_manual_preset');
    if (manualPreset && cityScheduleData[manualPreset]) {
      const city = cityScheduleData[manualPreset];
      if (!city.fajr || !city.dhuhr) {
        const calc = computeAstronomicalPrayerTimes(city.lat, city.lng);
        initialSavedSchedule = { name: city.name, lat: city.lat, lng: city.lng, method: city.method, ...calc };
      } else {
        initialSavedSchedule = city;
      }
    } else {
      const cachedRaw = localStorage.getItem('ptp_cached_location');
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw);
        if (parsed && parsed.schedule && parsed.schedule.name) {
          initialSavedSchedule = parsed.schedule;
        }
      }
    }
  } catch (e) {}

  let currentActiveSchedule = initialSavedSchedule;

  function parseTimeStringToToday(timeStr) {
    if (!timeStr) return null;
    const now = new Date();
    const parts = timeStr.trim().split(' ');
    if (parts.length < 2) {
      const [h, m] = parts[0].split(':').map(Number);
      return new Date(now.getFullYear(), now.getMonth(), now.getDate(), h || 0, m || 0, 0);
    }
    const [time, modifier] = parts;
    let [hours, minutes] = time.split(':').map(Number);
    if (modifier.toUpperCase() === 'PM' && hours < 12) hours += 12;
    if (modifier.toUpperCase() === 'AM' && hours === 12) hours = 0;
    return new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours || 0, minutes || 0, 0);
  }

  function formatTime12H(date) {
    if (!date) return '';
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const modifier = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${hours}:${minutes < 10 ? '0' : ''}${minutes} ${modifier}`;
  }

  function formatHoursMinutes(minutes, lang) {
    const pMap = prayerNamesMap[lang || currentActiveLang] || prayerNamesMap.en;
    const totalMin = Math.max(1, Math.round(minutes));
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    if (h > 0) {
      if (m === 0) return `${h}h`;
      return `${h}h ${m}${pMap.min}`;
    }
    return `${m}${pMap.min}`;
  }

  // ------------------------------------------------------------------------
  // 3. Central setLanguage Engine (RTL + i18n DOM Updates)
  // ------------------------------------------------------------------------
  function setLanguage(langCode) {
    if (!languageMeta[langCode]) langCode = 'en';
    currentActiveLang = langCode;
    const meta = languageMeta[langCode];
    const dict = siteTranslations[langCode] || siteTranslations.en;

    // 1. Update HTML document direction & lang
    document.documentElement.lang = langCode;
    document.documentElement.dir = meta.dir;

    // 2. Persist to localStorage
    try {
      localStorage.setItem('preferred_language', langCode);
    } catch (e) {}

    // 3. Update all DOM elements tagged with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // 4. Update Navbar Dropdown trigger button
    const currentLangFlag = document.getElementById('currentLangFlag');
    const currentLangLabel = document.getElementById('currentLangLabel');
    if (currentLangFlag) currentLangFlag.src = meta.flag;
    if (currentLangLabel) currentLangLabel.textContent = meta.native;

    // 5. Sync active states in menus
    document.querySelectorAll('.lang-menu-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === langCode);
    });

    document.querySelectorAll('.mob-lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === langCode);
    });

    document.querySelectorAll('.lang-card-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === langCode);
    });

    // 6. Re-evaluate live interactive sections in selected language
    if (currentActiveSchedule) {
      updatePrayerHighlightsAndCountdown(currentActiveSchedule);
    }
    if (typeof renderRecommendedGameActivities === 'function') {
      renderRecommendedGameActivities();
    }
    if (typeof renderSessionTimeline === 'function') {
      renderSessionTimeline();
    }
    if (typeof updateLanguagePreview === 'function') {
      updateLanguagePreview(langCode);
    }
  }

  // ------------------------------------------------------------------------
  // 4. Navbar & Mobile Language Dropdown Interactivity
  // ------------------------------------------------------------------------
  const navLangBtn = document.getElementById('navLangBtn');
  const navLangMenu = document.getElementById('navLangMenu');
  const navLangItems = document.querySelectorAll('.lang-menu-item');
  const mobLangBtns = document.querySelectorAll('.mob-lang-btn');
  const bentoLangBtns = document.querySelectorAll('.lang-card-btn');

  if (navLangBtn && navLangMenu) {
    navLangBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLangMenu.classList.toggle('show');
      navLangBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.addEventListener('click', (e) => {
      if (!navLangMenu.contains(e.target) && e.target !== navLangBtn) {
        navLangMenu.classList.remove('show');
        navLangBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLangMenu.classList.contains('show')) {
        navLangMenu.classList.remove('show');
        navLangBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  navLangItems.forEach(item => {
    item.addEventListener('click', () => {
      const code = item.dataset.lang;
      setLanguage(code);
      if (navLangMenu) navLangMenu.classList.remove('show');
      if (navLangBtn) navLangBtn.setAttribute('aria-expanded', 'false');
    });
  });

  mobLangBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.lang;
      setLanguage(code);
      if (mobileDrawer) {
        mobileDrawer.classList.remove('open');
        if (toggleIcon) toggleIcon.className = 'fa-solid fa-bars';
      }
    });
  });

  bentoLangBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.lang;
      setLanguage(code);
    });
  });

  // ------------------------------------------------------------------------
  // 5. Live Clock & Sticky Navbar
  // ------------------------------------------------------------------------
  const liveClock = document.getElementById('liveClock');
  const navbar = document.getElementById('navbar');

  function updateClock() {
    if (!liveClock) return;
    const now = new Date();
    liveClock.textContent = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  // ------------------------------------------------------------------------
  // 6. Mobile Navigation Drawer
  // ------------------------------------------------------------------------
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const toggleIcon = document.getElementById('toggleIcon');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      if (toggleIcon) {
        toggleIcon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      }
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        if (toggleIcon) toggleIcon.className = 'fa-solid fa-bars';
      });
    });
  }

  // ------------------------------------------------------------------------
  // 7. Full Game Catalog & Activity Modes Database
  // ------------------------------------------------------------------------
  const gameCatalog = {
    valorant: {
      name: 'Valorant',
      category: 'fps',
      icon: 'assets/icons/valorant.png',
      modes: [
        { name: 'Competitive / Ranked', duration: 40, desc: 'Ranked match with potential overtime' },
        { name: 'Unrated', duration: 35, desc: 'Standard full 13-round match' },
        { name: 'Swiftplay', duration: 15, desc: 'Fast first-to-5 rounds match' },
        { name: 'Deathmatch', duration: 10, desc: 'Pausable / drop-in warmup' },
        { name: 'Spike Rush', duration: 8, desc: 'Ultra-fast arcade mode' }
      ]
    },
    cs2: {
      name: 'Counter-Strike 2',
      category: 'fps',
      icon: 'assets/icons/cs2.png',
      modes: [
        { name: 'Premier / Competitive', duration: 40, desc: 'MR12 standard ranked match' },
        { name: 'Wingman 2v2', duration: 15, desc: 'Short 2v2 tactical mode' },
        { name: 'Casual / Deathmatch', duration: 10, desc: 'Drop-in pausable mode' }
      ]
    },
    league: {
      name: 'League of Legends',
      category: 'moba',
      icon: 'assets/icons/league.png',
      modes: [
        { name: 'Ranked Solo / Duo', duration: 35, desc: 'Summoner\'s Rift ranked match' },
        { name: 'Normal Draft', duration: 30, desc: 'Standard unranked Rift match' },
        { name: 'ARAM (All Random Mid)', duration: 20, desc: 'Fast-paced single-lane battle' },
        { name: 'Arena 2v2v2v2', duration: 15, desc: 'Quick round-based combat' }
      ]
    },
    dota: {
      name: 'Dota 2',
      category: 'moba',
      icon: 'assets/icons/dota.png',
      modes: [
        { name: 'Ranked All Pick', duration: 45, desc: 'Full high-commitment match' },
        { name: 'Turbo Mode', duration: 25, desc: 'Accelerated gold and XP mode' }
      ]
    },
    rocket: {
      name: 'Rocket League',
      category: 'casual',
      icon: 'assets/icons/rocket.png',
      modes: [
        { name: 'Ranked 2v2 / 3v3', duration: 7, desc: 'Standard 5 min match + OT variance' },
        { name: 'Scheduled Tournament', duration: 35, desc: 'Multi-round bracket series' },
        { name: 'Casual / Extra Modes', duration: 6, desc: 'Drop-in arcade matches' }
      ]
    },
    fortnite: {
      name: 'Fortnite',
      category: 'br',
      icon: 'assets/icons/fortnite.png',
      modes: [
        { name: 'Ranked Battle Royale', duration: 22, desc: 'Late game end-circle survival' },
        { name: 'Casual BR / Zero Build', duration: 18, desc: 'Standard battle royale session' },
        { name: 'Creative / Lego / Festival', duration: 20, desc: 'Pausable casual sandbox' }
      ]
    },
    apex: {
      name: 'Apex Legends',
      category: 'br',
      icon: 'assets/icons/apex.png',
      modes: [
        { name: 'Ranked Battle Royale', duration: 20, desc: 'Squad ranked survival match' },
        { name: 'Mixtape (Control/Gun Run)', duration: 12, desc: 'Quick respawn arcade' }
      ]
    },
    overwatch: {
      name: 'Overwatch 2',
      category: 'fps',
      icon: 'assets/icons/overwatch.png',
      modes: [
        { name: 'Competitive Role Queue', duration: 20, desc: '2-round competitive objective' },
        { name: 'Quick Play / Arcade', duration: 10, desc: 'Single-round fast match' }
      ]
    },
    r6: {
      name: 'Rainbow Six Siege',
      category: 'fps',
      icon: 'assets/icons/r6.png',
      modes: [
        { name: 'Ranked / Standard', duration: 30, desc: 'Multi-round tactical bomb defusal' },
        { name: 'Quick Match / Arcade', duration: 12, desc: 'Fast tactical rounds' }
      ]
    },
    fc24: {
      name: 'EA Sports FC 25',
      category: 'casual',
      icon: 'assets/icons/fc24.png',
      modes: [
        { name: 'UT Champions / Rivals', duration: 18, desc: 'Full 90-min online match + ET' },
        { name: 'Career Mode / Kick-Off', duration: 15, desc: 'Pausable offline match' }
      ]
    },
    warzone: {
      name: 'CoD: Warzone',
      category: 'br',
      icon: 'assets/icons/warzone.png',
      modes: [
        { name: 'Battle Royale Squads', duration: 25, desc: 'Full Al Mazrah / Urzikstan match' },
        { name: 'Resurgence / Plunder', duration: 15, desc: 'Fast respawn tactical mode' }
      ]
    },
    minecraft: {
      name: 'Minecraft',
      category: 'casual',
      icon: 'assets/icons/minecraft.png',
      modes: [
        { name: 'Survival Session', duration: 45, desc: 'Pausable building & exploration' },
        { name: 'Server PvP / Bedwars', duration: 15, desc: 'Competitive bed defense match' },
        { name: 'Creative Building', duration: 30, desc: 'Zero-risk flexible building' }
      ]
    },
    gta: {
      name: 'GTA V / FiveM',
      category: 'casual',
      icon: 'assets/icons/steam.png',
      modes: [
        { name: 'FiveM Roleplay Session', duration: 60, desc: 'Immersive multiplayer RP session' },
        { name: 'Online Heist & Setup', duration: 35, desc: 'Co-op multi-stage heist' },
        { name: 'Story Mode', duration: 30, desc: 'Pausable single-player roaming' }
      ]
    },
    roblox: {
      name: 'Roblox',
      category: 'casual',
      icon: 'assets/icons/roblox.png',
      modes: [
        { name: 'Competitive Rivals / Bedwars', duration: 12, desc: 'Short match-based game' },
        { name: 'Casual Obby / Roleplay', duration: 20, desc: 'Drop-in flexible minigames' }
      ]
    },
    brawlstars: {
      name: 'Brawl Stars',
      category: 'mobile',
      icon: 'assets/icons/brawlstars.png',
      modes: [
        { name: 'Ranked / Power League', duration: 6, desc: 'Best-of-3 mobile rounds' },
        { name: 'Solo / Duo Showdown', duration: 4, desc: 'Fast mobile battle royale' }
      ]
    },
    clash_royale: {
      name: 'Clash Royale',
      category: 'mobile',
      icon: 'assets/icons/clash_royale.png',
      modes: [
        { name: 'Trophy Road / Path of Legends', duration: 5, desc: '3-min match + sudden death' },
        { name: '2v2 / Party Mode', duration: 4, desc: 'Casual friendly battle' }
      ]
    },
    clash_of_clans: {
      name: 'Clash of Clans',
      category: 'mobile',
      icon: 'assets/icons/clash_of_clans.png',
      modes: [
        { name: 'Multiplayer Attack', duration: 4, desc: '3-min base raid' },
        { name: 'Clan War Attack', duration: 4, desc: 'High-stakes war raid' }
      ]
    },
    genshin: {
      name: 'Genshin Impact',
      category: 'mobile',
      icon: 'assets/icons/genshin.png',
      modes: [
        { name: 'Daily Commissions & Resin', duration: 15, desc: 'Pausable daily routine' },
        { name: 'Spiral Abyss Floor 12', duration: 20, desc: 'Challenging timed combat' }
      ]
    },
    pubg: {
      name: 'PUBG: Battlegrounds',
      category: 'br',
      icon: 'assets/icons/pubg.png',
      modes: [
        { name: 'Ranked Battle Royale', duration: 28, desc: 'Full 100-player tactical match' },
        { name: 'Casual / Arcade', duration: 15, desc: 'Fast-paced smaller circle match' }
      ]
    }
  };

  // ------------------------------------------------------------------------
  // 8. Live Game Mode Safety Evaluator & Localized Engine
  // ------------------------------------------------------------------------
  let selectedGameKey = 'valorant';
  let selectedBufferMinutes = 10;

  const selectedGameIcon = document.getElementById('selectedGameIcon');
  const selectedGameTitle = document.getElementById('selectedGameTitle');
  const albLocationText = document.getElementById('albLocationText');
  const albCountdownText = document.getElementById('albCountdownText');
  const activityModesList = document.getElementById('activityModesList');
  const alternativeActivitiesBox = document.getElementById('alternativeActivitiesBox');
  const activityBufferPills = document.querySelectorAll('#activityBufferPills .buf-pill');
  const gameButtons = document.querySelectorAll('#gameButtons .game-btn');
  const filterPills = document.querySelectorAll('#categoryFilters .filter-pill');

  function getLocalizedPrayerName(prayerKey) {
    const map = prayerNamesMap[currentActiveLang] || prayerNamesMap.en;
    const key = (prayerKey || '').toLowerCase();
    return map[key] || prayerKey;
  }

  function getLiveMinutesRemaining() {
    if (!currentActiveSchedule) return { minutes: 45, prayerKey: 'asr', prayerName: 'Asr', prayerTime: '' };
    const now = new Date();
    const prayers = [
      { key: 'fajr', name: 'Fajr', date: parseTimeStringToToday(currentActiveSchedule.fajr) },
      { key: 'dhuhr', name: 'Dhuhr', date: parseTimeStringToToday(currentActiveSchedule.dhuhr) },
      { key: 'asr', name: 'Asr', date: parseTimeStringToToday(currentActiveSchedule.asr) },
      { key: 'maghrib', name: 'Maghrib', date: parseTimeStringToToday(currentActiveSchedule.maghrib) },
      { key: 'isha', name: 'Isha', date: parseTimeStringToToday(currentActiveSchedule.isha) }
    ];
    let nextP = prayers.find(p => p.date && p.date > now) || prayers[0];
    let target = nextP.date ? nextP.date.getTime() : now.getTime();
    if (target <= now.getTime()) target += 24 * 60 * 60 * 1000;
    return {
      minutes: Math.max(1, Math.round((target - now.getTime()) / (1000 * 60))),
      prayerKey: nextP.key,
      prayerName: getLocalizedPrayerName(nextP.key),
      prayerTime: nextP.date ? formatTime12H(nextP.date) : ''
    };
  }

  function renderRecommendedGameActivities() {
    const live = getLiveMinutesRemaining();
    const remainingMin = live.minutes;
    const game = gameCatalog[selectedGameKey] || gameCatalog.valorant;
    const pMap = prayerNamesMap[currentActiveLang] || prayerNamesMap.en;
    const dict = siteTranslations[currentActiveLang] || siteTranslations.en;

    // Update Live Banner Info
    if (selectedGameIcon) selectedGameIcon.src = game.icon;
    if (selectedGameTitle) selectedGameTitle.textContent = game.name;
    if (albLocationText) {
      const locName = currentActiveSchedule && currentActiveSchedule.name ? currentActiveSchedule.name.split(',')[0] : 'Local';
      albLocationText.innerHTML = `<i class="fa-solid fa-location-dot text-emerald"></i> ${locName}`;
    }
    if (albCountdownText) {
      albCountdownText.innerHTML = `<i class="fa-solid fa-clock text-amber"></i> ${live.prayerName} ${pMap.in} ${formatHoursMinutes(remainingMin)}`;
    }

    // Render Modes Grid for Selected Game
    if (activityModesList) {
      activityModesList.innerHTML = '';
      let hasCautionOrRisky = false;

      game.modes.forEach(mode => {
        const totalRequired = mode.duration + selectedBufferMinutes;
        let cardClass = 'status-safe-card';
        let badgeClass = 'badge-safe';
        let badgeIcon = 'fa-circle-check';
        let badgeText = dict["verdict.safe_caps"] || 'SAFE TO QUEUE';
        const surplusStr = formatHoursMinutes(Math.max(0, remainingMin - totalRequired));
        let adviceText = currentActiveLang === 'ar' 
          ? `ينتهي قبل الأذان بـ ~${surplusStr}. آمن لبدء المباراة.`
          : currentActiveLang === 'ur'
          ? `اذان سے ~${surplusStr} پہلے ختم ہو جائے گا۔ کھیلنا محفوظ ہے۔`
          : `Finishes ~${surplusStr} before Adhan. Safe to queue.`;

        if (remainingMin >= totalRequired) {
          cardClass = 'status-safe-card';
          badgeClass = 'badge-safe';
          badgeIcon = 'fa-circle-check';
          badgeText = dict["verdict.safe_caps"] || 'SAFE TO QUEUE';
        } else if (remainingMin >= mode.duration) {
          hasCautionOrRisky = true;
          cardClass = 'status-caution-card';
          badgeClass = 'badge-caution';
          badgeIcon = 'fa-triangle-exclamation';
          badgeText = dict["verdict.caution_caps"] || 'OVERTIME RISK';
          adviceText = currentActiveLang === 'ar'
            ? `المباراة تستغرق (${mode.duration}د) لكنها تقتطع من وقت الوضوء إذا حدث وقت إضافي.`
            : currentActiveLang === 'ur'
            ? `میچ کا وقت (${mode.duration} منٹ) ہے، مگر اوور ٹائم ہونے پر نماز متاثر ہو سکتی ہے۔`
            : `Match fits (${mode.duration}m), but cuts into your Wudu buffer if game extends.`;
        } else {
          hasCautionOrRisky = true;
          cardClass = 'status-risky-card';
          badgeClass = 'badge-risky';
          badgeIcon = 'fa-ban';
          badgeText = dict["verdict.risky_caps"] || 'PRAY FIRST';
          adviceText = currentActiveLang === 'ar'
            ? `سيحين وقت الأذان أثناء المباراة. صلِّ أولاً ثم العب براحة بال!`
            : currentActiveLang === 'ur'
            ? `میچ کے دوران اذان ہو جائے گی۔ پہلے نماز پڑھیں پھر تسلی سے کھیلیں۔`
            : `Adhan will commence during match. Pray first, then queue with zero guilt!`;
        }

        const row = document.createElement('div');
        row.className = `activity-mode-row ${cardClass}`;
        row.innerHTML = `
          <div class="amr-left">
            <div class="amr-title-line">
              <span class="amr-title">${mode.name}</span>
              <span class="amr-dur"><i class="fa-regular fa-clock"></i> ${mode.duration} ${pMap.min}</span>
            </div>
            <p class="amr-desc">${adviceText}</p>
          </div>
          <div class="amr-right">
            <span class="amr-budget-meta">${totalRequired}${pMap.min} / ${formatHoursMinutes(remainingMin)}</span>
            <span class="amc-verdict-badge ${badgeClass}">
              <i class="fa-solid ${badgeIcon}"></i> ${badgeText}
            </span>
          </div>
        `;
        activityModesList.appendChild(row);
      });

      // Render Alternatives Box
      if (alternativeActivitiesBox) {
        if (hasCautionOrRisky) {
          const safeAlternatives = [];
          Object.keys(gameCatalog).forEach(gKey => {
            const g = gameCatalog[gKey];
            g.modes.forEach(m => {
              if (m.duration + selectedBufferMinutes <= remainingMin && safeAlternatives.length < 5) {
                safeAlternatives.push({
                  gameName: g.name,
                  icon: g.icon,
                  modeName: m.name,
                  duration: m.duration
                });
              }
            });
          });

          if (safeAlternatives.length > 0) {
            alternativeActivitiesBox.style.display = 'block';
            const altMsg = currentActiveLang === 'ar'
              ? `الوقت المتبقي ضيق قبل صلاة ${live.prayerName}؟ إليك أنشطة آمنة تنتهي قبل الأذان:`
              : currentActiveLang === 'ur'
              ? `${live.prayerName} سے پہلے وقت کم ہے؟ یہ محفوظ سرگرمیاں آزمائیں:`
              : `Short on time before ${live.prayerName}? Here are safe activities you can finish right now:`;

            alternativeActivitiesBox.innerHTML = `
              <div class="aab-header">
                <i class="fa-solid fa-lightbulb"></i>
                <span>${altMsg}</span>
              </div>
              <div class="aab-pills">
                ${safeAlternatives.map(alt => `
                  <div class="aab-pill">
                    <img src="${alt.icon}" alt="${alt.gameName}" style="width: 16px; height: 16px; object-fit: contain;" />
                    <span><strong>${alt.gameName}</strong>: ${alt.modeName} (${alt.duration}${pMap.min})</span>
                  </div>
                `).join('')}
              </div>
            `;
          } else {
            alternativeActivitiesBox.style.display = 'block';
            const immMsg = currentActiveLang === 'ar'
              ? `حان موعد أذان ${live.prayerName} تقريباً (متبقي ${remainingMin} دقيقة). توقف عن اللعب، توضأ واستعد للصلاة!`
              : currentActiveLang === 'ur'
              ? `${live.prayerName} کی اذان کا وقت بالکل قریب ہے (${remainingMin} منٹ باقی)۔ وضو کریں اور نماز کی تیاری کریں!`
              : `Adhan for ${live.prayerName} is imminent (${remainingMin}m remaining). Step away from the screen, make Wudu, and prepare for Salah!`;

            alternativeActivitiesBox.innerHTML = `
              <div class="aab-header" style="color: var(--amber-400);">
                <i class="fa-solid fa-person-praying"></i>
                <span>${immMsg}</span>
              </div>
            `;
          }
        } else {
          alternativeActivitiesBox.style.display = 'block';
          const allSafeMsg = currentActiveLang === 'ar'
            ? `جميع أطوار <strong>${game.name}</strong> آمنة تماماً للعب الآن مع هامش وضوء مريح!`
            : currentActiveLang === 'ur'
            ? `<strong>${game.name}</strong> کے تمام موڈز اس وقت وضو کے بفر سمیت کھیلنا بالکل محفوظ ہیں!`
            : `All modes for <strong>${game.name}</strong> are completely safe to play right now with full Wudu buffer!`;

          alternativeActivitiesBox.innerHTML = `
            <div class="aab-header">
              <i class="fa-solid fa-circle-check text-emerald"></i>
              <span>${allSafeMsg}</span>
            </div>
          `;
        }
      }
    }
  }

  // Game Selector Click Handlers
  const allGameButtons = document.querySelectorAll('.game-pill-btn, .game-btn');
  allGameButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      allGameButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedGameKey = btn.dataset.id;
      renderRecommendedGameActivities();
    });
  });

  // Quick Buffer Preset Pills
  activityBufferPills.forEach(pill => {
    pill.addEventListener('click', () => {
      activityBufferPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      selectedBufferMinutes = parseInt(pill.dataset.val, 10);
      renderRecommendedGameActivities();
      if (currentActiveSchedule) {
        renderPrayerGamingTimeline(currentActiveSchedule);
      }
    });
  });

  // Filter Categories
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const category = pill.dataset.category;

      gameButtons.forEach(btn => {
        if (category === 'all' || btn.dataset.category === category) {
          btn.style.display = 'flex';
        } else {
          btn.style.display = 'none';
        }
      });
    });
  });

  // ------------------------------------------------------------------------
  // 9. Bento 24-Hour City Schedule & Highlighting Engine
  // ------------------------------------------------------------------------
  const cityPresetSelect = document.getElementById('cityPresetSelect');
  const btnDetectLocation = document.getElementById('btnDetectLocation');
  const btnDetectIcon = document.getElementById('btnDetectIcon');
  const btnDetectText = document.getElementById('btnDetectText');
  const locationPrivacyText = document.getElementById('locationPrivacyText');

  const cardFajr = document.getElementById('cardFajr');
  const cardDhuhr = document.getElementById('cardDhuhr');
  const cardAsr = document.getElementById('cardAsr');
  const cardMaghrib = document.getElementById('cardMaghrib');
  const cardIsha = document.getElementById('cardIsha');

  const labelFajr = document.getElementById('labelFajr');
  const labelDhuhr = document.getElementById('labelDhuhr');
  const labelAsr = document.getElementById('labelAsr');
  const labelMaghrib = document.getElementById('labelMaghrib');
  const labelIsha = document.getElementById('labelIsha');

  const bpcFajr = document.getElementById('bpcFajr');
  const bpcDhuhr = document.getElementById('bpcDhuhr');
  const bpcAsr = document.getElementById('bpcAsr');
  const bpcMaghrib = document.getElementById('bpcMaghrib');
  const bpcIsha = document.getElementById('bpcIsha');

  const heroNextPrayer = document.getElementById('heroNextPrayer');
  const heroPrayerTime = document.getElementById('heroPrayerTime');
  const heroLocationText = document.getElementById('heroLocationText');
  const heroTimelineFill = document.getElementById('heroTimelineFill');
  const heroTimelinePct = document.getElementById('heroTimelinePct');
  const heroTimelinePrev = document.getElementById('heroTimelinePrev');
  const heroTimelineNext = document.getElementById('heroTimelineNext');
  const heroTimelineAfter = document.getElementById('heroTimelineAfter');
  const heroRiskBadge = document.getElementById('heroRiskBadge');
  const heroRiskText = document.getElementById('heroRiskText');
  const heroVerdict = document.getElementById('heroVerdict');
  const heroVerdictIcon = document.getElementById('heroVerdictIcon');
  const heroVerdictText = document.getElementById('heroVerdictText');
  const discordSalahTitle = document.getElementById('discordSalahTitle');
  const discordAdhanCityMsg = document.getElementById('discordAdhanCityMsg');

  function updatePrayerHighlightsAndCountdown(schedule) {
    if (!schedule) return;
    if (heroLocationText) {
      heroLocationText.textContent = schedule.name || 'Cairo, Egypt';
    }
    const now = new Date();
    const pMap = prayerNamesMap[currentActiveLang] || prayerNamesMap.en;
    const dict = siteTranslations[currentActiveLang] || siteTranslations.en;

    const prayers = [
      { key: 'fajr', name: pMap.fajr, labelEl: labelFajr, cardEl: bpcFajr, timeEl: cardFajr, timeText: schedule.fajr, date: parseTimeStringToToday(schedule.fajr) },
      { key: 'dhuhr', name: pMap.dhuhr, labelEl: labelDhuhr, cardEl: bpcDhuhr, timeEl: cardDhuhr, timeText: schedule.dhuhr, date: parseTimeStringToToday(schedule.dhuhr) },
      { key: 'asr', name: pMap.asr, labelEl: labelAsr, cardEl: bpcAsr, timeEl: cardAsr, timeText: schedule.asr, date: parseTimeStringToToday(schedule.asr) },
      { key: 'maghrib', name: pMap.maghrib, labelEl: labelMaghrib, cardEl: bpcMaghrib, timeEl: cardMaghrib, timeText: schedule.maghrib, date: parseTimeStringToToday(schedule.maghrib) },
      { key: 'isha', name: pMap.isha, labelEl: labelIsha, cardEl: bpcIsha, timeEl: cardIsha, timeText: schedule.isha, date: parseTimeStringToToday(schedule.isha) }
    ];

    // Find next upcoming prayer
    let nextIdx = prayers.findIndex(p => p.date && p.date > now);
    let isNextDayFajr = false;

    if (nextIdx === -1) {
      nextIdx = 0;
      isNextDayFajr = true;
    }

    const nextPrayer = prayers[nextIdx];
    const prevIdx = (nextIdx - 1 + prayers.length) % prayers.length;
    const afterIdx = (nextIdx + 1) % prayers.length;
    const prevPrayer = prayers[prevIdx];
    const afterPrayer = prayers[afterIdx];

    // 1. Reset and update Bento prayer cards
    prayers.forEach((p, idx) => {
      if (p.cardEl) p.cardEl.classList.remove('highlight');
      if (p.labelEl) {
        p.labelEl.className = 'bpc-label';
        p.labelEl.textContent = p.name.toUpperCase();
      }
      if (p.timeEl) {
        p.timeEl.className = 'bpc-time';
        p.timeEl.textContent = p.timeText;
      }
    });

    // Highlight the active next prayer card
    if (nextPrayer && nextPrayer.cardEl) {
      nextPrayer.cardEl.classList.add('highlight');
      if (nextPrayer.labelEl) {
        nextPrayer.labelEl.className = 'bpc-label text-emerald';
        nextPrayer.labelEl.textContent = `${nextPrayer.name.toUpperCase()}${pMap.next}`;
      }
      if (nextPrayer.timeEl) {
        nextPrayer.timeEl.className = 'bpc-time text-emerald';
      }
    }

    // 2. Minute difference calculation
    let targetTime = nextPrayer ? nextPrayer.date.getTime() : now.getTime();
    if (isNextDayFajr) targetTime += 24 * 60 * 60 * 1000;

    const diffMinutes = Math.max(1, Math.round((targetTime - now.getTime()) / (1000 * 60)));
    const hours = Math.floor(diffMinutes / 60);
    const mins = diffMinutes % 60;
    const remainingStr = hours > 0 ? `${hours}h ${mins}${pMap.min}` : `${mins}${pMap.min}`;

    // 3. Update Hero HUD widget
    if (heroNextPrayer && nextPrayer) {
      heroNextPrayer.textContent = `${nextPrayer.name} ${pMap.in} ${remainingStr}`;
    }
    if (heroPrayerTime && nextPrayer && afterPrayer) {
      heroPrayerTime.textContent = `${pMap.adhan_at} ${nextPrayer.timeText} — ${pMap.ends_at} ${afterPrayer.timeText}`;
    }

    if (heroTimelinePrev) heroTimelinePrev.textContent = `${prevPrayer.name} (${prevPrayer.timeText})`;
    if (heroTimelineNext) heroTimelineNext.textContent = `${nextPrayer.name} (${nextPrayer.timeText})`;
    if (heroTimelineAfter) heroTimelineAfter.textContent = `${afterPrayer.name} (${afterPrayer.timeText})`;

    // Calculate real-time elapsed percentage on timeline
    let prevTime = prevPrayer.date.getTime();
    if (prevTime > now.getTime()) prevTime -= 24 * 60 * 60 * 1000;
    const totalSpan = targetTime - prevTime;
    const elapsed = now.getTime() - prevTime;
    const timelinePct = Math.min(95, Math.max(5, Math.round((elapsed / totalSpan) * 100)));

    if (heroTimelineFill) heroTimelineFill.style.width = `${timelinePct}%`;
    if (heroTimelinePct) heroTimelinePct.textContent = `${timelinePct}%`;

    // Update Hero HUD verdict
    const valorantNeeded = 50;
    if (diffMinutes >= valorantNeeded) {
      if (heroRiskBadge) heroRiskBadge.className = 'hud-status-badge status-safe';
      if (heroRiskText) heroRiskText.textContent = dict["verdict.safe_caps"] || 'SAFE TO PLAY';
      if (heroVerdict) heroVerdict.className = 'hud-verdict text-emerald';
      if (heroVerdictIcon) heroVerdictIcon.className = 'fa-solid fa-circle-play';
      if (heroVerdictText) heroVerdictText.textContent = dict["verdict.good_one_match"] || 'Good for 1 match';
    } else if (diffMinutes >= 20) {
      if (heroRiskBadge) heroRiskBadge.className = 'hud-status-badge status-caution';
      if (heroRiskText) heroRiskText.textContent = dict["verdict.caution_caps"] || 'CAUTION';
      if (heroVerdict) heroVerdict.className = 'hud-verdict text-amber';
      if (heroVerdictIcon) heroVerdictIcon.className = 'fa-solid fa-triangle-exclamation';
      if (heroVerdictText) heroVerdictText.textContent = dict["verdict.overtime_risk"] || 'Overtime risk';
    } else {
      if (heroRiskBadge) heroRiskBadge.className = 'hud-status-badge status-risky';
      if (heroRiskText) heroRiskText.textContent = dict["verdict.risky_caps"] || 'PRAY FIRST';
      if (heroVerdict) heroVerdict.className = 'hud-verdict text-rose';
      if (heroVerdictIcon) heroVerdictIcon.className = 'fa-solid fa-ban';
      if (heroVerdictText) heroVerdictText.textContent = dict["verdict.adhan_imminent"] || 'Adhan imminent';
    }

    // 4. Update Discord Preview Card
    if (discordSalahTitle && nextPrayer) {
      discordSalahTitle.textContent = currentActiveLang === 'ar'
        ? `تنبيه الصلاة: ${nextPrayer.name} (${nextPrayer.timeText})`
        : currentActiveLang === 'ur'
        ? `نماز کی یاددہانی: ${nextPrayer.name} (${nextPrayer.timeText})`
        : `Salah Reminder: ${nextPrayer.name} (${nextPrayer.timeText})`;
    }
    if (discordAdhanCityMsg) {
      const cityNameClean = schedule.name || 'your city';
      discordAdhanCityMsg.textContent = currentActiveLang === 'ar'
        ? `حان وقت الأذان لمدينة ${cityNameClean}. أنهِ مباراتك الحالية واستعد لأداء الصلاة.`
        : currentActiveLang === 'ur'
        ? `${cityNameClean} کے لیے اذان کا وقت شروع ہو چکا ہے۔ اپنا میچ ختم کریں اور نماز کی تیاری کریں۔`
        : `Adhan has commenced for ${cityNameClean}. Wrap up your matches and prepare for prayer.`;
    }

    // 5. Render 24H Visual Canvas in Queue Check section
    renderPrayerGamingTimeline(schedule);
  }

  function renderPrayerGamingTimeline(schedule) {
    const pgtSegmentsLayer = document.getElementById('pgtSegmentsLayer');
    const pgtPrayersLayer = document.getElementById('pgtPrayersLayer');
    const pgtNowNeedle = document.getElementById('pgtNowNeedle');
    const pgtPrayerChipsRow = document.getElementById('pgtPrayerChipsRow');

    if (!schedule || !pgtSegmentsLayer || !pgtPrayersLayer) return;

    const now = new Date();
    const pMap = prayerNamesMap[currentActiveLang] || prayerNamesMap.en;
    const totalMinutes = 1440; // 24 hours

    function timeStrToMinutes(timeStr) {
      if (!timeStr) return 0;
      const parts = timeStr.trim().split(' ');
      let [h, m] = parts[0].split(':').map(Number);
      const mod = parts[1] ? parts[1].toUpperCase() : '';
      if (mod === 'PM' && h < 12) h += 12;
      if (mod === 'AM' && h === 12) h = 0;
      return h * 60 + (m || 0);
    }

    const prayerKeys = [
      { key: 'fajr', name: pMap.fajr, timeText: schedule.fajr, mins: timeStrToMinutes(schedule.fajr), date: parseTimeStringToToday(schedule.fajr) },
      { key: 'dhuhr', name: pMap.dhuhr, timeText: schedule.dhuhr, mins: timeStrToMinutes(schedule.dhuhr), date: parseTimeStringToToday(schedule.dhuhr) },
      { key: 'asr', name: pMap.asr, timeText: schedule.asr, mins: timeStrToMinutes(schedule.asr), date: parseTimeStringToToday(schedule.asr) },
      { key: 'maghrib', name: pMap.maghrib, timeText: schedule.maghrib, mins: timeStrToMinutes(schedule.maghrib), date: parseTimeStringToToday(schedule.maghrib) },
      { key: 'isha', name: pMap.isha, timeText: schedule.isha, mins: timeStrToMinutes(schedule.isha), date: parseTimeStringToToday(schedule.isha) }
    ];

    // 1. Position Live NOW needle
    const nowMinutes = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
    const nowPct = Math.min(100, Math.max(0, (nowMinutes / totalMinutes) * 100));
    if (pgtNowNeedle) {
      pgtNowNeedle.style.left = `${nowPct}%`;
    }

    // 2. Find next upcoming prayer & calculate remaining countdown
    let nextIdx = prayerKeys.findIndex(p => p.date && p.date > now);
    let isNextDay = false;
    if (nextIdx === -1) {
      nextIdx = 0;
      isNextDay = true;
    }
    const nextPrayer = prayerKeys[nextIdx];
    let targetTime = nextPrayer.date ? nextPrayer.date.getTime() : now.getTime();
    if (isNextDay) targetTime += 24 * 60 * 60 * 1000;
    const diffMin = Math.max(1, Math.round((targetTime - now.getTime()) / (1000 * 60)));
    const remainingFmt = formatHoursMinutes(diffMin);

    // Update Header Countdown Pill
    const pgtCountdownText = document.getElementById('pgtCountdownText');
    if (pgtCountdownText) {
      pgtCountdownText.textContent = `${nextPrayer.name} ${pMap.in} ${remainingFmt}`;
    }

    // 3. Render 24H Window Segments (Green Safe, Amber Buffer, Purple Prayer)
    let segHtml = '';
    const bufMin = selectedBufferMinutes || 10;
    const prayMin = 15;

    const sorted = [...prayerKeys].sort((a, b) => a.mins - b.mins);

    for (let i = 0; i < sorted.length; i++) {
      const p = sorted[i];
      const pStart = p.mins;
      const bufStart = Math.max(0, pStart - bufMin);
      const prayEnd = Math.min(totalMinutes, pStart + prayMin);

      // Safe window between previous prayer and this buffer start
      const prevEnd = i === 0 ? 0 : sorted[i - 1].mins + prayMin;
      if (bufStart > prevEnd) {
        const safeLeft = (prevEnd / totalMinutes) * 100;
        const safeWidth = ((bufStart - prevEnd) / totalMinutes) * 100;
        segHtml += `<div class="pgt-segment safe" style="left: ${safeLeft}%; width: ${safeWidth}%;" title="Safe Gaming Window"></div>`;
      }

      // Buffer segment
      const bufLeft = (bufStart / totalMinutes) * 100;
      const bufWidth = ((pStart - bufStart) / totalMinutes) * 100;
      segHtml += `<div class="pgt-segment buffer" style="left: ${bufLeft}%; width: ${bufWidth}%;" title="Wudu Buffer (${bufMin}m)"></div>`;

      // Prayer break segment
      const prayLeft = (pStart / totalMinutes) * 100;
      const prayWidth = ((prayEnd - pStart) / totalMinutes) * 100;
      segHtml += `<div class="pgt-segment prayer" style="left: ${prayLeft}%; width: ${prayWidth}%;" title="${p.name} Prayer Time"></div>`;
    }

    // Trailing safe window after Isha till midnight
    const lastIshaEnd = sorted[sorted.length - 1].mins + prayMin;
    if (lastIshaEnd < totalMinutes) {
      const trailLeft = (lastIshaEnd / totalMinutes) * 100;
      const trailWidth = ((totalMinutes - lastIshaEnd) / totalMinutes) * 100;
      segHtml += `<div class="pgt-segment safe" style="left: ${trailLeft}%; width: ${trailWidth}%;" title="Safe Gaming Window"></div>`;
    }

    pgtSegmentsLayer.innerHTML = segHtml;

    // 4. Render Prayer Markers Layer
    let markersHtml = '';
    prayerKeys.forEach((p, idx) => {
      const pPct = (p.mins / totalMinutes) * 100;
      const isNext = idx === nextIdx;
      markersHtml += `
        <div class="pgt-prayer-beacon" style="left: ${pPct}%;" title="${p.name} (${p.timeText}) • ${isNext ? `${pMap.in} ${remainingFmt}` : ''}">
          <span class="pgt-beacon-tag ${isNext ? 'active-next' : ''}">${p.name}</span>
        </div>
      `;
    });
    pgtPrayersLayer.innerHTML = markersHtml;

    // 5. Render Prayer Chips Row
    if (pgtPrayerChipsRow) {
      let chipsHtml = '';
      prayerKeys.forEach((p, idx) => {
        const isNext = idx === nextIdx;
        chipsHtml += `
          <div class="pgt-chip ${isNext ? 'active-next' : ''}">
            <div class="pgt-chip-name">${p.name}${isNext ? pMap.next : ''}</div>
            <div class="pgt-chip-time ${isNext ? 'text-emerald font-bold' : ''}">${p.timeText}</div>
            ${isNext ? `<div class="pgt-chip-countdown"><i class="fa-solid fa-hourglass-half"></i> ${pMap.in} ${remainingFmt}</div>` : ''}
          </div>
        `;
      });
      pgtPrayerChipsRow.innerHTML = chipsHtml;
    }
  }

  function renderCitySchedule(cityData) {
    if (!cityData) return;
    currentActiveSchedule = cityData;
    updatePrayerHighlightsAndCountdown(cityData);
  }

  // Pure Client-side astronomical solar calculation (100% offline fallback)
  function computeAstronomicalPrayerTimes(lat, lng) {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    const b = (2 * Math.PI * (dayOfYear - 81)) / 365;
    const eot = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
    const decl = 23.45 * Math.sin((2 * Math.PI * (284 + dayOfYear)) / 365);
    
    const timezoneOffsetHours = -now.getTimezoneOffset() / 60;
    const solarNoon = 12 + timezoneOffsetHours - (lng / 15) - (eot / 60);

    const rad = deg => (deg * Math.PI) / 180;
    const deg = rad => (rad * 180) / Math.PI;

    const latRad = rad(lat);
    const declRad = rad(decl);

    function getHourAngle(altitude) {
      const altRad = rad(altitude);
      const cosH = (Math.sin(altRad) - Math.sin(latRad) * Math.sin(declRad)) / (Math.cos(latRad) * Math.cos(declRad));
      if (cosH > 1 || cosH < -1) return null;
      return deg(Math.acos(cosH)) / 15;
    }

    const sunriseH = getHourAngle(-0.833) || 6;
    const fajrH = getHourAngle(-19.5) || (sunriseH + 1.5);
    const ishaH = getHourAngle(-17.5) || (sunriseH + 1.5);
    const asrAlt = deg(Math.atan(1 / (1 + Math.tan(Math.abs(latRad - declRad)))));
    const asrH = getHourAngle(asrAlt) || 3.5;

    function formatHoursTo12H(hoursDecimal) {
      let h = (hoursDecimal + 24) % 24;
      const hour = Math.floor(h);
      const minute = Math.floor((h - hour) * 60);
      const period = hour >= 12 ? 'PM' : 'AM';
      const displayHour = hour % 12 === 0 ? 12 : hour % 12;
      const displayMinute = minute < 10 ? '0' + minute : minute;
      return `${displayHour}:${displayMinute} ${period}`;
    }

    return {
      fajr: formatHoursTo12H(solarNoon - fajrH),
      dhuhr: formatHoursTo12H(solarNoon),
      asr: formatHoursTo12H(solarNoon + asrH),
      maghrib: formatHoursTo12H(solarNoon + sunriseH),
      isha: formatHoursTo12H(solarNoon + ishaH)
    };
  }

  async function fetchLivePrayerTimes(lat, lng, cityName) {
    try {
      const timestamp = Math.floor(Date.now() / 1000);
      const res = await fetch(`https://api.aladhan.com/v1/timings/${timestamp}?latitude=${lat}&longitude=${lng}&method=5`);
      if (res.ok) {
        const data = await res.json();
        if (data?.data?.timings) {
          const t = data.data.timings;
          function clean12H(time24) {
            const [h, m] = time24.split(':').map(Number);
            const period = h >= 12 ? 'PM' : 'AM';
            const displayH = h % 12 === 0 ? 12 : h % 12;
            const displayM = m < 10 ? '0' + m : m;
            return `${displayH}:${displayM} ${period}`;
          }
          return {
            name: cityName,
            lat,
            lng,
            fajr: clean12H(t.Fajr),
            dhuhr: clean12H(t.Dhuhr),
            asr: clean12H(t.Asr),
            maghrib: clean12H(t.Maghrib),
            isha: clean12H(t.Isha)
          };
        }
      }
    } catch (e) {}
    const calc = computeAstronomicalPrayerTimes(lat, lng);
    return { name: cityName, lat, lng, ...calc };
  }

  function syncCityDropdown(cityName) {
    if (!cityPresetSelect || !cityName) return;
    const autoTag = currentActiveLang === 'ar' ? ' (تلقائي)' : ' (Auto)';
    const options = cityPresetSelect.querySelectorAll('option');
    const cityNameOnly = cityName.split(',')[0].trim().toLowerCase();

    options.forEach(o => {
      o.textContent = o.textContent.replace(/ \((Auto|تلقائي|Detected)\)/ig, '');
    });

    let matched = false;
    for (const opt of options) {
      if (opt.textContent.toLowerCase().includes(cityNameOnly)) {
        opt.textContent = `${opt.textContent}${autoTag}`;
        opt.selected = true;
        matched = true;
        break;
      }
    }
    if (!matched) {
      let customOpt = cityPresetSelect.querySelector('option[value="auto_detected"]');
      if (!customOpt) {
        customOpt = document.createElement('option');
        customOpt.value = 'auto_detected';
        customOpt.style.background = '#0B1120';
        cityPresetSelect.insertBefore(customOpt, cityPresetSelect.firstChild);
      }
      customOpt.textContent = `${cityName}${autoTag}`;
      customOpt.selected = true;
    }
  }

  async function handleAutoDetectLocation() {
    try {
      const savedPreset = localStorage.getItem('ptp_manual_preset');
      if (savedPreset && cityScheduleData[savedPreset]) {
        if (cityPresetSelect) cityPresetSelect.value = savedPreset;
        const city = cityScheduleData[savedPreset];
        if (!city.fajr || !city.dhuhr) {
          const calc = computeAstronomicalPrayerTimes(city.lat, city.lng);
          const fullSchedule = { name: city.name, lat: city.lat, lng: city.lng, ...calc };
          cityScheduleData[savedPreset] = fullSchedule;
          renderCitySchedule(fullSchedule);
        } else {
          renderCitySchedule(city);
        }
        return;
      }
    } catch (e) {}

    // Check if we have a valid cached location from the last 12 hours
    let cachedLocation = null;
    try {
      const cachedRaw = localStorage.getItem('ptp_cached_location');
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw);
        if (parsed && parsed.timestamp && (Date.now() - parsed.timestamp < 12 * 3600 * 1000)) {
          cachedLocation = parsed;
        }
      }
    } catch (e) {}

    let detectedLat = null;
    let detectedLng = null;
    let detectedCity = null;

    if (cachedLocation) {
      detectedLat = cachedLocation.lat;
      detectedLng = cachedLocation.lng;
      detectedCity = cachedLocation.city;
    } else {
      const geoProviders = [
        {
          url: 'https://ipwho.is/',
          extract: (d) => (d.success !== false && d.latitude && d.longitude) ? {
            lat: d.latitude,
            lng: d.longitude,
            city: d.city ? `${d.city}, ${d.country_code || d.country || ''}` : null
          } : null
        },
        {
          url: 'https://freeipapi.com/api/json',
          extract: (d) => (d.latitude && d.longitude) ? {
            lat: d.latitude,
            lng: d.longitude,
            city: d.cityName ? `${d.cityName}, ${d.countryCode || ''}` : null
          } : null
        }
      ];

      for (const provider of geoProviders) {
        try {
          const res = await fetch(provider.url);
          if (res.ok) {
            const data = await res.json();
            const parsed = provider.extract(data);
            if (parsed && parsed.lat && parsed.lng) {
              detectedLat = parsed.lat;
              detectedLng = parsed.lng;
              detectedCity = parsed.city || 'Local City';
              break;
            }
          }
        } catch (err) {}
      }
    }

    if (!detectedLat || !detectedLng) {
      detectedLat = 30.0444;
      detectedLng = 31.2357;
      detectedCity = 'Cairo, Egypt';
    }

    // If currently rendered schedule already matches the detected city, avoid redraw jump
    if (currentActiveSchedule && currentActiveSchedule.name === detectedCity && currentActiveSchedule.fajr) {
      syncCityDropdown(detectedCity);
      return;
    }

    const detectedSchedule = await fetchLivePrayerTimes(detectedLat, detectedLng, detectedCity);

    try {
      localStorage.setItem('ptp_cached_location', JSON.stringify({
        city: detectedCity,
        lat: detectedLat,
        lng: detectedLng,
        schedule: detectedSchedule,
        timestamp: Date.now()
      }));
    } catch (e) {}

    syncCityDropdown(detectedCity);
    renderCitySchedule(detectedSchedule);
  }

  if (cityPresetSelect) {
    cityPresetSelect.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val === 'auto_detected') {
        const saved = localStorage.getItem('ptp_saved_location');
        if (saved) {
          try {
            const parsed = JSON.parse(saved);
            renderCitySchedule(parsed.schedule);
            return;
          } catch (e) {}
        }
      }
      const city = cityScheduleData[val] || cityScheduleData.cairo;
      if (!city.fajr || !city.dhuhr) {
        const calc = computeAstronomicalPrayerTimes(city.lat, city.lng);
        const fullSchedule = { name: city.name, lat: city.lat, lng: city.lng, ...calc };
        cityScheduleData[val] = fullSchedule;
        renderCitySchedule(fullSchedule);
      } else {
        renderCitySchedule(city);
      }
      try {
        localStorage.setItem('ptp_manual_preset', val);
      } catch (e) {}
    });
  }

  // ------------------------------------------------------------------------
  // 10. Interactive 11-Theme Matrix Previewer
  // ------------------------------------------------------------------------
  const themeDatabase = {
    midnight: { name: 'Midnight', type: 'Dark', primary: '#38BDF8', card: '#111827', text: '#F8FAFC', desc: 'Deep navy obsidian with electric sky blue neon accents' },
    oled: { name: 'OLED Minimal', type: 'Dark', primary: '#FFFFFF', card: '#050505', text: '#FFFFFF', desc: 'Pure zero-power true black with high-contrast monochrome accents' },
    crimson: { name: 'Crimson Fury', type: 'Dark', primary: '#FF2E51', card: '#171219', text: '#FFF1F2', desc: 'Aggressive obsidian noir with competitive crimson gaming glow' },
    forest: { name: 'Forest Calm', type: 'Dark', primary: '#10B981', card: '#0F2117', text: '#ECFDF5', desc: 'Deep moss spruce with soothing emerald spiritual calm' },
    ember: { name: 'Ember Glow', type: 'Dark', primary: '#F59E0B', card: '#1E1815', text: '#FFFBEB', desc: 'Dark roasted charcoal with warm solar sunset amber' },
    dawn: { name: 'Dawn Light', type: 'Light', primary: '#EA580C', card: '#FFF7ED', text: '#7C2D12', desc: 'Luminous sunrise peach with bright daytime clarity' },
    arctic: { name: 'Arctic Ice', type: 'Light', primary: '#2563EB', card: '#EFF6FF', text: '#1E3A8A', desc: 'Crisp glacier white with vibrant cyan-blue highlights' },
    sand: { name: 'Desert Sand', type: 'Light', primary: '#D97706', card: '#FEF3C7', text: '#78350F', desc: 'Warm golden dune parchment with desert oasis accents' },
    sky: { name: 'Sky High', type: 'Light', primary: '#0284C7', card: '#F0F9FF', text: '#0C4A6E', desc: 'Airy cloud cyan with crisp daylight readability' },
    lavender: { name: 'Lavender Mist', type: 'Light', primary: '#7C3AED', card: '#F5F3FF', text: '#4C1D95', desc: 'Subtle twilight violet with relaxing ambient hues' },
    tactical: { name: 'Tactical Lime', type: 'Dark', primary: '#84CC16', card: '#141E0F', text: '#F7FEE7', desc: 'Military night-vision slate with high-visibility tactical lime' }
  };

  const themePills = document.querySelectorAll('.theme-pill');
  const themeCardPreview = document.getElementById('themeCardPreview');
  const themeTitleText = document.getElementById('themeTitleText');
  const themeDescText = document.getElementById('themeDescText');
  const themeAccentBadge = document.getElementById('themeAccentBadge');

  themePills.forEach(pill => {
    pill.addEventListener('click', () => {
      themePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const key = pill.dataset.theme;
      const t = themeDatabase[key];
      if (t && themeCardPreview) {
        themeCardPreview.style.background = t.card;
        themeCardPreview.style.borderColor = t.primary;
        themeCardPreview.style.boxShadow = `0 0 25px ${t.primary}33`;
        if (themeTitleText) {
          themeTitleText.textContent = `${t.name} (${t.type})`;
          themeTitleText.style.color = t.text;
        }
        if (themeDescText) {
          themeDescText.textContent = t.desc;
        }
        if (themeAccentBadge) {
          themeAccentBadge.style.background = t.primary;
          themeAccentBadge.textContent = t.name;
        }
      }
    });
  });

  // ------------------------------------------------------------------------
  // 11. Interactive 10-Language i18n Showcase Card
  // ------------------------------------------------------------------------
  const langTranslations = {
    ar: { name: 'العربية', code: 'AR • RTL Active', dir: 'rtl', tag: 'صاحب الصلاة والألعاب', status: 'آمن للعب - يمكنك بدء الجولة', pray: 'الصلاة خلال {m} دقيقة • إقامة الصلاة في المسجد', sub: '« صلاتك أولاً، ثم العب براحة بال »' },
    ur: { name: 'اردو', code: 'UR • RTL Active', dir: 'rtl', tag: 'نماز اور گیمنگ کا ساتھی', status: 'کھیلنا محفوظ ہے - وقت کافی ہے', pray: 'نماز {m} منٹ میں • باجماعت نماز کی تیاری', sub: '« پہلے نماز، پھر گیمنگ۔ اطمینان سے کھیلیں۔ »' },
    tr: { name: 'Türkçe', code: 'TR • LTR Active', dir: 'ltr', tag: 'Oyuncu Namaz Arkadaşı', status: 'OYNAYABİLİRSİNİZ - Vakit yeterli', pray: '{prayer} {m} dakika sonra • Cemaatle namaz vakti', sub: '« Önce namaz, sonra oyun. Huzurla oyna. »' },
    en: { name: 'English', code: 'EN • Global LTR', dir: 'ltr', tag: 'Gaming Salah Companion', status: 'SAFE TO PLAY - Queue with peace of mind', pray: '{prayer} in {m} minutes • Congregation prayer at mosque', sub: '« Salah first. Gaming second. Stay on time. »' },
    fr: { name: 'Français', code: 'FR • LTR Active', dir: 'ltr', tag: 'Compagnon de Prière pour Gamers', status: 'PRÊT À JOUER - Temps suffisant pour une partie', pray: '{prayer} dans {m} minutes • Prière en congrégation', sub: '« La prière d\'abord, le jeu ensuite. »' },
    de: { name: 'Deutsch', code: 'DE • LTR Active', dir: 'ltr', tag: 'Gaming Gebetsbegleiter', status: 'SICHER ZU SPIELEN - Ausreichend Zeit', pray: '{prayer} in {m} Minuten • Gemeinschaftsgebet', sub: '« Gebet zuerst, Gaming danach. Beruhigt spielen. »' },
    es: { name: 'Español', code: 'ES • LTR Active', dir: 'ltr', tag: 'Compañero de Salah para Gamers', status: 'SEGURO PARA JUGAR - Tiempo suficiente', pray: '{prayer} en {m} minutos • Oración en congregación', sub: '« Primero la oración, luego juega tranquilo. »' },
    id: { name: 'Bahasa Indonesia', code: 'ID • LTR Active', dir: 'ltr', tag: 'Pendamping Shalat Gamers', status: 'AMAN UNTUK MAIN - Waktu cukup', pray: '{prayer} dalam {m} menit • Shalat berjamaah di masjid', sub: '« Shalat nomor satu. Main game tenang. »' },
    ms: { name: 'Bahasa Melayu', code: 'MY • LTR Active', dir: 'ltr', tag: 'Teman Solat Para Pemain Game', status: 'SELAMAT UNTUK MAIN - Ada masa cukup', pray: '{prayer} dalam {m} minit • Solat jemaah di masjid', sub: '« Solat dulu, game kemudian. »' },
    ru: { name: 'Русский', code: 'RU • LTR Active', dir: 'ltr', tag: 'Игровой Намаз Компаньон', status: 'БЕЗОПАСНО ДЛЯ ИГРЫ - Времени достаточно', pray: '{prayer} через {m} минут • Коллективная молитва', sub: '« Сначала намаз, потом игра. Играй со спокойной душой. »' }
  };

  const langPreviewBox = document.getElementById('langPreviewBox');
  const langTag = document.getElementById('langTag');
  const langStatus = document.getElementById('langStatus');
  const langPray = document.getElementById('langPray');
  const langSub = document.getElementById('langSub');
  const langCodeDisplay = document.getElementById('langCodeDisplay');

  function updateLanguagePreview(code) {
    const item = langTranslations[code || currentActiveLang] || langTranslations.en;
    if (item && langPreviewBox) {
      const now = new Date();
      let nextPrayerName = 'Next Salah';
      let diffM = 45;

      if (currentActiveSchedule) {
        const prayers = [
          { key: 'fajr', name: 'Fajr', date: parseTimeStringToToday(currentActiveSchedule.fajr) },
          { key: 'dhuhr', name: 'Dhuhr', date: parseTimeStringToToday(currentActiveSchedule.dhuhr) },
          { key: 'asr', name: 'Asr', date: parseTimeStringToToday(currentActiveSchedule.asr) },
          { key: 'maghrib', name: 'Maghrib', date: parseTimeStringToToday(currentActiveSchedule.maghrib) },
          { key: 'isha', name: 'Isha', date: parseTimeStringToToday(currentActiveSchedule.isha) }
        ];
        let nextP = prayers.find(p => p.date && p.date > now) || prayers[0];
        let target = nextP.date ? nextP.date.getTime() : now.getTime();
        if (target <= now.getTime()) target += 24 * 60 * 60 * 1000;
        diffM = Math.max(1, Math.round((target - now.getTime()) / (1000 * 60)));
        nextPrayerName = getLocalizedPrayerName(nextP.key);
      }

      let prayFormatted = item.pray.replace('{prayer}', nextPrayerName).replace('{m}', formatHoursMinutes(diffM, code));

      langPreviewBox.dir = item.dir;
      if (langTag) langTag.innerHTML = `<i class="fa-solid fa-language"></i> <span>${item.tag}</span>`;
      if (langStatus) langStatus.innerHTML = `<i class="fa-solid fa-circle-check text-emerald"></i> <span class="lang-status-text">${item.status}</span>`;
      if (langPray) langPray.innerHTML = `<i class="fa-solid fa-clock text-amber"></i> <span>${prayFormatted}</span>`;
      if (langSub) langSub.textContent = item.sub;
      if (langCodeDisplay) langCodeDisplay.textContent = item.code;
    }
  }

  // ------------------------------------------------------------------------
  // 12. Interactive Session Timeline Simulator
  // ------------------------------------------------------------------------
  const sessionHoursInput = document.getElementById('sessionHoursInput');
  const sessionHoursVal = document.getElementById('sessionHoursVal');
  const timelineFlow = document.getElementById('timelineFlow');
  const sessionPresetPills = document.querySelectorAll('.spp-btn');

  function updateSliderBackground(val) {
    if (!sessionHoursInput) return;
    const min = parseFloat(sessionHoursInput.min) || 1;
    const max = parseFloat(sessionHoursInput.max) || 12;
    const pct = ((val - min) / (max - min)) * 100;
    const isRtl = document.documentElement.dir === 'rtl';
    if (isRtl) {
      sessionHoursInput.style.background = `linear-gradient(270deg, #10B981, #06B6D4 ${pct}%, rgba(255, 255, 255, 0.1) ${pct}%)`;
    } else {
      sessionHoursInput.style.background = `linear-gradient(90deg, #10B981, #06B6D4 ${pct}%, rgba(255, 255, 255, 0.1) ${pct}%)`;
    }
  }

  function syncPresetPills(hours) {
    sessionPresetPills.forEach(btn => {
      if (parseFloat(btn.dataset.hours) === hours) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  function formatTimelineDuration(minutes, lang, short = false) {
    const m = Math.max(0, Math.round(minutes));
    const h = Math.floor(m / 60);
    const remM = m % 60;
    const l = lang || currentActiveLang || 'en';

    if (short) {
      if (l === 'ar') {
        if (h > 0 && remM > 0) return `${h}س ${remM}د`;
        if (h > 0) return `${h}س`;
        return `${remM}د`;
      }
      if (l === 'ur') {
        if (h > 0 && remM > 0) return `${h}گھنٹے ${remM}منٹ`;
        if (h > 0) return `${h}گھنٹے`;
        return `${remM}منٹ`;
      }
      if (l === 'tr') {
        if (h > 0 && remM > 0) return `${h} sa ${remM} dk`;
        if (h > 0) return `${h} sa`;
        return `${remM} dk`;
      }
      if (l === 'de') {
        if (h > 0 && remM > 0) return `${h} Std. ${remM} Min.`;
        if (h > 0) return `${h} Std.`;
        return `${remM} Min.`;
      }
      if (l === 'ru') {
        if (h > 0 && remM > 0) return `${h} ч ${remM} мин`;
        if (h > 0) return `${h} ч`;
        return `${remM} мин`;
      }
      if (l === 'id') {
        if (h > 0 && remM > 0) return `${h} jam ${remM} mnt`;
        if (h > 0) return `${h} jam`;
        return `${remM} mnt`;
      }
      if (l === 'ms') {
        if (h > 0 && remM > 0) return `${h} jam ${remM} min`;
        if (h > 0) return `${h} jam`;
        return `${remM} min`;
      }
      if (l === 'es') {
        if (h > 0 && remM > 0) return `${h}h ${remM}min`;
        if (h > 0) return `${h}h`;
        return `${remM}min`;
      }
      if (h > 0 && remM > 0) return `${h}h ${remM}m`;
      if (h > 0) return `${h}h`;
      return `${remM}m`;
    }

    if (l === 'ar') {
      if (h > 0 && remM > 0) return `${h} ${h === 1 ? 'ساعة' : (h === 2 ? 'ساعتان' : (h <= 10 ? 'ساعات' : 'ساعة'))} و ${remM} ${remM <= 10 ? 'دقائق' : 'دقيقة'}`;
      if (h > 0) return `${h} ${h === 1 ? 'ساعة' : (h === 2 ? 'ساعتان' : (h <= 10 ? 'ساعات' : 'ساعة'))}`;
      return `${remM} ${remM <= 10 ? 'دقائق' : 'دقيقة'}`;
    }
    if (l === 'ur') {
      if (h > 0 && remM > 0) return `${h} گھنٹے ${remM} منٹ`;
      if (h > 0) return `${h} گھنٹے`;
      return `${remM} منٹ`;
    }
    if (l === 'tr') {
      if (h > 0 && remM > 0) return `${h} saat ${remM} dakika`;
      if (h > 0) return `${h} saat`;
      return `${remM} dakika`;
    }
    if (l === 'fr') {
      if (h > 0 && remM > 0) return `${h}h ${remM} min`;
      if (h > 0) return `${h} ${h > 1 ? 'heures' : 'heure'}`;
      return `${remM} min`;
    }
    if (l === 'de') {
      if (h > 0 && remM > 0) return `${h} Std. ${remM} Min.`;
      if (h > 0) return `${h} ${h > 1 ? 'Stunden' : 'Stunde'}`;
      return `${remM} Minuten`;
    }
    if (l === 'es') {
      if (h > 0 && remM > 0) return `${h}h ${remM} min`;
      if (h > 0) return `${h} ${h > 1 ? 'horas' : 'hora'}`;
      return `${remM} minutos`;
    }
    if (l === 'id') {
      if (h > 0 && remM > 0) return `${h} jam ${remM} menit`;
      if (h > 0) return `${h} jam`;
      return `${remM} menit`;
    }
    if (l === 'ms') {
      if (h > 0 && remM > 0) return `${h} jam ${remM} minit`;
      if (h > 0) return `${h} jam`;
      return `${remM} minit`;
    }
    if (l === 'ru') {
      if (h > 0 && remM > 0) return `${h} ч ${remM} мин`;
      if (h > 0) return `${h} ч`;
      return `${remM} минут`;
    }
    if (h > 0 && remM > 0) return `${h}h ${remM}m`;
    if (h > 0) return `${h} ${h === 1 ? 'Hour' : 'Hours'}`;
    return `${remM} mins`;
  }

  function renderSessionTimeline() {
    if (!sessionHoursInput || !timelineFlow) return;
    const hours = parseFloat(sessionHoursInput.value);
    const pMap = prayerNamesMap[currentActiveLang] || prayerNamesMap.en;
    const lang = currentActiveLang || 'en';

    if (sessionHoursVal) {
      sessionHoursVal.textContent = lang === 'ar'
        ? `${hours} ساعات`
        : lang === 'ur'
        ? `${hours} گھنٹے`
        : lang === 'tr'
        ? `${hours} Saat`
        : lang === 'fr'
        ? `${hours} Heures`
        : lang === 'de'
        ? `${hours} Stunden`
        : lang === 'es'
        ? `${hours} Horas`
        : `${hours} Hours`;
    }
    updateSliderBackground(hours);
    syncPresetPills(hours);

    const now = new Date();
    const end = new Date(now.getTime() + hours * 60 * 60 * 1000);
    const formatTime = (d) => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Localized badge labels
    const playBadgeLabel = lang === 'ar' ? 'لعب' : lang === 'ur' ? 'کھیل' : lang === 'tr' ? 'Oyun' : lang === 'fr' ? 'Jeu' : lang === 'de' ? 'Spiel' : lang === 'es' ? 'Juego' : lang === 'id' ? 'Main' : lang === 'ms' ? 'Main' : lang === 'ru' ? 'Игра' : 'Play';
    const breakBadgeLabel = lang === 'ar' ? 'استراحة' : lang === 'ur' ? 'وقفہ' : lang === 'tr' ? 'Mola' : lang === 'fr' ? 'Pause' : lang === 'de' ? 'Pause' : lang === 'es' ? 'Pausa' : lang === 'id' ? 'Istirahat' : lang === 'ms' ? 'Rehat' : lang === 'ru' ? 'Перерыв' : 'Break';
    const totalBadgeLabel = lang === 'ar' ? 'إجمالي' : lang === 'ur' ? 'کل' : lang === 'tr' ? 'Toplam' : lang === 'fr' ? 'Total' : lang === 'de' ? 'Gesamt' : lang === 'es' ? 'Total' : lang === 'id' ? 'Total' : lang === 'ms' ? 'Jumlah' : lang === 'ru' ? 'Всего' : 'Total';

    const cityName = currentActiveSchedule?.name || (lang === 'ar' ? 'مدينتك' : lang === 'ur' ? 'آپ کا شہر' : 'Local City');

    let allPrayers = [];
    if (currentActiveSchedule) {
      const prayerKeys = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
      // Day 0
      prayerKeys.forEach(k => {
        const d = parseTimeStringToToday(currentActiveSchedule[k]);
        if (d) allPrayers.push({ key: k, name: pMap[k], date: d });
      });
      // Day 1 (covers overnight and multi-hour marathons)
      prayerKeys.forEach(k => {
        const d = parseTimeStringToToday(currentActiveSchedule[k]);
        if (d) allPrayers.push({ key: k, name: pMap[k], date: new Date(d.getTime() + 24 * 60 * 60 * 1000) });
      });
      // Day 2 (safeguard for long marathons)
      prayerKeys.forEach(k => {
        const d = parseTimeStringToToday(currentActiveSchedule[k]);
        if (d) allPrayers.push({ key: k, name: pMap[k], date: new Date(d.getTime() + 48 * 60 * 60 * 1000) });
      });
    }

    const prayersInSession = allPrayers
      .filter(p => p.date && p.date.getTime() > now.getTime() && p.date.getTime() < end.getTime())
      .sort((a, b) => a.date.getTime() - b.date.getTime());

    let html = '';
    let totalGamingMins = 0;
    let totalBreakMins = 0;

    if (prayersInSession.length > 0) {
      // 1. Initial Start Step
      const firstPrayer = prayersInSession[0];
      const firstSegMinutes = Math.max(0, Math.round((firstPrayer.date.getTime() - now.getTime()) / (60 * 1000)));
      totalGamingMins += firstSegMinutes;
      const firstShortDur = formatTimelineDuration(firstSegMinutes, lang, true);
      const firstLongDur = formatTimelineDuration(firstSegMinutes, lang, false);

      const startTitle = lang === 'ar'
        ? `بدء جلسة اللعب (متوافقة مع ${cityName})`
        : lang === 'ur'
        ? `گیمنگ سیشن کا آغاز (${cityName} کے مطابق)`
        : `Gaming Session Starts (Synced for ${cityName})`;

      const startSub = lang === 'ar'
        ? `فترة لعب مدتها ${firstLongDur} قبل صلاة ${firstPrayer.name}`
        : lang === 'ur'
        ? `${firstPrayer.name} سے پہلے ${firstLongDur} کا محفوظ گیمنگ وقفہ`
        : lang === 'tr'
        ? `${firstPrayer.name} vaktinden önce ${firstLongDur} güvenli oyun süresi`
        : lang === 'fr'
        ? `Fenêtre de jeu de ${firstLongDur} avant ${firstPrayer.name}`
        : lang === 'de'
        ? `${firstLongDur} Gaming-Fenster vor ${firstPrayer.name}`
        : `${firstLongDur} gaming window before ${firstPrayer.name}`;

      html += `
        <div class="flow-step">
          <span class="flow-time">${formatTime(now)}</span>
          <div class="flow-body">
            <div class="flow-header-line">
              <span class="flow-desc">
                <i class="fa-solid fa-gamepad text-emerald"></i>
                <span class="flow-title">${startTitle}</span>
              </span>
              <span class="flow-duration-badge flow-badge-play">
                <i class="fa-solid fa-hourglass-half"></i>
                <span>${firstShortDur} ${playBadgeLabel}</span>
              </span>
            </div>
            <div class="flow-detail-text">${startSub}</div>
          </div>
        </div>
      `;

      // 2. Prayer Breaks & Subsequent Gaming Resumptions
      for (let i = 0; i < prayersInSession.length; i++) {
        const prayer = prayersInSession[i];
        const prayerBreakMin = 15;
        totalBreakMins += prayerBreakMin;
        const resumeTime = new Date(prayer.date.getTime() + prayerBreakMin * 60 * 1000);
        const breakShortDur = formatTimelineDuration(prayerBreakMin, lang, true);

        const breakTitle = lang === 'ar'
          ? `استراحة صلاة ${prayer.name} (الأذان ${formatTime(prayer.date)})`
          : lang === 'ur'
          ? `${prayer.name} کے لیے وقفہ (اذان ${formatTime(prayer.date)})`
          : `${prayer.name} Prayer Break (Adhan at ${formatTime(prayer.date)})`;

        const breakSub = lang === 'ar'
          ? `15 دقيقة للوضوء وأداء الصلاة جماعة في وقتها`
          : lang === 'ur'
          ? `15 منٹ وضو اور باجماعت نماز کی بروقت ادائیگی`
          : `15m Wudu & Salah • Reset focus and pray on time`;

        html += `
          <div class="flow-step prayer">
            <span class="flow-time text-amber font-bold">${formatTime(prayer.date)}</span>
            <div class="flow-body">
              <div class="flow-header-line">
                <span class="flow-desc text-amber">
                  <i class="fa-solid fa-mosque text-amber"></i>
                  <span class="flow-title">${breakTitle}</span>
                </span>
                <span class="flow-duration-badge flow-badge-prayer">
                  <i class="fa-solid fa-mosque"></i>
                  <span>${breakShortDur} ${breakBadgeLabel}</span>
                </span>
              </div>
              <div class="flow-detail-text" style="color: rgba(245, 158, 11, 0.85);">${breakSub}</div>
            </div>
          </div>
        `;

        // Only show resume window if resumeTime is before end
        if (resumeTime.getTime() < end.getTime()) {
          const nextTarget = (i + 1 < prayersInSession.length) ? prayersInSession[i + 1].date : end;
          const segMinutes = Math.max(0, Math.round((nextTarget.getTime() - resumeTime.getTime()) / (60 * 1000)));
          totalGamingMins += segMinutes;
          const segShortDur = formatTimelineDuration(segMinutes, lang, true);
          const segLongDur = formatTimelineDuration(segMinutes, lang, false);

          const resumeTitle = lang === 'ar'
            ? `استئناف اللعب (تمت صلاة ${prayer.name} في وقتها براحة بال)`
            : lang === 'ur'
            ? `دوبارہ کھیل شروع (${prayer.name} وقت پر ادا کی گئی)`
            : `Resume Gaming Window (${prayer.name} prayed on-time with zero guilt)`;

          let resumeSub = '';
          if (i + 1 < prayersInSession.length) {
            const nextP = prayersInSession[i + 1];
            resumeSub = lang === 'ar'
              ? `فترة لعب آمنة مدتها ${segLongDur} حتى صلاة ${nextP.name}`
              : lang === 'ur'
              ? `${nextP.name} تک ${segLongDur} کا محفوظ گیمنگ وقت`
              : `${segLongDur} safe gaming window until ${nextP.name}`;
          } else {
            resumeSub = lang === 'ar'
              ? `فترة لعب ختامية مدتها ${segLongDur} حتى نهاية الجلسة`
              : lang === 'ur'
              ? `سیشن کے اختتام تک ${segLongDur} کا آخری گیمنگ مرحلہ`
              : `${segLongDur} final gaming stretch until session concludes`;
          }

          html += `
            <div class="flow-step">
              <span class="flow-time">${formatTime(resumeTime)}</span>
              <div class="flow-body">
                <div class="flow-header-line">
                  <span class="flow-desc">
                    <i class="fa-solid fa-play text-cyan"></i>
                    <span class="flow-title">${resumeTitle}</span>
                  </span>
                  <span class="flow-duration-badge flow-badge-play">
                    <i class="fa-solid fa-hourglass-half"></i>
                    <span>${segShortDur} ${playBadgeLabel}</span>
                  </span>
                </div>
                <div class="flow-detail-text">${resumeSub}</div>
              </div>
            </div>
          `;
        }
      }
    } else {
      // No Adhans in session: 100% uninterrupted gaming
      const fullMins = Math.round(hours * 60);
      totalGamingMins = fullMins;
      const fullShortDur = formatTimelineDuration(fullMins, lang, true);
      const fullLongDur = formatTimelineDuration(fullMins, lang, false);

      const startTitle = lang === 'ar'
        ? `بدء جلسة اللعب (متوافقة مع ${cityName})`
        : lang === 'ur'
        ? `گیمنگ سیشن کا آغاز (${cityName} کے مطابق)`
        : `Gaming Session Starts (Synced for ${cityName})`;

      const startSub = lang === 'ar'
        ? `جلسة لعب متواصلة لمدة ${fullLongDur} دون أي تداخل مع مواقيت الصلاة`
        : lang === 'ur'
        ? `${fullLongDur} بغیر کسی رکاوٹ کے گیمنگ کا وقت`
        : `Uninterrupted Queue Window (${fullLongDur} safe playtime with no Adhans)`;

      html += `
        <div class="flow-step">
          <span class="flow-time">${formatTime(now)}</span>
          <div class="flow-body">
            <div class="flow-header-line">
              <span class="flow-desc">
                <i class="fa-solid fa-gamepad text-emerald"></i>
                <span class="flow-title">${startTitle}</span>
              </span>
              <span class="flow-duration-badge flow-badge-play">
                <i class="fa-solid fa-circle-check"></i>
                <span>${fullShortDur} ${playBadgeLabel}</span>
              </span>
            </div>
            <div class="flow-detail-text">${startSub}</div>
          </div>
        </div>
      `;
    }

    // 3. Final Session Concludes Step
    const totalPlayStr = formatTimelineDuration(totalGamingMins, lang, false);
    const totalBreakStr = formatTimelineDuration(totalBreakMins, lang, false);
    const prayerCount = prayersInSession.length;

    const endTitle = lang === 'ar'
      ? `نهاية الجلسة (${hours} ساعات مع صلوات مكتملة في وقتها)`
      : lang === 'ur'
      ? `سیشن کا اختتام (${hours} گھنٹے تمام نمازوں کی بروقت ادائیگی کے ساتھ)`
      : `Session Concludes (${hours} Hours planned with all prayers on time)`;

    const endSub = prayerCount > 0
      ? (lang === 'ar'
          ? `${totalPlayStr} لعب فعلي • ${totalBreakStr} استراحات للصلاة (${prayerCount} ${prayerCount === 1 ? 'صلاة' : (prayerCount === 2 ? 'صلاتان' : 'صلوات')})`
          : lang === 'ur'
          ? `${totalPlayStr} گیمنگ • ${totalBreakStr} نماز کے وقفے (${prayerCount} نمازیں)`
          : `${totalPlayStr} total gaming • ${totalBreakStr} Salah breaks (${prayerCount} ${prayerCount === 1 ? 'prayer' : 'prayers'})`)
      : (lang === 'ar'
          ? `${totalPlayStr} لعب متواصل • صفر تأخير للصلوات`
          : lang === 'ur'
          ? `${totalPlayStr} بغیر رکاوٹ کھیل • نماز کا صفر حرج`
          : `${totalPlayStr} uninterrupted gaming • Zero prayer disruptions`);

    const endShortDur = formatTimelineDuration(hours * 60, lang, true);

    html += `
      <div class="flow-step concludes">
        <span class="flow-time text-cyan font-bold">${formatTime(end)}</span>
        <div class="flow-body">
          <div class="flow-header-line">
            <span class="flow-desc text-cyan">
              <i class="fa-solid fa-flag-checkered text-cyan"></i>
              <span class="flow-title">${endTitle}</span>
            </span>
            <span class="flow-duration-badge flow-badge-conclude">
              <i class="fa-solid fa-flag-checkered"></i>
              <span>${endShortDur} ${totalBadgeLabel}</span>
            </span>
          </div>
          <div class="flow-detail-text" style="color: rgba(6, 182, 212, 0.85);">${endSub}</div>
        </div>
      </div>
    `;

    timelineFlow.innerHTML = html;
  }

  if (sessionHoursInput) {
    sessionHoursInput.addEventListener('input', renderSessionTimeline);
    renderSessionTimeline();
  }

  sessionPresetPills.forEach(btn => {
    btn.addEventListener('click', () => {
      const h = parseFloat(btn.dataset.hours);
      if (sessionHoursInput) {
        sessionHoursInput.value = h;
        renderSessionTimeline();
      }
    });
  });

  // ------------------------------------------------------------------------
  // 13. Smart Web App Link Resolution & Initialization
  // ------------------------------------------------------------------------
  const webAppLaunchBtns = document.querySelectorAll('.web-app-launch-btn');
  webAppLaunchBtns.forEach(btn => {
    const basePath = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '');
    btn.href = (basePath ? basePath : '') + '/app/';
    btn.target = '_self';
  });

  // Initialize Language Preference: Check localStorage -> Check navigator.language -> Fallback to 'en'
  let initLang = 'en';
  try {
    const savedLang = localStorage.getItem('preferred_language');
    if (savedLang && languageMeta[savedLang]) {
      initLang = savedLang;
    } else if (navigator.language) {
      const navLang = navigator.language.split('-')[0].toLowerCase();
      if (languageMeta[navLang]) {
        initLang = navLang;
      }
    }
  } catch (e) {}

  // Apply initial language & start location lookup
  setLanguage(initLang);
  handleAutoDetectLocation();

  // ------------------------------------------------------------------------
  // 14. Real-Time Live Ticker & Tab Lifecycle Manager
  // Actively updates clock, countdowns, 24H laser needle, queue checks,
  // session planner milestones, and language previews in real-time.
  // Immediately recalculates everything when user returns to the tab.
  // ------------------------------------------------------------------------
  let lastTickerMinute = -1;
  let lastTickerDay = -1;

  function updateLiveNumbers(force = false) {
    const now = new Date();
    const currentMinute = now.getMinutes();
    const currentDay = now.getDate();

    // 1. Live Clock updates every second
    if (liveClock) {
      liveClock.textContent = now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    }

    // 2. High-precision continuous 24H Laser Needle movement
    const totalMinutes = 1440;
    const nowMinutes = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
    const nowPct = Math.min(100, Math.max(0, (nowMinutes / totalMinutes) * 100));
    const pgtNowNeedle = document.getElementById('pgtNowNeedle');
    if (pgtNowNeedle) {
      pgtNowNeedle.style.left = `${nowPct.toFixed(3)}%`;
    }

    // 3. Handle midnight / calendar day rollover
    if (lastTickerDay !== -1 && lastTickerDay !== currentDay) {
      if (currentActiveSchedule && currentActiveSchedule.lat && currentActiveSchedule.lng) {
        const calc = computeAstronomicalPrayerTimes(currentActiveSchedule.lat, currentActiveSchedule.lng);
        currentActiveSchedule = { ...currentActiveSchedule, ...calc };
      }
      force = true;
    }
    lastTickerDay = currentDay;

    // 4. Minute-level & state-level dynamic calculations
    const minuteChanged = currentMinute !== lastTickerMinute;
    if (minuteChanged || force) {
      lastTickerMinute = currentMinute;

      // Update Hero HUD, Timeline Progress Bar %, and 24H Timeline countdown chips
      if (currentActiveSchedule) {
        updatePrayerHighlightsAndCountdown(currentActiveSchedule);
      }

      // Update Queue Check game modes, durations, surplus minutes, and safety verdicts
      if (typeof renderRecommendedGameActivities === 'function') {
        renderRecommendedGameActivities();
      }

      // Update Interactive Session Timeline interval milestones & timestamps
      if (typeof renderSessionTimeline === 'function') {
        renderSessionTimeline();
      }

      // Update Language showcase preview card countdown
      if (typeof updateLanguagePreview === 'function') {
        updateLanguagePreview(currentActiveLang);
      }
    }
  }

  // Initial immediate live sync
  updateLiveNumbers(true);

  // Active 1-second continuous ticker
  setInterval(() => {
    updateLiveNumbers(false);
  }, 1000);

  // Tab Return / Window Focus Lifecycle Listeners (Instant refresh on tab resume)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      updateLiveNumbers(true);
    }
  });

  window.addEventListener('focus', () => {
    updateLiveNumbers(true);
  });

  window.addEventListener('pageshow', () => {
    updateLiveNumbers(true);
  });

  window.addEventListener('online', () => {
    updateLiveNumbers(true);
  });
});
