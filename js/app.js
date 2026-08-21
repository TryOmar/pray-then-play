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
    if (calcMatchDuration) calcMatchDuration.textContent = `${matchMin} min`;
    if (calcBufferDisplay) calcBufferDisplay.textContent = `${buffer} min`;
    if (calcRequiredTotal) calcRequiredTotal.textContent = `${totalRequired} min`;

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
        calcStatusTitle.textContent = 'HIGH RISK';
        calcVerdictHeadline.textContent = `Risky — Overtime may cut into prayer`;
        calcVerdictDesc.textContent = `Match (${matchMin}m) fits, but leaves only ${timeRemaining - matchMin}m safety buffer. An overtime round will risk missing on-time Salah.`;
      } else {
        calcStatusBadge.classList.add('status-danger');
        calcStatusIcon.classList.add('fa-circle-xmark');
        calcStatusTitle.textContent = 'DO NOT QUEUE';
        calcVerdictHeadline.textContent = `Do not queue — Match exceeds remaining window`;
        calcVerdictDesc.textContent = `Next prayer is in ${timeRemaining}m, but ${game.name} needs ${matchMin}m. Pray first, then queue with zero guilt!`;
      }
    }

    if (barMatch && barBuffer && barSpare) {
      const matchPct = Math.min(100, Math.round((matchMin / timeRemaining) * 100));
      const bufferPct = Math.min(100 - matchPct, Math.round((buffer / timeRemaining) * 100));
      const sparePct = Math.max(0, 100 - matchPct - bufferPct);

      barMatch.style.width = `${matchPct}%`;
      barMatch.textContent = `Match (${matchMin} min)`;
      barBuffer.style.width = `${bufferPct}%`;
      barBuffer.textContent = `Buffer (${buffer} min)`;
      barSpare.style.width = `${sparePct}%`;
      barSpare.textContent = sparePct > 8 ? `Spare (${Math.max(0, spareTime)} min)` : '';
    }
  }

  // Time Remaining Quick Presets
  const timePresetBtns = document.querySelectorAll('.time-preset-btn');
  timePresetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      timePresetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const min = parseInt(btn.dataset.min, 10);
      if (timeRemainingInput) {
        timeRemainingInput.value = min;
        calculateRisk();
      }
    });
  });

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

  if (timeRemainingInput) {
    timeRemainingInput.addEventListener('input', () => {
      // Unset active preset button if slider dragged manually
      const currentVal = parseInt(timeRemainingInput.value, 10);
      timePresetBtns.forEach(b => {
        b.classList.toggle('active', parseInt(b.dataset.min, 10) === currentVal);
      });
      calculateRisk();
    });
  }

  if (bufferInput) {
    bufferInput.addEventListener('input', () => {
      const currentBuf = parseInt(bufferInput.value, 10);
      bufferPills.forEach(p => {
        p.classList.toggle('active', parseInt(p.dataset.val, 10) === currentBuf);
      });
      calculateRisk();
    });
  }

  // Initial Calculation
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
          themeAccentBadge.style.color = t.type === 'Light' ? '#000' : '#000';
          themeAccentBadge.textContent = t.name;
        }
      }
    });
  });

  // ------------------------------------------------------------------------
  // 7. Interactive 10-Language i18n Showcase with SVG Flags
  // ------------------------------------------------------------------------
  const langTranslations = {
    ar: { name: 'العربية', code: 'AR • RTL Active', dir: 'rtl', tag: 'صاحب الصلاة والألعاب', status: 'آمن للعب - يمكنك بدء الجولة', pray: 'العصر خلال 45 دقيقة • إقامة الصلاة في المسجد', sub: '« صلاتك أولاً، ثم العب براحة بال »' },
    ur: { name: 'اردو', code: 'UR • RTL Active', dir: 'rtl', tag: 'نماز اور گیمنگ کا ساتھی', status: 'کھیلنا محفوظ ہے - وقت کافی ہے', pray: 'عصر 45 منٹ میں • باجماعت نماز کی تیاری', sub: '« پہلے نماز، پھر گیمنگ۔ اطمینان سے کھیلیں۔ »' },
    tr: { name: 'Türkçe', code: 'TR • LTR Active', dir: 'ltr', tag: 'Oyuncu Namaz Arkadaşı', status: 'OYNAYABİLİRSİNİZ - Vakit yeterli', pray: 'İkindi 45 dakika sonra • Cemaatle namaz vakti', sub: '« Önce namaz, sonra oyun. Huzurla oyna. »' },
    en: { name: 'English', code: 'EN • Global LTR', dir: 'ltr', tag: 'Gaming Salah Companion', status: 'SAFE TO PLAY - Queue with peace of mind', pray: 'Asr in 45 minutes • Congregation prayer at mosque', sub: '« Salah first. Gaming second. Stay on time. »' },
    fr: { name: 'Français', code: 'FR • LTR Active', dir: 'ltr', tag: 'Compagnon de Prière pour Gamers', status: 'PRÊT À JOUER - Temps suffisant pour une partie', pray: 'Asr dans 45 minutes • Prière en congrégation', sub: '« La prière d\'abord, le jeu ensuite. »' },
    de: { name: 'Deutsch', code: 'DE • LTR Active', dir: 'ltr', tag: 'Gaming Gebetsbegleiter', status: 'SICHER ZU SPIELEN - Ausreichend Zeit', pray: 'Asr in 45 Minuten • Gemeinschaftsgebet', sub: '« Gebet zuerst, Gaming danach. Beruhigt spielen. »' },
    es: { name: 'Español', code: 'ES • LTR Active', dir: 'ltr', tag: 'Compañero de Salah para Gamers', status: 'SEGURO PARA JUGAR - Tiempo suficiente', pray: 'Asr en 45 minutos • Oración en congregación', sub: '« Primero la oración, luego juega tranquilo. »' },
    id: { name: 'Bahasa Indonesia', code: 'ID • LTR Active', dir: 'ltr', tag: 'Pendamping Shalat Gamers', status: 'AMAN UNTUK MAIN - Waktu cukup', pray: 'Ashar dalam 45 menit • Shalat berjamaah di masjid', sub: '« Shalat nomor satu. Main game tenang. »' },
    ms: { name: 'Bahasa Melayu', code: 'MY • LTR Active', dir: 'ltr', tag: 'Teman Solat Para Pemain Game', status: 'SELAMAT UNTUK MAIN - Ada masa cukup', pray: 'Asar dalam 45 minit • Solat jemaah di masjid', sub: '« Solat dulu, game kemudian. »' },
    ru: { name: 'Русский', code: 'RU • LTR Active', dir: 'ltr', tag: 'Игровой Намаз Компаньон', status: 'БЕЗОПАСНО ДЛЯ ИГРЫ - Времени достаточно', pray: 'Аср через 45 минут • Коллективная молитва', sub: '« Сначала намаз, потом игра. Играй со спокойной душой. »' }
  };

  const langButtons = document.querySelectorAll('.lang-card-btn');
  const langPreviewBox = document.getElementById('langPreviewBox');
  const langTag = document.getElementById('langTag');
  const langStatus = document.getElementById('langStatus');
  const langPray = document.getElementById('langPray');
  const langSub = document.getElementById('langSub');
  const langCodeDisplay = document.getElementById('langCodeDisplay');

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      langButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const code = btn.dataset.lang;
      const item = langTranslations[code];
      if (item && langPreviewBox) {
        langPreviewBox.style.opacity = '0.5';
        langPreviewBox.style.transform = 'translateY(4px)';

        setTimeout(() => {
          langPreviewBox.dir = item.dir;
          if (langTag) langTag.innerHTML = `<i class="fa-solid fa-language"></i> <span>${item.tag}</span>`;
          if (langStatus) langStatus.innerHTML = `<i class="fa-solid fa-circle-check text-emerald"></i> <span class="lang-status-text">${item.status}</span>`;
          if (langPray) langPray.innerHTML = `<i class="fa-solid fa-clock text-amber"></i> <span>${item.pray}</span>`;
          if (langSub) langSub.textContent = item.sub;
          if (langCodeDisplay) langCodeDisplay.textContent = item.code;

          langPreviewBox.style.opacity = '1';
          langPreviewBox.style.transform = 'translateY(0)';
        }, 150);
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
        <span class="flow-desc">
          <i class="fa-solid fa-gamepad text-emerald"></i>
          <span>Gaming Session Starts (Safe to queue)</span>
        </span>
      </div>
    `;

    // Add simulated prayer break in middle if session > 1.5h
    if (hours >= 1.5) {
      const prayerTime = new Date(now.getTime() + (hours * 0.45) * 60 * 60 * 1000);
      const resumeTime = new Date(prayerTime.getTime() + 15 * 60 * 1000);

      html += `
        <div class="flow-step prayer">
          <span class="flow-time text-amber font-bold">${formatTime(prayerTime)}</span>
          <span class="flow-desc text-amber">
            <i class="fa-solid fa-mosque text-amber"></i>
            <span>Asr Prayer Break (Wudu & Salah • 15 min)</span>
          </span>
        </div>
        <div class="flow-step">
          <span class="flow-time">${formatTime(resumeTime)}</span>
          <span class="flow-desc">
            <i class="fa-solid fa-play text-cyan"></i>
            <span>Resume Gaming Window (Ranked matches unlocked)</span>
          </span>
        </div>
      `;
    }

    if (hours >= 4.0) {
      const maghribTime = new Date(now.getTime() + (hours * 0.8) * 60 * 60 * 1000);
      const resumeMaghrib = new Date(maghribTime.getTime() + 15 * 60 * 1000);
      html += `
        <div class="flow-step prayer">
          <span class="flow-time text-amber font-bold">${formatTime(maghribTime)}</span>
          <span class="flow-desc text-amber">
            <i class="fa-solid fa-mosque text-amber"></i>
            <span>Maghrib Prayer Break (Wudu & Salah • 15 min)</span>
          </span>
        </div>
        <div class="flow-step">
          <span class="flow-time">${formatTime(resumeMaghrib)}</span>
          <span class="flow-desc">
            <i class="fa-solid fa-gamepad text-emerald"></i>
            <span>Resume Gaming Session</span>
          </span>
        </div>
      `;
    }

    html += `
      <div class="flow-step" style="border-left-color: var(--cyan-400);">
        <span class="flow-time text-cyan font-bold">${formatTime(end)}</span>
        <span class="flow-desc text-cyan">
          <i class="fa-solid fa-flag-checkered text-cyan"></i>
          <span>Session Concludes (${hours} Hours planned with all prayers on time)</span>
        </span>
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
