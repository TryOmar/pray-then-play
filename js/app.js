// ==========================================================================
// PRAY THEN PLAY — CLIENT ENGINE & INTERACTIVE CONTROLS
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
  // 2. Terminal Install Command Copy to Clipboard
  // ------------------------------------------------------------------------
  const btnCopyCmd = document.getElementById('btnCopyCmd');
  const copyIcon = document.getElementById('copyIcon');
  const terminalCmdText = document.getElementById('terminalCmdText');

  if (btnCopyCmd && terminalCmdText) {
    btnCopyCmd.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(terminalCmdText.textContent.trim());
        if (copyIcon) copyIcon.className = 'fa-solid fa-check text-emerald';
        setTimeout(() => {
          if (copyIcon) copyIcon.className = 'fa-regular fa-copy';
        }, 2000);
      } catch (err) {
        console.log('Clipboard access fallback', err);
      }
    });
  }

  // ------------------------------------------------------------------------
  // 3. Mobile Navigation Drawer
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
  // 4. Interactive Queue Risk Calculator
  // ------------------------------------------------------------------------
  let selectedGameDuration = 35;
  let selectedGameName = 'Valorant';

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

  function calculateRisk() {
    if (!timeRemainingInput || !bufferInput) return;

    const timeRemaining = parseInt(timeRemainingInput.value, 10);
    const buffer = parseInt(bufferInput.value, 10);
    const matchMin = selectedGameDuration;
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
        calcVerdictHeadline.textContent = 'Safe for 1 match';
        calcVerdictDesc.textContent = `You'll finish ~${spareTime} minutes before the Adhan call. Safe to start another ${selectedGameName} queue.`;
      } else if (timeRemaining >= matchMin) {
        calcStatusBadge.classList.add('status-caution');
        calcStatusIcon.classList.add('fa-triangle-exclamation');
        calcStatusTitle.textContent = 'CAUTION (BUFFER RISK)';
        calcVerdictHeadline.textContent = 'Close to prayer window';
        calcVerdictDesc.textContent = `You will finish inside your ${buffer}m buffer. If the match goes to overtime, you may delay Salah.`;
      } else {
        calcStatusBadge.classList.add('status-danger');
        calcStatusIcon.classList.add('fa-circle-xmark');
        calcStatusTitle.textContent = 'TOO CLOSE TO PRAY';
        calcVerdictHeadline.textContent = 'Do not queue';
        calcVerdictDesc.textContent = `A ${matchMin}m match will overlap into prayer by ${Math.abs(timeRemaining - matchMin)} minutes. Perform Wudu and pray first!`;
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
      selectedGameDuration = parseInt(btn.dataset.min, 10);
      selectedGameName = btn.dataset.name;
      calculateRisk();
    });
  });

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
  calculateRisk();

  // ------------------------------------------------------------------------
  // 5. 24-Hour City Preset Switcher for Bento Schedule
  // ------------------------------------------------------------------------
  const cityScheduleData = {
    cairo: { fajr: '4:42 AM', dhuhr: '12:59 PM', asr: '4:36 PM', maghrib: '7:28 PM', isha: '8:48 PM', next: 'Asr in 52m', nextTime: 'Adhan at 4:36 PM • Window ends 7:28 PM' },
    london: { fajr: '4:08 AM', dhuhr: '1:06 PM', asr: '5:02 PM', maghrib: '8:15 PM', isha: '9:40 PM', next: 'Asr in 1h 18m', nextTime: 'Adhan at 5:02 PM • Window ends 8:15 PM' },
    riyadh: { fajr: '4:15 AM', dhuhr: '12:05 PM', asr: '3:32 PM', maghrib: '6:27 PM', isha: '7:57 PM', next: 'Asr in 45m', nextTime: 'Adhan at 3:32 PM • Window ends 6:27 PM' },
    istanbul: { fajr: '4:38 AM', dhuhr: '1:12 PM', asr: '4:58 PM', maghrib: '8:02 PM', isha: '9:32 PM', next: 'Asr in 1h 05m', nextTime: 'Adhan at 4:58 PM • Window ends 8:02 PM' },
    newyork: { fajr: '5:02 AM', dhuhr: '1:04 PM', asr: '4:52 PM', maghrib: '7:52 PM', isha: '9:12 PM', next: 'Asr in 1h 22m', nextTime: 'Adhan at 4:52 PM • Window ends 7:52 PM' },
    jakarta: { fajr: '4:45 AM', dhuhr: '11:58 AM', asr: '3:18 PM', maghrib: '5:56 PM', isha: '7:06 PM', next: 'Asr in 30m', nextTime: 'Adhan at 3:18 PM • Window ends 5:56 PM' }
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
  // 6. OS Auto-Detection for Downloads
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
});
