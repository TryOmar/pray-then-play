// ==========================================================================
// PRAY THEN PLAY — INTERACTIVE ENGINE & CLIENT SCRIPT (v2.0)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. Live Clock & Sticky Navbar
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
  setInterval(updateClock, 1000);
  updateClock();

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  // ------------------------------------------------------------------------
  // 2. Mobile Navigation Drawer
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
  // 3. Full Game Catalog & Activity Modes Database
  // ------------------------------------------------------------------------
  const gameCatalog = {
    valorant: {
      name: 'Valorant',
      category: 'fps',
      icon: 'assets/icons/valorant.svg',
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
      icon: 'assets/icons/cs2.svg',
      modes: [
        { name: 'Premier / Competitive', duration: 40, desc: 'MR12 standard ranked match' },
        { name: 'Wingman 2v2', duration: 15, desc: 'Short 2v2 tactical mode' },
        { name: 'Casual / Deathmatch', duration: 10, desc: 'Drop-in pausable mode' }
      ]
    },
    league: {
      name: 'League of Legends',
      category: 'moba',
      icon: 'assets/icons/league.svg',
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
      icon: 'assets/icons/dota.svg',
      modes: [
        { name: 'Ranked All Pick', duration: 45, desc: 'Full high-commitment match' },
        { name: 'Turbo Mode', duration: 25, desc: 'Accelerated gold and XP mode' }
      ]
    },
    rocket: {
      name: 'Rocket League',
      category: 'casual',
      icon: 'assets/icons/rocket.svg',
      modes: [
        { name: 'Ranked 2v2 / 3v3', duration: 7, desc: 'Standard 5 min match + OT variance' },
        { name: 'Scheduled Tournament', duration: 35, desc: 'Multi-round bracket series' },
        { name: 'Casual / Extra Modes', duration: 6, desc: 'Drop-in arcade matches' }
      ]
    },
    fortnite: {
      name: 'Fortnite',
      category: 'br',
      icon: 'assets/icons/fortnite.svg',
      modes: [
        { name: 'Ranked Battle Royale', duration: 22, desc: 'Late game end-circle survival' },
        { name: 'Casual BR / Zero Build', duration: 18, desc: 'Standard battle royale session' },
        { name: 'Creative / Lego / Festival', duration: 20, desc: 'Pausable casual sandbox' }
      ]
    },
    apex: {
      name: 'Apex Legends',
      category: 'br',
      icon: 'assets/icons/apex.svg',
      modes: [
        { name: 'Ranked Battle Royale', duration: 20, desc: 'Squad ranked survival match' },
        { name: 'Mixtape (Control/Gun Run)', duration: 12, desc: 'Quick respawn arcade' }
      ]
    },
    overwatch: {
      name: 'Overwatch 2',
      category: 'fps',
      icon: 'assets/icons/overwatch.svg',
      modes: [
        { name: 'Competitive Role Queue', duration: 20, desc: '2-round competitive objective' },
        { name: 'Quick Play / Arcade', duration: 10, desc: 'Single-round fast match' }
      ]
    },
    r6: {
      name: 'Rainbow Six Siege',
      category: 'fps',
      icon: 'assets/icons/r6.svg',
      modes: [
        { name: 'Ranked / Standard', duration: 30, desc: 'Multi-round tactical bomb defusal' },
        { name: 'Quick Match / Arcade', duration: 12, desc: 'Fast tactical rounds' }
      ]
    },
    fc24: {
      name: 'EA Sports FC 25',
      category: 'casual',
      icon: 'assets/icons/fc24.svg',
      modes: [
        { name: 'UT Champions / Rivals', duration: 18, desc: 'Full 90-min online match + ET' },
        { name: 'Career Mode / Kick-Off', duration: 15, desc: 'Pausable offline match' }
      ]
    },
    warzone: {
      name: 'CoD: Warzone',
      category: 'br',
      icon: 'assets/icons/warzone.svg',
      modes: [
        { name: 'Battle Royale Squads', duration: 25, desc: 'Full Al Mazrah / Urzikstan match' },
        { name: 'Resurgence / Plunder', duration: 15, desc: 'Fast respawn tactical mode' }
      ]
    },
    minecraft: {
      name: 'Minecraft',
      category: 'casual',
      icon: 'assets/icons/minecraft.svg',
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
      icon: 'assets/icons/roblox.svg',
      modes: [
        { name: 'Competitive Rivals / Bedwars', duration: 12, desc: 'Short match-based game' },
        { name: 'Casual Obby / Roleplay', duration: 20, desc: 'Drop-in flexible minigames' }
      ]
    },
    brawlstars: {
      name: 'Brawl Stars',
      category: 'mobile',
      icon: 'assets/icons/brawlstars.svg',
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
      icon: 'assets/icons/genshin.svg',
      modes: [
        { name: 'Daily Commissions & Resin', duration: 15, desc: 'Pausable daily routine' },
        { name: 'Spiral Abyss Floor 12', duration: 20, desc: 'Challenging timed combat' }
      ]
    }
  };

  // ------------------------------------------------------------------------
  // 4. Interactive Queue Risk Calculator Logic
  // ------------------------------------------------------------------------
  let selectedGameKey = 'valorant';
  let selectedGameModeIndex = 0;

  const modeSelect = document.getElementById('gameModeSelect');
  const timeRemainingInput = document.getElementById('timeRemainingInput');
  const timeRemainingVal = document.getElementById('timeRemainingVal');
  const bufferInput = document.getElementById('bufferInput');
  const bufferVal = document.getElementById('bufferVal');

  const calcMatchDuration = document.getElementById('calcMatchDuration');
  const calcBufferDisplay = document.getElementById('calcBufferDisplay');
  const calcRequiredTotal = document.getElementById('calcRequiredTotal');

  const calcStatusBadge = document.getElementById('calcStatusBadge');
  const calcStatusIcon = document.getElementById('calcStatusIcon');
  const calcStatusTitle = document.getElementById('calcStatusTitle');
  const calcVerdictHeadline = document.getElementById('calcVerdictHeadline');
  const calcVerdictDesc = document.getElementById('calcVerdictDesc');

  const barMatch = document.getElementById('barMatch');
  const barBuffer = document.getElementById('barBuffer');
  const barSpare = document.getElementById('barSpare');

  function populateModesForSelectedGame() {
    if (!modeSelect) return;
    const game = gameCatalog[selectedGameKey];
    modeSelect.innerHTML = '';
    game.modes.forEach((m, idx) => {
      const opt = document.createElement('option');
      opt.value = idx;
      opt.textContent = `${m.name} (${m.duration} min)`;
      modeSelect.appendChild(opt);
    });
    modeSelect.value = selectedGameModeIndex;
  }

  function calculateRisk() {
    if (!timeRemainingInput || !bufferInput) return;

    const game = gameCatalog[selectedGameKey] || gameCatalog.valorant;
    const mode = game.modes[selectedGameModeIndex] || game.modes[0];
    const matchMin = mode.duration;

    const timeRemaining = parseInt(timeRemainingInput.value, 10);
    const buffer = parseInt(bufferInput.value, 10);
    const totalRequired = matchMin + buffer;
    const spareTime = timeRemaining - totalRequired;

    if (timeRemainingVal) timeRemainingVal.textContent = `${timeRemaining} min`;
    if (bufferVal) bufferVal.textContent = `${buffer} min`;
    if (calcMatchDuration) calcMatchDuration.textContent = `${matchMin}m`;
    if (calcBufferDisplay) calcBufferDisplay.textContent = `${buffer}m`;
    if (calcRequiredTotal) calcRequiredTotal.textContent = `${totalRequired}m`;

    if (calcStatusBadge && calcStatusIcon && calcStatusTitle && calcVerdictHeadline && calcVerdictDesc) {
      calcStatusBadge.className = 'result-badge';
      calcStatusIcon.className = 'fa-solid';

      if (timeRemaining >= totalRequired) {
        calcStatusBadge.classList.add('status-safe');
        calcStatusIcon.classList.add('fa-circle-check');
        calcStatusTitle.textContent = 'SAFE TO PLAY';
        calcVerdictHeadline.textContent = `Safe for 1 match of ${game.name}`;
        calcVerdictDesc.textContent = `You will finish comfortably with ~${spareTime} minutes to spare before Adhan. Safe to queue.`;
      } else if (timeRemaining >= matchMin) {
        calcStatusBadge.classList.add('status-caution');
        calcStatusIcon.classList.add('fa-triangle-exclamation');
        calcStatusTitle.textContent = 'CAUTION (BUFFER RISK)';
        calcVerdictHeadline.textContent = 'Close to prayer buffer';
        calcVerdictDesc.textContent = `Match finishes inside your ${buffer}m Wudu buffer. Switch to a shorter mode (e.g. Swiftplay/ARAM) or prepare for prayer.`;
      } else {
        calcStatusBadge.classList.add('status-danger');
        calcStatusIcon.classList.add('fa-circle-xmark');
        calcStatusTitle.textContent = 'IMMINENT ADHAN / DO NOT QUEUE';
        calcVerdictHeadline.textContent = 'Salah is due soon';
        calcVerdictDesc.textContent = `A ${matchMin}m match will overlap into prayer time by ${Math.abs(timeRemaining - matchMin)} minutes. Pause gaming and pray first!`;
      }
    }

    if (barMatch && barBuffer && barSpare) {
      const totalBarWidth = Math.max(timeRemaining, totalRequired);
      const matchPct = Math.min(100, Math.round((matchMin / totalBarWidth) * 100));
      const bufferPct = Math.min(100 - matchPct, Math.round((buffer / totalBarWidth) * 100));
      const sparePct = Math.max(0, 100 - matchPct - bufferPct);

      barMatch.style.width = `${matchPct}%`;
      barMatch.textContent = `Match (${matchMin}m)`;
      barBuffer.style.width = `${bufferPct}%`;
      barBuffer.textContent = `Buffer (${buffer}m)`;
      barSpare.style.width = `${sparePct}%`;
      barSpare.textContent = sparePct > 8 ? `Spare (${Math.max(0, spareTime)}m)` : '';
    }
  }

  const gameButtons = document.querySelectorAll('.game-btn');
  gameButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      gameButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedGameKey = btn.dataset.id;
      selectedGameModeIndex = 0;
      populateModesForSelectedGame();
      calculateRisk();
    });
  });

  if (modeSelect) {
    modeSelect.addEventListener('change', (e) => {
      selectedGameModeIndex = parseInt(e.target.value, 10);
      calculateRisk();
    });
  }

  // Quick Buffer Preset Pills
  const bufferPills = document.querySelectorAll('.buf-pill');
  bufferPills.forEach(pill => {
    pill.addEventListener('click', () => {
      bufferPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const val = parseInt(pill.dataset.val, 10);
      if (bufferInput) bufferInput.value = val;
      calculateRisk();
    });
  });

  // Filter Categories
  const filterPills = document.querySelectorAll('.filter-pill');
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

  if (timeRemainingInput) timeRemainingInput.addEventListener('input', calculateRisk);
  if (bufferInput) bufferInput.addEventListener('input', calculateRisk);

  populateModesForSelectedGame();
  calculateRisk();

  // ------------------------------------------------------------------------
  // 5. 24-Hour City Preset Switcher for Bento Schedule
  // ------------------------------------------------------------------------
  const cityScheduleData = {
    cairo: { fajr: '4:42 AM', dhuhr: '12:59 PM', asr: '4:36 PM', maghrib: '7:28 PM', isha: '8:48 PM', next: 'Asr in 52m', nextTime: 'Adhan at 4:36 PM • Window ends 7:28 PM' },
    makkah: { fajr: '4:52 AM', dhuhr: '12:22 PM', asr: '3:45 PM', maghrib: '6:42 PM', isha: '8:12 PM', next: 'Asr in 48m', nextTime: 'Adhan at 3:45 PM • Window ends 6:42 PM' },
    riyadh: { fajr: '4:15 AM', dhuhr: '12:05 PM', asr: '3:32 PM', maghrib: '6:27 PM', isha: '7:57 PM', next: 'Asr in 45m', nextTime: 'Adhan at 3:32 PM • Window ends 6:27 PM' },
    london: { fajr: '4:08 AM', dhuhr: '1:06 PM', asr: '5:02 PM', maghrib: '8:15 PM', isha: '9:40 PM', next: 'Asr in 1h 18m', nextTime: 'Adhan at 5:02 PM • Window ends 8:15 PM' },
    istanbul: { fajr: '4:38 AM', dhuhr: '1:12 PM', asr: '4:58 PM', maghrib: '8:02 PM', isha: '9:32 PM', next: 'Asr in 1h 05m', nextTime: 'Adhan at 4:58 PM • Window ends 8:02 PM' },
    newyork: { fajr: '5:02 AM', dhuhr: '1:04 PM', asr: '4:52 PM', maghrib: '7:52 PM', isha: '9:12 PM', next: 'Asr in 1h 22m', nextTime: 'Adhan at 4:52 PM • Window ends 7:52 PM' },
    jakarta: { fajr: '4:45 AM', dhuhr: '11:58 AM', asr: '3:18 PM', maghrib: '5:56 PM', isha: '7:06 PM', next: 'Asr in 30m', nextTime: 'Adhan at 3:18 PM • Window ends 5:56 PM' },
    karachi: { fajr: '4:48 AM', dhuhr: '12:35 PM', asr: '4:02 PM', maghrib: '7:05 PM', isha: '8:25 PM', next: 'Asr in 55m', nextTime: 'Adhan at 4:02 PM • Window ends 7:05 PM' }
  };

  const cityPresetSelect = document.getElementById('cityPresetSelect');
  const cardFajr = document.getElementById('cardFajr');
  const cardDhuhr = document.getElementById('cardDhuhr');
  const cardAsr = document.getElementById('cardAsr');
  const cardMaghrib = document.getElementById('cardMaghrib');
  const cardIsha = document.getElementById('cardIsha');
  const heroNextPrayer = document.getElementById('heroNextPrayer');
  const heroPrayerTime = document.getElementById('heroPrayerTime');

  if (cityPresetSelect) {
    cityPresetSelect.addEventListener('change', (e) => {
      const city = cityScheduleData[e.target.value] || cityScheduleData.cairo;
      if (cardFajr) cardFajr.textContent = city.fajr;
      if (cardDhuhr) cardDhuhr.textContent = city.dhuhr;
      if (cardAsr) cardAsr.textContent = city.asr;
      if (cardMaghrib) cardMaghrib.textContent = city.maghrib;
      if (cardIsha) cardIsha.textContent = city.isha;
      if (heroNextPrayer) heroNextPrayer.textContent = city.next;
      if (heroPrayerTime) heroPrayerTime.textContent = city.nextTime;
    });
  }

  // ------------------------------------------------------------------------
  // 6. Interactive 11-Theme Matrix Previewer
  // ------------------------------------------------------------------------
  const themeDatabase = {
    midnight: { name: 'Midnight', type: 'Dark', primary: '#38BDF8', bg: '#0B1020', card: '#111827', text: '#F8FAFC', desc: 'Deep navy obsidian with soothing blue accents' },
    oled: { name: 'OLED Minimal', type: 'Dark', primary: '#FFFFFF', bg: '#000000', card: '#0A0A0A', text: '#FFFFFF', desc: 'True black battery saver with razor contrast lines' },
    crimson: { name: 'Crimson', type: 'Dark', primary: '#FF2E51', bg: '#0D0B0E', card: '#171219', text: '#FFF1F2', desc: 'Deep ruby obsidian with vibrant gaming crimson passion' },
    forest: { name: 'Forest', type: 'Dark', primary: '#10B981', bg: '#08140E', card: '#0F2117', text: '#ECFDF5', desc: 'Deep moss spruce with luminous emerald accents' },
    ember: { name: 'Ember', type: 'Dark', primary: '#F59E0B', bg: '#14100E', card: '#1E1815', text: '#FFFBEB', desc: 'Dark roasted charcoal with solar amber & gold glow' },
    dawn: { name: 'Dawn', type: 'Light', primary: '#F97316', bg: '#FDF6F0', card: '#FFFFFF', text: '#2A1B18', desc: 'Warm morning cream with sunrise coral and rose glow' },
    arctic: { name: 'Arctic', type: 'Light', primary: '#2563EB', bg: '#F4F8FC', card: '#FFFFFF', text: '#0F172A', desc: 'Crisp glacial white with focused royal blue accents' },
    sand: { name: 'Sand', type: 'Light', primary: '#B45309', bg: '#F7F1E5', card: '#FFFDF8', text: '#292318', desc: 'Warm dune ivory with refined desert gold' },
    sky: { name: 'Sky', type: 'Light', primary: '#0284C7', bg: '#EBF3FA', card: '#FFFFFF', text: '#0F172A', desc: 'Bright daylight sky with vibrant cyan & deep navy' },
    lavender: { name: 'Lavender', type: 'Light', primary: '#7C3AED', bg: '#F5F3FF', card: '#FFFFFF', text: '#1E1B4B', desc: 'Soft lavender mist with elegant deep purple accents' },
    tactical: { name: 'Tactical', type: 'Utility', primary: '#84CC16', bg: '#121517', card: '#1A1E22', text: '#F4F7F5', desc: 'Matte slate charcoal with high-vis hazard lime accents' }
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
        if (themeTitleText) {
          themeTitleText.textContent = `${t.name} (${t.type})`;
          themeTitleText.style.color = t.text;
        }
        if (themeDescText) {
          themeDescText.textContent = t.desc;
        }
        if (themeAccentBadge) {
          themeAccentBadge.style.background = t.primary;
          themeAccentBadge.style.color = t.type === 'Light' ? '#FFF' : '#000';
          themeAccentBadge.textContent = t.name;
        }
      }
    });
  });

  // ------------------------------------------------------------------------
  // 7. Interactive 10-Language i18n Showcase
  // ------------------------------------------------------------------------
  const langTranslations = {
    ar: { name: 'العربية', dir: 'rtl', tag: 'صاحب الصلاة والألعاب', status: 'آمن للعب - يمكنك بدء الجولة', pray: 'العصر خلال 45 دقيقة', sub: 'صلاتك أولاً، ثم العب براحة بال' },
    en: { name: 'English', dir: 'ltr', tag: 'Gaming Salah Companion', status: 'SAFE TO PLAY - Queue with peace of mind', pray: 'Asr in 45 minutes', sub: 'Salah first. Gaming second. Stay on time.' },
    de: { name: 'Deutsch', dir: 'ltr', tag: 'Gaming Gebetsbegleiter', status: 'SICHER ZU SPIELEN - Ausreichend Zeit', pray: 'Asr in 45 Minuten', sub: 'Gebet zuerst, Gaming danach. Beruhigt spielen.' },
    es: { name: 'Español', dir: 'ltr', tag: 'Compañero de Salah para Gamers', status: 'SEGURO PARA JUGAR - Tiempo suficiente', pray: 'Asr en 45 minutos', sub: 'Primero la oración, luego juega tranquilo.' },
    fr: { name: 'Français', dir: 'ltr', tag: 'Compagnon de Prière pour Gamers', status: 'PRÊT À JOUER - Temps suffisant pour une partie', pray: 'Asr dans 45 minutes', sub: 'La prière d\'abord, le jeu ensuite.' },
    id: { name: 'Bahasa Indonesia', dir: 'ltr', tag: 'Pendamping Shalat Gamers', status: 'AMAN UNTUK MAIN - Waktu cukup', pray: 'Ashar dalam 45 menit', sub: 'Shalat nomor satu. Main game tenang.' },
    ms: { name: 'Bahasa Melayu', dir: 'ltr', tag: 'Teman Solat Para Pemain Game', status: 'SELAMAT UNTUK MAIN - Ada masa cukup', pray: 'Asar dalam 45 minit', sub: 'Solat dulu, game kemudian.' },
    ru: { name: 'Русский', dir: 'ltr', tag: 'Игровой Намаз Компаньон', status: 'БЕЗОПАСНО ДЛЯ ИГРЫ - Времени достаточно', pray: 'Аср через 45 минут', sub: 'Сначала намаз, потом игра.' },
    tr: { name: 'Türkçe', dir: 'ltr', tag: 'Oyuncu Namaz Arkadaşı', status: 'OYNAYABİLİRSİNİZ - Vakit yeterli', pray: 'İkindi 45 dakika sonra', sub: 'Önce namaz, sonra oyun. Huzurla oyna.' },
    ur: { name: 'اردو', dir: 'rtl', tag: 'نماز اور گیمنگ کا ساتھی', status: 'کھیلنا محفوظ ہے - وقت کافی ہے', pray: 'عصر 45 منٹ میں', sub: 'پہلے نماز، پھر گیمنگ۔ اطمینان سے کھیلیں۔' }
  };

  const langPills = document.querySelectorAll('.lang-pill');
  const langPreviewBox = document.getElementById('langPreviewBox');
  const langTag = document.getElementById('langTag');
  const langStatus = document.getElementById('langStatus');
  const langPray = document.getElementById('langPray');
  const langSub = document.getElementById('langSub');

  langPills.forEach(pill => {
    pill.addEventListener('click', () => {
      langPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const code = pill.dataset.lang;
      const item = langTranslations[code];
      if (item && langPreviewBox) {
        langPreviewBox.dir = item.dir;
        if (langTag) langTag.textContent = item.tag;
        if (langStatus) langStatus.textContent = item.status;
        if (langPray) langPray.textContent = item.pray;
        if (langSub) langSub.textContent = item.sub;
      }
    });
  });

  // ------------------------------------------------------------------------
  // 8. Interactive Session Timeline Simulator
  // ------------------------------------------------------------------------
  const sessionHoursInput = document.getElementById('sessionHoursInput');
  const sessionHoursVal = document.getElementById('sessionHoursVal');
  const timelineFlow = document.getElementById('timelineFlow');

  function renderSessionTimeline() {
    if (!sessionHoursInput || !timelineFlow) return;
    const hours = parseFloat(sessionHoursInput.value);
    if (sessionHoursVal) sessionHoursVal.textContent = `${hours} Hours`;

    const now = new Date();
    const end = new Date(now.getTime() + hours * 60 * 60 * 1000);

    const formatTime = (d) => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let html = `
      <div class="flow-step">
        <span class="flow-time">${formatTime(now)}</span>
        <span class="flow-desc"><i class="fa-solid fa-gamepad text-emerald"></i> Gaming Session Starts (Safe to queue)</span>
      </div>
    `;

    // Add simulated prayer break in middle if session > 1.5h
    if (hours >= 1.5) {
      const prayerTime = new Date(now.getTime() + (hours * 0.45) * 60 * 60 * 1000);
      const resumeTime = new Date(prayerTime.getTime() + 15 * 60 * 1000);

      html += `
        <div class="flow-step prayer">
          <span class="flow-time text-amber font-bold">${formatTime(prayerTime)}</span>
          <span class="flow-desc text-amber"><i class="fa-solid fa-mosque text-amber"></i> Asr Prayer Break (Wudu & Salah - 15m)</span>
        </div>
        <div class="flow-step">
          <span class="flow-time">${formatTime(resumeTime)}</span>
          <span class="flow-desc"><i class="fa-solid fa-play text-cyan"></i> Resume Gaming Window (Ranked matches unlocked)</span>
        </div>
      `;
    }

    if (hours >= 4.0) {
      const maghribTime = new Date(now.getTime() + (hours * 0.8) * 60 * 60 * 1000);
      const resumeMaghrib = new Date(maghribTime.getTime() + 15 * 60 * 1000);
      html += `
        <div class="flow-step prayer">
          <span class="flow-time text-amber font-bold">${formatTime(maghribTime)}</span>
          <span class="flow-desc text-amber"><i class="fa-solid fa-mosque text-amber"></i> Maghrib Prayer Break (15m)</span>
        </div>
        <div class="flow-step">
          <span class="flow-time">${formatTime(resumeMaghrib)}</span>
          <span class="flow-desc"><i class="fa-solid fa-gamepad text-emerald"></i> Resume Gaming Session</span>
        </div>
      `;
    }

    html += `
      <div class="flow-step" style="border-left-color: var(--cyan-400);">
        <span class="flow-time text-cyan font-bold">${formatTime(end)}</span>
        <span class="flow-desc text-cyan"><i class="fa-solid fa-flag-checkered text-cyan"></i> Session Concludes (Total: ${hours}h with all prayers on time)</span>
      </div>
    `;

    timelineFlow.innerHTML = html;
  }

  if (sessionHoursInput) {
    sessionHoursInput.addEventListener('input', renderSessionTimeline);
    renderSessionTimeline();
  }

  // ------------------------------------------------------------------------
  // 9. OS Auto-Detection for Downloads
  // ------------------------------------------------------------------------
  const heroPrimaryDownload = document.getElementById('heroPrimaryDownload');
  const navDownloadBtn = document.getElementById('navDownloadBtn');
  const userAgent = navigator.userAgent || navigator.platform || '';

  if (/android/i.test(userAgent)) {
    if (heroPrimaryDownload) {
      heroPrimaryDownload.href = 'downloads/PrayThenPlay-v2.0.0.apk';
      heroPrimaryDownload.innerHTML = `
        <i class="fa-brands fa-android"></i>
        <div class="btn-text-group">
          <span class="btn-sub">Android Detected</span>
          <span class="btn-main">Download APK (66.2 MB)</span>
        </div>
      `;
    }
    if (navDownloadBtn) {
      navDownloadBtn.innerHTML = `<i class="fa-brands fa-android"></i> Get APK`;
      navDownloadBtn.href = 'downloads/PrayThenPlay-v2.0.0.apk';
    }
  }

  // ------------------------------------------------------------------------
  // 10. Smart Web App Link Resolution
  // ------------------------------------------------------------------------
  const webAppLaunchBtns = document.querySelectorAll('.web-app-launch-btn');
  const isLocalDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  const isFileProtocol = window.location.protocol === 'file:';

  webAppLaunchBtns.forEach(btn => {
    if (isFileProtocol) {
      btn.href = 'http://localhost:8086';
      btn.target = '_blank';
    } else if (isLocalDev && window.location.port !== '8086') {
      btn.href = 'http://localhost:8086';
      btn.target = '_blank';
    } else {
      const basePath = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '');
      btn.href = basePath + '/app/';
      btn.target = '_self';
    }
  });
});
