import os
import subprocess
import tempfile
import time

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
OUTPUT_DIR = os.path.join(SCRIPT_DIR, "logos", "branding", "store")
SCREENSHOTS_DIR = os.path.join(OUTPUT_DIR, "screenshots")
MOCKUPS_DIR = os.path.join(SCRIPT_DIR, "mockups")
os.makedirs(SCREENSHOTS_DIR, exist_ok=True)
os.makedirs(MOCKUPS_DIR, exist_ok=True)

CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
if not os.path.exists(CHROME_PATH):
    CHROME_PATH = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"

COMMON_CSS = """
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700;800&family=Cairo:wght@600;700;800;900&display=swap');
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --bg-dark: #070B14;
  --panel-bg: rgba(15, 23, 42, 0.88);
  --panel-border: rgba(255, 255, 255, 0.1);
  --emerald: #10B981;
  --emerald-glow: rgba(16, 185, 129, 0.4);
  --cyan: #06B6D4;
  --cyan-glow: rgba(6, 182, 212, 0.4);
  --amber: #F59E0B;
  --purple: #A855F7;
  --rose: #F43F5E;
  --text-main: #F8FAFC;
  --text-muted: #94A3B8;
  --font-main: 'Outfit', -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

body {
  font-family: var(--font-main);
  background: var(--bg-dark);
  color: var(--text-main);
  overflow: hidden;
  -webkit-font-smoothing: antialiased;
}

.ambient-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(140px);
  pointer-events: none;
  z-index: 0;
}

.glow-1 {
  width: 650px;
  height: 650px;
  background: radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, transparent 70%);
}

.glow-2 {
  width: 650px;
  height: 650px;
  background: radial-gradient(circle, rgba(6, 182, 212, 0.25) 0%, transparent 70%);
}

.glow-3 {
  width: 550px;
  height: 550px;
  background: radial-gradient(circle, rgba(168, 85, 247, 0.22) 0%, transparent 70%);
}

/* Phone Mockup Frame */
.phone-mockup {
  position: relative;
  width: 740px;
  height: 1480px;
  background: #0B1120;
  border-radius: 64px;
  border: 14px solid #1E293B;
  box-shadow: 0 35px 90px -10px rgba(0, 0, 0, 0.9), 0 0 55px rgba(16, 185, 129, 0.18), inset 0 0 0 2px rgba(255, 255, 255, 0.12);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.phone-screen {
  flex: 1;
  padding: 24px 28px 20px 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  position: relative;
  background: #070B14;
}

.phone-notch {
  width: 160px;
  height: 30px;
  background: #000;
  border-radius: 0 0 18px 18px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.notch-camera {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #111;
  border: 1.5px solid #222;
}

.notch-sensor {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #091a28;
}

.phone-statusbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 15px;
  font-weight: 700;
  color: #E2E8F0;
  padding: 4px 18px 8px 18px;
}

.sb-icons {
  display: flex;
  gap: 10px;
  align-items: center;
}

/* Universal Bottom Nav Bar */
.bottom-nav {
  height: 74px;
  background: rgba(15, 23, 42, 0.95);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 0 10px;
  border-radius: 20px 20px 0 0;
  margin-top: 8px;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: #64748B;
  font-size: 12px;
  font-weight: 700;
}

.nav-item.active {
  color: #10B981;
}

.nav-item i {
  font-size: 20px;
}
"""

def render_html_to_png(html_content, output_path, width, height):
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8") as f:
        f.write(html_content)
        temp_html = f.name

    try:
        cmd = [
            CHROME_PATH,
            "--headless=new",
            f"--screenshot={output_path}",
            f"--window-size={width},{height}",
            "--hide-scrollbars",
            "--force-device-scale-factor=1",
            "--virtual-time-budget=3000",
            "--allow-file-access-from-files",
            "--disable-gpu",
            f"file:///{temp_html.replace(os.sep, '/')}"
        ]
        res = subprocess.run(cmd, capture_output=True, text=True)
        if os.path.exists(output_path):
            print(f"  [SUCCESS] Rendered: {os.path.basename(output_path)} ({width}x{height})")
            return True
        else:
            print(f"  [ERROR] Failed to render {output_path}: {res.stderr}")
            return False
    finally:
        if os.path.exists(temp_html):
            os.remove(temp_html)

# =========================================================================
# 1. GOOGLE PLAY FEATURE GRAPHIC (1024 x 500)
# =========================================================================
def generate_feature_graphic():
    print("Generating Play Store Feature Graphic (1024x500)...")
    html = f"""<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
{COMMON_CSS}
body {{
  width: 1024px;
  height: 500px;
  background: radial-gradient(circle at 80% 30%, #0F2A28 0%, #070B14 65%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 50px 0 60px;
  position: relative;
}}

.ambient-hero-1 {{
  top: -100px;
  right: -50px;
  width: 550px;
  height: 550px;
}}

.ambient-hero-2 {{
  bottom: -150px;
  left: 20%;
  width: 450px;
  height: 450px;
}}

.left-brand-col {{
  max-width: 520px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  z-index: 2;
}}

.hero-pill-badge {{
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.35);
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  color: #10B981;
  width: fit-content;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}}

.brand-title-wrap {{
  display: flex;
  align-items: center;
  gap: 14px;
}}

.brand-icon-img {{
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: linear-gradient(135deg, #10B981, #06B6D4);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 20px rgba(16, 185, 129, 0.5);
}}

.brand-main-title {{
  font-size: 42px;
  font-weight: 900;
  letter-spacing: -0.02em;
  line-height: 1;
}}

.brand-main-title span.green {{
  background: linear-gradient(135deg, #10B981, #06B6D4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}}

.hero-tagline {{
  font-size: 20px;
  font-weight: 600;
  color: #E2E8F0;
  line-height: 1.35;
}}

.hero-features-row {{
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 6px;
}}

.feat-chip {{
  display: flex;
  align-items: center;
  gap: 7px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  color: #CBD5E1;
}}

.feat-chip i {{
  color: var(--emerald);
}}

.right-showcase-col {{
  position: relative;
  z-index: 2;
  transform: rotate(-4deg) translateY(6px) scale(0.92);
  transform-origin: center right;
}}

.mock-hud-card {{
  width: 410px;
  padding: 24px;
  background: rgba(15, 23, 42, 0.92);
  border: 1.5px solid rgba(16, 185, 129, 0.35);
  border-radius: 24px;
  box-shadow: 0 25px 60px -10px rgba(0, 0, 0, 0.8), 0 0 35px rgba(16, 185, 129, 0.25);
  display: flex;
  flex-direction: column;
  gap: 16px;
}}

.mhc-top {{
  display: flex;
  justify-content: space-between;
  align-items: center;
}}

.mhc-badge {{
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 800;
  background: rgba(16, 185, 129, 0.2);
  color: #10B981;
  border: 1px solid #10B981;
  box-shadow: 0 0 15px rgba(16, 185, 129, 0.4);
}}

.mhc-clock {{
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 700;
  color: #94A3B8;
}}

.mhc-prayer-title {{
  font-size: 26px;
  font-weight: 800;
  color: #FFF;
}}

.mhc-prayer-sub {{
  font-size: 13px;
  color: #94A3B8;
  margin-top: 3px;
}}

.mhc-track {{
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 999px;
  position: relative;
  overflow: hidden;
}}

.mhc-fill {{
  height: 100%;
  width: 68%;
  background: linear-gradient(90deg, #10B981, #06B6D4);
  box-shadow: 0 0 10px #10B981;
}}

.mhc-game-row {{
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.04);
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}}

.mhc-game-info {{
  display: flex;
  align-items: center;
  gap: 10px;
}}

.mhc-game-icon {{
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: #1E293B;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #F43F5E;
  font-size: 18px;
}}

.mhc-game-name {{
  font-size: 14px;
  font-weight: 700;
}}

.mhc-game-dur {{
  font-size: 11px;
  color: #94A3B8;
}}

.mhc-verdict {{
  font-size: 13px;
  font-weight: 800;
  color: #10B981;
  display: flex;
  align-items: center;
  gap: 5px;
}}
</style>
</head>
<body>
<div class="ambient-glow glow-1 ambient-hero-1"></div>
<div class="ambient-glow glow-2 ambient-hero-2"></div>

<div class="left-brand-col">
  <div class="hero-pill-badge">
    <i class="fa-solid fa-gamepad"></i> Gaming Salah Companion
  </div>
  
  <div class="brand-title-wrap">
    <div class="brand-icon-img">
      <i class="fa-solid fa-mosque" style="font-size: 28px; color: #070B14;"></i>
    </div>
    <h1 class="brand-main-title">Pray <span class="green">Then Play</span></h1>
  </div>

  <p class="hero-tagline">
    Salah first. Gaming second.<br>
    Never miss a prayer for a ranked match again.
  </p>

  <div class="hero-features-row">
    <div class="feat-chip"><i class="fa-solid fa-bolt"></i> Smart Queue Check</div>
    <div class="feat-chip"><i class="fa-solid fa-timeline"></i> 24H Timeline Bar</div>
    <div class="feat-chip"><i class="fa-solid fa-shield-halved"></i> 100% Offline & Private</div>
    <div class="feat-chip"><i class="fa-solid fa-fire"></i> 5-Prayer Heatmap</div>
    <div class="feat-chip"><i class="fa-solid fa-microchip"></i> 0.0% CPU Lag</div>
  </div>
</div>

<div class="right-showcase-col">
  <div class="mock-hud-card">
    <div class="mhc-top">
      <div class="mhc-badge">
        <i class="fa-solid fa-circle-check"></i> SAFE TO PLAY
      </div>
      <div class="mhc-clock"><i class="fa-regular fa-clock"></i> 06:45 PM</div>
    </div>

    <div>
      <div class="mhc-prayer-title">Asr in 48m</div>
      <div class="mhc-prayer-sub">Adhan at 04:36 PM • Window ends 07:28 PM</div>
    </div>

    <div>
      <div style="display: flex; justify-content: space-between; font-size: 11px; font-weight: 700; color: #94A3B8; margin-bottom: 6px;">
        <span>TIME TO ADHAN</span>
        <span style="color: #10B981;">68% SAFE</span>
      </div>
      <div class="mhc-track">
        <div class="mhc-fill"></div>
      </div>
    </div>

    <div class="mhc-game-row">
      <div class="mhc-game-info">
        <div class="mhc-game-icon"><i class="fa-solid fa-crosshairs"></i></div>
        <div>
          <div class="mhc-game-name">Valorant (Competitive)</div>
          <div class="mhc-game-dur">40m avg + 10m Wudu buffer</div>
        </div>
      </div>
      <div class="mhc-verdict">
        <i class="fa-solid fa-play"></i> Good for 1 match
      </div>
    </div>
  </div>
</div>
</body>
</html>
"""
    output_file = os.path.join(OUTPUT_DIR, "feature_graphic_1024x500.png")
    render_html_to_png(html, output_file, 1024, 500)


# =========================================================================
# 2. SCREENSHOT 1: HERO DASHBOARD / LIVE SALAH HUD (1080 x 1920)
# =========================================================================
def generate_screenshot_1():
    print("Generating Screenshot 1: Live Salah Dashboard HUD...")
    html = f"""<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
{COMMON_CSS}
body {{
  width: 1080px;
  height: 1920px;
  background: radial-gradient(circle at 50% 10%, #0B2922 0%, #070B14 55%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 70px 40px 0 40px;
  position: relative;
}}

.header-meta {{
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-bottom: 35px;
  z-index: 2;
}}

.header-tag {{
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(16, 185, 129, 0.15);
  border: 1.5px solid rgba(16, 185, 129, 0.4);
  padding: 8px 24px;
  border-radius: 999px;
  font-size: 19px;
  font-weight: 800;
  color: #10B981;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}}

.header-title {{
  font-size: 58px;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.02em;
}}

.header-title span.grad {{
  background: linear-gradient(135deg, #10B981, #06B6D4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}}

.header-sub {{
  font-size: 24px;
  font-weight: 500;
  color: #94A3B8;
  max-width: 860px;
}}

.phone-container {{
  position: relative;
  z-index: 2;
}}

.app-header-row {{
  display: flex;
  justify-content: space-between;
  align-items: center;
}}

.app-brand {{
  display: flex;
  align-items: center;
  gap: 12px;
}}

.app-brand-logo {{
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: linear-gradient(135deg, #10B981, #06B6D4);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #070B14;
  font-size: 20px;
}}

.app-brand-text {{
  font-size: 21px;
  font-weight: 800;
}}

.app-brand-text span {{
  color: #10B981;
}}

.app-loc-badge {{
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 8px 14px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  color: #CBD5E1;
}}

.screen-hud-card {{
  background: rgba(15, 23, 42, 0.9);
  border: 1.5px solid rgba(16, 185, 129, 0.35);
  border-radius: 24px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 25px rgba(16, 185, 129, 0.15);
}}

.hud-pill-row {{
  display: flex;
  justify-content: space-between;
  align-items: center;
}}

.hud-status-safe {{
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(16, 185, 129, 0.2);
  border: 1.5px solid #10B981;
  color: #10B981;
  padding: 7px 16px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 800;
  box-shadow: 0 0 15px rgba(16, 185, 129, 0.4);
}}

.hud-clock-mono {{
  font-family: var(--font-mono);
  font-size: 15px;
  font-weight: 700;
  color: #94A3B8;
}}

.hud-prayer-big {{
  font-size: 34px;
  font-weight: 900;
  color: #FFF;
  line-height: 1.1;
}}

.hud-prayer-sub {{
  font-size: 14.5px;
  color: #94A3B8;
  margin-top: 4px;
}}

.prayer-chips-grid {{
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
}}

.p-chip {{
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 14px 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-align: center;
}}

.p-chip.active {{
  background: rgba(16, 185, 129, 0.15);
  border-color: #10B981;
  box-shadow: 0 0 18px rgba(16, 185, 129, 0.25);
}}

.p-name {{
  font-size: 12px;
  font-weight: 700;
  color: #94A3B8;
  text-transform: uppercase;
}}

.p-chip.active .p-name {{
  color: #10B981;
}}

.p-time {{
  font-size: 14.5px;
  font-weight: 800;
  color: #FFF;
}}

.p-chip.active .p-time {{
  color: #10B981;
}}

.screen-match-card {{
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 18px;
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}}

.smc-left {{
  display: flex;
  align-items: center;
  gap: 14px;
}}

.smc-icon {{
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: #1E293B;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #F43F5E;
}}

.smc-title {{
  font-size: 16px;
  font-weight: 800;
}}

.smc-sub {{
  font-size: 13px;
  color: #94A3B8;
}}

.smc-btn {{
  background: #10B981;
  color: #070B14;
  font-weight: 800;
  font-size: 13px;
  padding: 10px 16px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4);
}}
</style>
</head>
<body>
<div class="ambient-glow glow-1" style="top: 0; left: 10%;"></div>
<div class="ambient-glow glow-2" style="top: 40%; right: 5%;"></div>

<div class="header-meta">
  <div class="header-tag"><i class="fa-solid fa-gamepad"></i> Gaming Salah Companion</div>
  <h1 class="header-title">Never Miss a Prayer <br><span class="grad">While Gaming</span></h1>
  <p class="header-sub">Real-time astronomical countdowns, queue safety checks & zero lag</p>
</div>

<div class="phone-container">
  <div class="phone-mockup">
    <div class="phone-notch">
      <div class="notch-camera"></div>
      <div class="notch-sensor"></div>
    </div>
    <div class="phone-statusbar">
      <span>06:45 PM</span>
      <div class="sb-icons">
        <i class="fa-solid fa-wifi"></i>
        <i class="fa-solid fa-signal"></i>
        <i class="fa-solid fa-battery-full"></i>
      </div>
    </div>

    <div class="phone-screen">
      <div class="app-header-row">
        <div class="app-brand">
          <div class="app-brand-logo"><i class="fa-solid fa-mosque"></i></div>
          <div class="app-brand-text">Pray <span>Then Play</span></div>
        </div>
        <div class="app-loc-badge">
          <i class="fa-solid fa-location-dot" style="color: #10B981;"></i> Cairo, Egypt
        </div>
      </div>

      <div class="screen-hud-card">
        <div class="hud-pill-row">
          <div class="hud-status-safe">
            <i class="fa-solid fa-circle-check"></i> SAFE TO QUEUE
          </div>
          <div class="hud-clock-mono">LIVE CLOCK: 18:45:22</div>
        </div>

        <div>
          <div class="hud-prayer-big">Dhuhr in 2h 15m</div>
          <div class="hud-prayer-sub">Adhan at 12:59 PM • Window ends 04:36 PM</div>
        </div>

        <div>
          <div style="display: flex; justify-content: space-between; font-size: 12px; font-weight: 700; color: #94A3B8; margin-bottom: 6px;">
            <span>UNINTERRUPTED GAMING WINDOW</span>
            <span style="color: #10B981;">135 MINS SAFE</span>
          </div>
          <div style="height: 10px; background: rgba(255,255,255,0.08); border-radius: 999px; overflow: hidden;">
            <div style="height: 100%; width: 75%; background: linear-gradient(90deg, #10B981, #06B6D4); box-shadow: 0 0 12px #10B981;"></div>
          </div>
        </div>
      </div>

      <div class="prayer-chips-grid">
        <div class="p-chip">
          <span class="p-name">Fajr</span>
          <span class="p-time">04:45</span>
        </div>
        <div class="p-chip active">
          <span class="p-name">Dhuhr</span>
          <span class="p-time">12:59</span>
        </div>
        <div class="p-chip">
          <span class="p-name">Asr</span>
          <span class="p-time">04:36</span>
        </div>
        <div class="p-chip">
          <span class="p-name">Maghrib</span>
          <span class="p-time">07:28</span>
        </div>
        <div class="p-chip">
          <span class="p-name">Isha</span>
          <span class="p-time">08:52</span>
        </div>
      </div>

      <div class="screen-match-card">
        <div class="smc-left">
          <div class="smc-icon"><i class="fa-solid fa-crosshairs"></i></div>
          <div>
            <div class="smc-title">Valorant (Ranked)</div>
            <div class="smc-sub">40m match + 10m Wudu buffer</div>
          </div>
        </div>
        <div class="smc-btn">
          <i class="fa-solid fa-play"></i> Safe to Play
        </div>
      </div>

      <div class="screen-match-card">
        <div class="smc-left">
          <div class="smc-icon" style="color: #F59E0B;"><i class="fa-solid fa-shield"></i></div>
          <div>
            <div class="smc-title">Counter-Strike 2</div>
            <div class="smc-sub">35m Premier + 10m buffer</div>
          </div>
        </div>
        <div class="smc-btn" style="background: #06B6D4;">
          <i class="fa-solid fa-play"></i> Safe to Play
        </div>
      </div>

      <div class="screen-match-card">
        <div class="smc-left">
          <div class="smc-icon" style="color: #A855F7;"><i class="fa-solid fa-dragon"></i></div>
          <div>
            <div class="smc-title">League of Legends</div>
            <div class="smc-sub">30m Rift + 10m buffer</div>
          </div>
        </div>
        <div class="smc-btn" style="background: #A855F7; color: #FFF;">
          <i class="fa-solid fa-play"></i> Safe to Play
        </div>
      </div>

      <!-- Bottom Nav Bar -->
      <div class="bottom-nav">
        <div class="nav-item active"><i class="fa-solid fa-house"></i> Home</div>
        <div class="nav-item"><i class="fa-solid fa-calculator"></i> Queue</div>
        <div class="nav-item"><i class="fa-solid fa-timeline"></i> Timeline</div>
        <div class="nav-item"><i class="fa-solid fa-fire"></i> Streaks</div>
        <div class="nav-item"><i class="fa-solid fa-gear"></i> Settings</div>
      </div>
    </div>
  </div>
</div>
</body>
</html>
"""
    output_file = os.path.join(SCREENSHOTS_DIR, "screenshot_1_home.png")
    render_html_to_png(html, output_file, 1080, 1920)


# =========================================================================
# 3. SCREENSHOT 2: SMART QUEUE CHECK & GAME MODES (1080 x 1920)
# =========================================================================
def generate_screenshot_2():
    print("Generating Screenshot 2: Smart Queue Safety Calculator...")
    html = f"""<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
{COMMON_CSS}
body {{
  width: 1080px;
  height: 1920px;
  background: radial-gradient(circle at 50% 10%, #14223A 0%, #070B14 55%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 70px 40px 0 40px;
  position: relative;
}}

.header-meta {{
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-bottom: 35px;
  z-index: 2;
}}

.header-tag {{
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(6, 182, 212, 0.15);
  border: 1.5px solid rgba(6, 182, 212, 0.4);
  padding: 8px 24px;
  border-radius: 999px;
  font-size: 19px;
  font-weight: 800;
  color: #06B6D4;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}}

.header-title {{
  font-size: 58px;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.02em;
}}

.header-title span.grad {{
  background: linear-gradient(135deg, #06B6D4, #10B981);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}}

.header-sub {{
  font-size: 24px;
  font-weight: 500;
  color: #94A3B8;
  max-width: 860px;
}}

.phone-container {{
  position: relative;
  z-index: 2;
}}

.game-strip {{
  display: flex;
  gap: 10px;
  overflow: hidden;
}}

.game-pill {{
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 10px 16px;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 700;
  white-space: nowrap;
}}

.game-pill.active {{
  background: rgba(16, 185, 129, 0.2);
  border-color: #10B981;
  color: #10B981;
}}

.mode-card {{
  background: rgba(15, 23, 42, 0.9);
  border-radius: 18px;
  padding: 18px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1.5px solid transparent;
}}

.mode-card.safe {{
  border-color: rgba(16, 185, 129, 0.4);
  background: rgba(16, 185, 129, 0.06);
}}

.mode-card.caution {{
  border-color: rgba(245, 158, 11, 0.4);
  background: rgba(245, 158, 11, 0.06);
}}

.mode-card.risky {{
  border-color: rgba(244, 63, 94, 0.4);
  background: rgba(244, 63, 94, 0.06);
}}

.mc-left {{
  display: flex;
  flex-direction: column;
  gap: 4px;
}}

.mc-title-row {{
  display: flex;
  align-items: center;
  gap: 10px;
}}

.mc-title {{
  font-size: 16.5px;
  font-weight: 800;
}}

.mc-dur {{
  font-size: 12px;
  font-weight: 700;
  color: #94A3B8;
  background: rgba(255, 255, 255, 0.06);
  padding: 3px 8px;
  border-radius: 6px;
}}

.mc-desc {{
  font-size: 12.5px;
  color: #94A3B8;
}}

.badge-safe {{
  background: #10B981;
  color: #070B14;
  font-size: 12px;
  font-weight: 800;
  padding: 7px 12px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 5px;
}}

.badge-caution {{
  background: #F59E0B;
  color: #070B14;
  font-size: 12px;
  font-weight: 800;
  padding: 7px 12px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 5px;
}}

.badge-risky {{
  background: #F43F5E;
  color: #FFF;
  font-size: 12px;
  font-weight: 800;
  padding: 7px 12px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 5px;
}}
</style>
</head>
<body>
<div class="ambient-glow glow-2" style="top: 0; left: 15%;"></div>
<div class="ambient-glow glow-1" style="top: 45%; right: 10%;"></div>

<div class="header-meta">
  <div class="header-tag"><i class="fa-solid fa-calculator"></i> Match Queue Evaluator</div>
  <h1 class="header-title">Know Before <br><span class="grad">You Queue</span></h1>
  <p class="header-sub">Instant verdicts with custom overtime margins and Wudu buffers</p>
</div>

<div class="phone-container">
  <div class="phone-mockup">
    <div class="phone-notch">
      <div class="notch-camera"></div>
      <div class="notch-sensor"></div>
    </div>
    <div class="phone-statusbar">
      <span>06:45 PM</span>
      <div class="sb-icons">
        <i class="fa-solid fa-wifi"></i>
        <i class="fa-solid fa-signal"></i>
        <i class="fa-solid fa-battery-full"></i>
      </div>
    </div>

    <div class="phone-screen">
      <div style="font-size: 19px; font-weight: 800; display: flex; align-items: center; justify-content: space-between;">
        <span>Select Game Title</span>
        <span style="font-size: 13px; font-weight: 700; color: #10B981;"><i class="fa-solid fa-clock"></i> Asr in 48m</span>
      </div>

      <div class="game-strip">
        <div class="game-pill active"><i class="fa-solid fa-crosshairs"></i> Valorant</div>
        <div class="game-pill"><i class="fa-solid fa-shield"></i> CS2</div>
        <div class="game-pill"><i class="fa-solid fa-dragon"></i> League</div>
        <div class="game-pill"><i class="fa-solid fa-cubes"></i> Minecraft</div>
        <div class="game-pill"><i class="fa-solid fa-car"></i> Rocket</div>
      </div>

      <div style="background: rgba(255,255,255,0.03); padding: 12px 16px; border-radius: 14px; display: flex; align-items: center; justify-content: space-between;">
        <span style="font-size: 12px; font-weight: 700; color: #94A3B8;">WUDU BUFFER:</span>
        <div style="display: flex; gap: 8px;">
          <span style="font-size: 12px; font-weight: 700; background: rgba(255,255,255,0.06); padding: 4px 10px; border-radius: 6px;">5m Quick</span>
          <span style="font-size: 12px; font-weight: 800; background: #10B981; color: #070B14; padding: 4px 12px; border-radius: 6px;">10m Balanced</span>
          <span style="font-size: 12px; font-weight: 700; background: rgba(255,255,255,0.06); padding: 4px 10px; border-radius: 6px;">15m Strict</span>
        </div>
      </div>

      <div class="mode-card safe">
        <div class="mc-left">
          <div class="mc-title-row">
            <span class="mc-title">Swiftplay</span>
            <span class="mc-dur">15 mins</span>
          </div>
          <span class="mc-desc">Finishes ~23m before Adhan. Safe to queue.</span>
        </div>
        <div class="badge-safe"><i class="fa-solid fa-circle-check"></i> SAFE</div>
      </div>

      <div class="mode-card safe">
        <div class="mc-left">
          <div class="mc-title-row">
            <span class="mc-title">Spike Rush</span>
            <span class="mc-dur">8 mins</span>
          </div>
          <span class="mc-desc">Ultra-fast arcade mode. Zero risk.</span>
        </div>
        <div class="badge-safe"><i class="fa-solid fa-circle-check"></i> SAFE</div>
      </div>

      <div class="mode-card caution">
        <div class="mc-left">
          <div class="mc-title-row">
            <span class="mc-title">Unrated (Full Match)</span>
            <span class="mc-dur">35 mins</span>
          </div>
          <span class="mc-desc">Match fits, but cuts into buffer if delayed.</span>
        </div>
        <div class="badge-caution"><i class="fa-solid fa-triangle-exclamation"></i> CAUTION</div>
      </div>

      <div class="mode-card risky">
        <div class="mc-left">
          <div class="mc-title-row">
            <span class="mc-title">Competitive / Ranked</span>
            <span class="mc-dur">40m + OT</span>
          </div>
          <span class="mc-desc">Adhan will commence during overtime. Pray first!</span>
        </div>
        <div class="badge-risky"><i class="fa-solid fa-ban"></i> PRAY FIRST</div>
      </div>

      <!-- Safe Alternative Recommendation Card -->
      <div style="background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.2); border-radius: 14px; padding: 12px 16px; display: flex; align-items: center; gap: 12px; font-size: 12.5px; color: #E2E8F0;">
        <i class="fa-solid fa-lightbulb" style="color: #10B981; font-size: 16px;"></i>
        <span>Recommended for Asr: Try <strong>Swiftplay</strong> or <strong>Deathmatch</strong> to finish comfortably on time.</span>
      </div>

      <!-- Bottom Nav Bar -->
      <div class="bottom-nav">
        <div class="nav-item"><i class="fa-solid fa-house"></i> Home</div>
        <div class="nav-item active"><i class="fa-solid fa-calculator"></i> Queue</div>
        <div class="nav-item"><i class="fa-solid fa-timeline"></i> Timeline</div>
        <div class="nav-item"><i class="fa-solid fa-fire"></i> Streaks</div>
        <div class="nav-item"><i class="fa-solid fa-gear"></i> Settings</div>
      </div>
    </div>
  </div>
</div>
</body>
</html>
"""
    output_file = os.path.join(SCREENSHOTS_DIR, "screenshot_2_queue_check.png")
    render_html_to_png(html, output_file, 1080, 1920)


# =========================================================================
# 4. SCREENSHOT 3: 24-HOUR ASTRONOMICAL TIMELINE (1080 x 1920)
# =========================================================================
def generate_screenshot_3():
    print("Generating Screenshot 3: 24-Hour Salah Timeline...")
    html = f"""<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
{COMMON_CSS}
body {{
  width: 1080px;
  height: 1920px;
  background: radial-gradient(circle at 50% 10%, #221834 0%, #070B14 55%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 70px 40px 0 40px;
  position: relative;
}}

.header-meta {{
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-bottom: 35px;
  z-index: 2;
}}

.header-tag {{
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(168, 85, 247, 0.15);
  border: 1.5px solid rgba(168, 85, 247, 0.4);
  padding: 8px 24px;
  border-radius: 999px;
  font-size: 19px;
  font-weight: 800;
  color: #C084FC;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}}

.header-title {{
  font-size: 58px;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.02em;
}}

.header-title span.grad {{
  background: linear-gradient(135deg, #C084FC, #10B981);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}}

.header-sub {{
  font-size: 24px;
  font-weight: 500;
  color: #94A3B8;
  max-width: 860px;
}}

.phone-container {{
  position: relative;
  z-index: 2;
}}

.timeline-card {{
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}}

.tc-track-wrap {{
  height: 48px;
  background: #0B1120;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  position: relative;
  overflow: hidden;
}}

.tc-seg-safe {{
  position: absolute;
  top: 0;
  bottom: 0;
  background: rgba(16, 185, 129, 0.25);
  border-right: 2px solid #10B981;
}}

.tc-seg-buffer {{
  position: absolute;
  top: 0;
  bottom: 0;
  background: rgba(245, 158, 11, 0.35);
}}

.tc-seg-prayer {{
  position: absolute;
  top: 0;
  bottom: 0;
  background: rgba(168, 85, 247, 0.5);
}}

.tc-needle {{
  position: absolute;
  top: 0;
  bottom: 0;
  width: 3px;
  background: #FFF;
  box-shadow: 0 0 10px #FFF, 0 0 20px #10B981;
  z-index: 10;
}}

.tc-needle-tag {{
  position: absolute;
  top: 2px;
  left: 50%;
  transform: translateX(-50%);
  background: #10B981;
  color: #070B14;
  font-size: 8.5px;
  font-weight: 900;
  padding: 2px 5px;
  border-radius: 4px;
}}

.roadmap-step {{
  display: flex;
  gap: 14px;
  align-items: flex-start;
  background: rgba(255, 255, 255, 0.03);
  padding: 14px 16px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}}

.rs-time {{
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 700;
  color: #10B981;
  min-width: 70px;
}}

.rs-info {{
  flex: 1;
}}

.rs-title {{
  font-size: 15px;
  font-weight: 800;
}}

.rs-sub {{
  font-size: 12.5px;
  color: #94A3B8;
  margin-top: 3px;
}}
</style>
</head>
<body>
<div class="ambient-glow glow-3" style="top: 0; left: 20%;"></div>
<div class="ambient-glow glow-1" style="top: 50%; right: 10%;"></div>

<div class="header-meta">
  <div class="header-tag"><i class="fa-solid fa-timeline"></i> 24H Astronomical Schedule</div>
  <h1 class="header-title">Interactive Salah <br><span class="grad">Session Roadmap</span></h1>
  <p class="header-sub">Plan multi-hour gaming sessions with seamless prayer pauses</p>
</div>

<div class="phone-container">
  <div class="phone-mockup">
    <div class="phone-notch">
      <div class="notch-camera"></div>
      <div class="notch-sensor"></div>
    </div>
    <div class="phone-statusbar">
      <span>06:45 PM</span>
      <div class="sb-icons">
        <i class="fa-solid fa-wifi"></i>
        <i class="fa-solid fa-signal"></i>
        <i class="fa-solid fa-battery-full"></i>
      </div>
    </div>

    <div class="phone-screen">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span style="font-size: 19px; font-weight: 800;">24H Prayer & Gaming Map</span>
        <span style="font-size: 13px; font-weight: 700; background: rgba(168,85,247,0.2); color: #C084FC; padding: 5px 12px; border-radius: 8px;"><i class="fa-solid fa-location-dot"></i> Cairo</span>
      </div>

      <div class="timeline-card">
        <div style="display: flex; justify-content: space-between; font-size: 12px; font-weight: 700; color: #94A3B8;">
          <span>TODAY'S SCHEDULE</span>
          <span style="color: #10B981;"><i class="fa-solid fa-circle" style="font-size: 8px;"></i> LIVE TRACKING</span>
        </div>

        <div class="tc-track-wrap">
          <div class="tc-seg-safe" style="left: 0%; width: 20%;"></div>
          <div class="tc-seg-prayer" style="left: 20%; width: 5%;"></div>
          <div class="tc-seg-safe" style="left: 25%; width: 28%;"></div>
          <div class="tc-seg-prayer" style="left: 53%; width: 5%;"></div>
          <div class="tc-seg-safe" style="left: 58%; width: 14%;"></div>
          <div class="tc-needle" style="left: 65%;">
            <div class="tc-needle-tag">NOW</div>
          </div>
          <div class="tc-seg-buffer" style="left: 72%; width: 4%;"></div>
          <div class="tc-seg-prayer" style="left: 76%; width: 5%;"></div>
          <div class="tc-seg-safe" style="left: 81%; width: 19%;"></div>
        </div>

        <div style="display: flex; justify-content: space-between; font-size: 11px; font-weight: 700; color: #64748B; font-family: var(--font-mono);">
          <span>12 AM</span>
          <span>6 AM</span>
          <span>12 PM</span>
          <span>6 PM</span>
          <span>12 AM</span>
        </div>
      </div>

      <div style="font-size: 16px; font-weight: 800; margin-top: 2px;">Planned 3.5h Session Flow</div>

      <div class="roadmap-step">
        <span class="rs-time">06:45 PM</span>
        <div class="rs-info">
          <div class="rs-title"><i class="fa-solid fa-gamepad" style="color: #10B981;"></i> Gaming Session Starts</div>
          <div class="rs-sub">43m uninterrupted gaming window before Asr buffer</div>
        </div>
      </div>

      <div class="roadmap-step" style="border-color: rgba(245,158,11,0.3); background: rgba(245,158,11,0.05);">
        <span class="rs-time" style="color: #F59E0B;">07:28 PM</span>
        <div class="rs-info">
          <div class="rs-title" style="color: #F59E0B;"><i class="fa-solid fa-mosque"></i> Asr Prayer Break</div>
          <div class="rs-sub">15m Wudu & congregational prayer at mosque</div>
        </div>
      </div>

      <div class="roadmap-step">
        <span class="rs-time" style="color: #06B6D4;">07:43 PM</span>
        <div class="rs-info">
          <div class="rs-title"><i class="fa-solid fa-play" style="color: #06B6D4;"></i> Resume Gaming Window</div>
          <div class="rs-sub">Asr prayed on-time with zero guilt! 1h 09m safe playtime</div>
        </div>
      </div>

      <div class="roadmap-step" style="border-color: rgba(6,182,212,0.3); background: rgba(6,182,212,0.05);">
        <span class="rs-time" style="color: #06B6D4;">08:52 PM</span>
        <div class="rs-info">
          <div class="rs-title" style="color: #06B6D4;"><i class="fa-solid fa-flag-checkered"></i> Session Concludes</div>
          <div class="rs-sub">3.5h planned with all prayers on-time & zero disruptions</div>
        </div>
      </div>

      <!-- Bottom Nav Bar -->
      <div class="bottom-nav">
        <div class="nav-item"><i class="fa-solid fa-house"></i> Home</div>
        <div class="nav-item"><i class="fa-solid fa-calculator"></i> Queue</div>
        <div class="nav-item active"><i class="fa-solid fa-timeline"></i> Timeline</div>
        <div class="nav-item"><i class="fa-solid fa-fire"></i> Streaks</div>
        <div class="nav-item"><i class="fa-solid fa-gear"></i> Settings</div>
      </div>
    </div>
  </div>
</div>
</body>
</html>
"""
    output_file = os.path.join(SCREENSHOTS_DIR, "screenshot_3_timeline.png")
    render_html_to_png(html, output_file, 1080, 1920)


# =========================================================================
# 5. SCREENSHOT 4: 5-PRAYER HABIT CONSISTENCY & HEATMAP (1080 x 1920)
# =========================================================================
def generate_screenshot_4():
    print("Generating Screenshot 4: 5-Prayer Habit Consistency Heatmap...")
    html = f"""<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
{COMMON_CSS}
body {{
  width: 1080px;
  height: 1920px;
  background: radial-gradient(circle at 50% 10%, #0B2A1C 0%, #070B14 55%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 70px 40px 0 40px;
  position: relative;
}}

.header-meta {{
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-bottom: 35px;
  z-index: 2;
}}

.header-tag {{
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(16, 185, 129, 0.15);
  border: 1.5px solid rgba(16, 185, 129, 0.4);
  padding: 8px 24px;
  border-radius: 999px;
  font-size: 19px;
  font-weight: 800;
  color: #10B981;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}}

.header-title {{
  font-size: 58px;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.02em;
}}

.header-title span.grad {{
  background: linear-gradient(135deg, #10B981, #F59E0B);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}}

.header-sub {{
  font-size: 24px;
  font-weight: 500;
  color: #94A3B8;
  max-width: 860px;
}}

.phone-container {{
  position: relative;
  z-index: 2;
}}

.streak-hero {{
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(245, 158, 11, 0.1));
  border: 1.5px solid rgba(16, 185, 129, 0.35);
  border-radius: 20px;
  padding: 18px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}}

.sh-left {{
  display: flex;
  align-items: center;
  gap: 14px;
}}

.sh-flame {{
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: rgba(245, 158, 11, 0.2);
  border: 1.5px solid #F59E0B;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  color: #F59E0B;
  box-shadow: 0 0 20px rgba(245, 158, 11, 0.3);
}}

.sh-count {{
  font-size: 24px;
  font-weight: 900;
  color: #FFF;
}}

.sh-label {{
  font-size: 13px;
  color: #94A3B8;
  font-weight: 600;
}}

.heatmap-card {{
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}}

.hm-matrix {{
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 6px;
}}

.hm-cell {{
  aspect-ratio: 1;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.05);
}}

.hm-cell.lvl-1 {{ background: #064E3B; }}
.hm-cell.lvl-2 {{ background: #047857; }}
.hm-cell.lvl-3 {{ background: #10B981; }}
.hm-cell.lvl-4 {{ background: #34D399; box-shadow: 0 0 8px rgba(52, 211, 153, 0.5); }}

.stat-grid-row {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}}

.stat-box {{
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 14px;
  text-align: center;
}}

.sb-val {{
  font-size: 26px;
  font-weight: 900;
  color: #10B981;
}}

.sb-txt {{
  font-size: 12px;
  color: #94A3B8;
  font-weight: 700;
  margin-top: 2px;
}}

.checkin-row {{
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255,255,255,0.03);
  padding: 12px 16px;
  border-radius: 14px;
  border: 1px solid rgba(255,255,255,0.06);
}}
</style>
</head>
<body>
<div class="ambient-glow glow-1" style="top: 0; left: 20%;"></div>
<div class="ambient-glow glow-2" style="top: 50%; right: 10%;"></div>

<div class="header-meta">
  <div class="header-tag"><i class="fa-solid fa-fire"></i> Spiritual Consistency</div>
  <h1 class="header-title">Build Unbreakable <br><span class="grad">Prayer Habits</span></h1>
  <p class="header-sub">GitHub-style 5-prayer daily heatmap and streak celebrations</p>
</div>

<div class="phone-container">
  <div class="phone-mockup">
    <div class="phone-notch">
      <div class="notch-camera"></div>
      <div class="notch-sensor"></div>
    </div>
    <div class="phone-statusbar">
      <span>06:45 PM</span>
      <div class="sb-icons">
        <i class="fa-solid fa-wifi"></i>
        <i class="fa-solid fa-signal"></i>
        <i class="fa-solid fa-battery-full"></i>
      </div>
    </div>

    <div class="phone-screen">
      <div class="streak-hero">
        <div class="sh-left">
          <div class="sh-flame"><i class="fa-solid fa-fire"></i></div>
          <div>
            <div class="sh-count">14 Days Streak!</div>
            <div class="sh-label">All 5 daily prayers on time</div>
          </div>
        </div>
        <span style="font-size: 13px; font-weight: 800; color: #F59E0B; background: rgba(245,158,11,0.15); padding: 6px 12px; border-radius: 999px;">TOP 5%</span>
      </div>

      <div class="heatmap-card">
        <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 800;">
          <span>12-Week Consistency Matrix</span>
          <span style="color: #10B981;">96.4% On-Time</span>
        </div>

        <div class="hm-matrix">
          <div class="hm-cell lvl-4"></div><div class="hm-cell lvl-3"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-2"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-3"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-3"></div><div class="hm-cell lvl-4"></div>
          <div class="hm-cell lvl-3"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-3"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-2"></div><div class="hm-cell lvl-3"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div>
          <div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-3"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-3"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div>
          <div class="hm-cell lvl-4"></div><div class="hm-cell lvl-3"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-3"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-3"></div><div class="hm-cell lvl-4"></div>
          <div class="hm-cell lvl-3"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-3"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div><div class="hm-cell lvl-4"></div>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: #94A3B8;">
          <span>Less</span>
          <div style="display: flex; gap: 4px;">
            <div class="hm-cell lvl-1" style="width: 10px; height: 10px;"></div>
            <div class="hm-cell lvl-2" style="width: 10px; height: 10px;"></div>
            <div class="hm-cell lvl-3" style="width: 10px; height: 10px;"></div>
            <div class="hm-cell lvl-4" style="width: 10px; height: 10px;"></div>
          </div>
          <span>More</span>
        </div>
      </div>

      <div class="stat-grid-row">
        <div class="stat-box">
          <div class="sb-val">142</div>
          <div class="sb-txt">PRAYERS ON TIME</div>
        </div>
        <div class="stat-box">
          <div class="sb-val" style="color: #06B6D4;">38</div>
          <div class="sb-txt">JAMA'AH MOSQUE</div>
        </div>
      </div>

      <div class="checkin-row">
        <div style="display: flex; align-items: center; gap: 12px;">
          <i class="fa-solid fa-circle-check" style="color: #10B981; font-size: 18px;"></i>
          <div>
            <div style="font-size: 14.5px; font-weight: 700;">Dhuhr (12:59 PM)</div>
            <div style="font-size: 12px; color: #94A3B8;">Completed in Jama'ah • +10 Streak XP</div>
          </div>
        </div>
        <span style="font-size: 12px; font-weight: 800; background: rgba(16,185,129,0.15); color: #10B981; padding: 4px 10px; border-radius: 6px;">Logged</span>
      </div>

      <!-- Bottom Nav Bar -->
      <div class="bottom-nav">
        <div class="nav-item"><i class="fa-solid fa-house"></i> Home</div>
        <div class="nav-item"><i class="fa-solid fa-calculator"></i> Queue</div>
        <div class="nav-item"><i class="fa-solid fa-timeline"></i> Timeline</div>
        <div class="nav-item active"><i class="fa-solid fa-fire"></i> Streaks</div>
        <div class="nav-item"><i class="fa-solid fa-gear"></i> Settings</div>
      </div>
    </div>
  </div>
</div>
</body>
</html>
"""
    output_file = os.path.join(SCREENSHOTS_DIR, "screenshot_4_heatmap.png")
    render_html_to_png(html, output_file, 1080, 1920)


# =========================================================================
# 6. SCREENSHOT 5: ANDROID HOME SCREEN WIDGETS (1080 x 1920)
# =========================================================================
def generate_screenshot_5():
    print("Generating Screenshot 5: Android Home Screen Widgets...")
    html = f"""<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
{COMMON_CSS}
body {{
  width: 1080px;
  height: 1920px;
  background: radial-gradient(circle at 50% 10%, #132438 0%, #070B14 55%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 70px 40px 0 40px;
  position: relative;
}}

.header-meta {{
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-bottom: 35px;
  z-index: 2;
}}

.header-tag {{
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(6, 182, 212, 0.15);
  border: 1.5px solid rgba(6, 182, 212, 0.4);
  padding: 8px 24px;
  border-radius: 999px;
  font-size: 19px;
  font-weight: 800;
  color: #06B6D4;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}}

.header-title {{
  font-size: 58px;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.02em;
}}

.header-title span.grad {{
  background: linear-gradient(135deg, #06B6D4, #10B981);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}}

.header-sub {{
  font-size: 24px;
  font-weight: 500;
  color: #94A3B8;
  max-width: 860px;
}}

.phone-container {{
  position: relative;
  z-index: 2;
}}

.android-desktop {{
  flex: 1;
  background: linear-gradient(180deg, rgba(7,11,20,0.6) 0%, rgba(11,20,38,0.85) 100%), radial-gradient(circle at 50% 30%, #172554 0%, #070B14 100%);
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}}

.widget-command-center {{
  background: rgba(15, 23, 42, 0.92);
  border: 1.5px solid rgba(16, 185, 129, 0.4);
  border-radius: 24px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.6), 0 0 20px rgba(16, 185, 129, 0.2);
}}

.wcc-header {{
  display: flex;
  justify-content: space-between;
  align-items: center;
}}

.wcc-badge {{
  background: #10B981;
  color: #070B14;
  font-size: 12px;
  font-weight: 900;
  padding: 5px 12px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  gap: 4px;
}}

.widget-timeline-strip {{
  background: rgba(15, 23, 42, 0.92);
  border: 1.5px solid rgba(255, 255, 255, 0.12);
  border-radius: 20px;
  padding: 14px 16px;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
}}

.wts-item {{
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  font-size: 12px;
}}

.wts-item.active {{
  color: #10B981;
}}

.wts-dot {{
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #64748B;
}}

.wts-item.active .wts-dot {{
  background: #10B981;
  box-shadow: 0 0 8px #10B981;
}}

.widgets-2x2-row {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}}

.widget-2x2 {{
  background: rgba(15, 23, 42, 0.92);
  border: 1.5px solid rgba(255, 255, 255, 0.12);
  border-radius: 22px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 145px;
}}

.android-dock {{
  background: rgba(255,255,255,0.06);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 14px 20px;
  display: flex;
  justify-content: space-around;
  align-items: center;
}}

.dock-icon {{
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
}}
</style>
</head>
<body>
<div class="ambient-glow glow-2" style="top: 0; left: 20%;"></div>
<div class="ambient-glow glow-1" style="top: 50%; right: 10%;"></div>

<div class="header-meta">
  <div class="header-tag"><i class="fa-brands fa-android"></i> Native Android AppWidgets</div>
  <h1 class="header-title">Glanceable Status <br><span class="grad">On Your Home Screen</span></h1>
  <p class="header-sub">4 beautiful Android widgets with live countdowns & 1-tap queue check</p>
</div>

<div class="phone-container">
  <div class="phone-mockup">
    <div class="phone-notch">
      <div class="notch-camera"></div>
      <div class="notch-sensor"></div>
    </div>
    <div class="phone-statusbar">
      <span>06:45 PM</span>
      <div class="sb-icons">
        <i class="fa-solid fa-wifi"></i>
        <i class="fa-solid fa-signal"></i>
        <i class="fa-solid fa-battery-full"></i>
      </div>
    </div>

    <div class="android-desktop">
      <div style="background: rgba(255,255,255,0.08); border-radius: 999px; padding: 12px 18px; display: flex; justify-content: space-between; align-items: center; font-size: 14px; color: #94A3B8;">
        <span><i class="fa-brands fa-google"></i> Search...</span>
        <i class="fa-solid fa-microphone"></i>
      </div>

      <!-- Widget 1: 4x2 Gamer Command Center -->
      <div class="widget-command-center">
        <div class="wcc-header">
          <div style="display: flex; align-items: center; gap: 10px;">
            <div style="width: 26px; height: 26px; border-radius: 8px; background: #10B981; display: flex; align-items: center; justify-content: center; color: #070B14; font-size: 13px;">
              <i class="fa-solid fa-mosque"></i>
            </div>
            <span style="font-size: 14px; font-weight: 800;">Command Center (4x2)</span>
          </div>
          <div class="wcc-badge"><i class="fa-solid fa-check"></i> SAFE</div>
        </div>

        <div>
          <div style="font-size: 24px; font-weight: 900; color: #FFF;">Asr in 48m</div>
          <div style="font-size: 12.5px; color: #94A3B8;">Adhan at 04:36 PM • Cairo, Egypt</div>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(255,255,255,0.04); padding: 10px 14px; border-radius: 12px;">
          <span style="font-size: 12px; font-weight: 700; color: #CBD5E1;"><i class="fa-solid fa-crosshairs" style="color: #F43F5E;"></i> Valorant: Good for 1 Match</span>
          <span style="font-size: 12px; font-weight: 800; color: #F59E0B;"><i class="fa-solid fa-fire"></i> 14d</span>
        </div>
      </div>

      <!-- Widget 2: 4x1 Timeline -->
      <div class="widget-timeline-strip">
        <div class="wts-item">
          <span style="font-weight: 700;">FAJ</span>
          <span class="wts-dot"></span>
          <span>04:45</span>
        </div>
        <div class="wts-item active">
          <span style="font-weight: 800;">DHU</span>
          <span class="wts-dot"></span>
          <span style="font-weight: 800;">12:59</span>
        </div>
        <div class="wts-item">
          <span style="font-weight: 700;">ASR</span>
          <span class="wts-dot"></span>
          <span>04:36</span>
        </div>
        <div class="wts-item">
          <span style="font-weight: 700;">MAG</span>
          <span class="wts-dot"></span>
          <span>07:28</span>
        </div>
        <div class="wts-item">
          <span style="font-weight: 700;">ISH</span>
          <span class="wts-dot"></span>
          <span>08:52</span>
        </div>
      </div>

      <!-- Widget 3 & 4: 2x2 Quick Tiles Row -->
      <div class="widgets-2x2-row">
        <div class="widget-2x2" style="border-color: rgba(16,185,129,0.35);">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <i class="fa-solid fa-clock" style="color: #10B981; font-size: 20px;"></i>
            <span style="font-size: 11px; font-weight: 800; color: #10B981;">NEXT SALAH</span>
          </div>
          <div>
            <div style="font-size: 20px; font-weight: 900;">Dhuhr</div>
            <div style="font-size: 13px; color: #10B981; font-weight: 700;">in 2h 15m</div>
          </div>
          <div style="font-size: 11px; color: #94A3B8;">12:59 PM</div>
        </div>

        <div class="widget-2x2" style="border-color: rgba(6,182,212,0.35);">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <i class="fa-solid fa-gamepad" style="color: #06B6D4; font-size: 20px;"></i>
            <span style="font-size: 11px; font-weight: 800; color: #06B6D4;">QUEUE CHECK</span>
          </div>
          <div>
            <div style="font-size: 17px; font-weight: 900;">Safe to Play</div>
            <div style="font-size: 12px; color: #94A3B8;">+10m Wudu buffer</div>
          </div>
          <div style="font-size: 11px; font-weight: 700; color: #06B6D4;">Tap to Open <i class="fa-solid fa-arrow-right"></i></div>
        </div>
      </div>

      <!-- Android Bottom Dock -->
      <div class="android-dock">
        <div class="dock-icon" style="background: #10B981; color: #070B14;"><i class="fa-solid fa-phone"></i></div>
        <div class="dock-icon" style="background: #06B6D4; color: #070B14;"><i class="fa-solid fa-message"></i></div>
        <div class="dock-icon" style="background: linear-gradient(135deg, #10B981, #06B6D4); color: #070B14; box-shadow: 0 0 18px rgba(16,185,129,0.5);"><i class="fa-solid fa-mosque"></i></div>
        <div class="dock-icon" style="background: #E2E8F0; color: #070B14;"><i class="fa-brands fa-chrome"></i></div>
        <div class="dock-icon" style="background: #334155; color: #FFF;"><i class="fa-solid fa-camera"></i></div>
      </div>
    </div>
  </div>
</div>
</body>
</html>
"""
    output_file = os.path.join(SCREENSHOTS_DIR, "screenshot_5_widgets.png")
    render_html_to_png(html, output_file, 1080, 1920)


# =========================================================================
# 7. SCREENSHOT 6: CUSTOM GAMES & 11 LUXURY THEMES (1080 x 1920)
# =========================================================================
def generate_screenshot_6():
    print("Generating Screenshot 6: Custom Games & 11 Themes Matrix...")
    html = f"""<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
{COMMON_CSS}
body {{
  width: 1080px;
  height: 1920px;
  background: radial-gradient(circle at 50% 10%, #261626 0%, #070B14 55%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 70px 40px 0 40px;
  position: relative;
}}

.header-meta {{
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-bottom: 35px;
  z-index: 2;
}}

.header-tag {{
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(244, 63, 94, 0.15);
  border: 1.5px solid rgba(244, 63, 94, 0.4);
  padding: 8px 24px;
  border-radius: 999px;
  font-size: 19px;
  font-weight: 800;
  color: #FB7185;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}}

.header-title {{
  font-size: 58px;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.02em;
}}

.header-title span.grad {{
  background: linear-gradient(135deg, #FB7185, #A855F7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}}

.header-sub {{
  font-size: 24px;
  font-weight: 500;
  color: #94A3B8;
  max-width: 860px;
}}

.phone-container {{
  position: relative;
  z-index: 2;
}}

.themes-grid {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}}

.theme-card {{
  border-radius: 16px;
  padding: 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}}

.tc-circle {{
  width: 24px;
  height: 24px;
  border-radius: 50%;
}}

.tc-name {{
  font-size: 13.5px;
  font-weight: 700;
}}

.custom-game-studio {{
  background: rgba(15, 23, 42, 0.9);
  border: 1.5px solid rgba(168, 85, 247, 0.4);
  border-radius: 20px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}}
</style>
</head>
<body>
<div class="ambient-glow glow-3" style="top: 0; left: 15%;"></div>
<div class="ambient-glow glow-1" style="top: 50%; right: 10%;"></div>

<div class="header-meta">
  <div class="header-tag"><i class="fa-solid fa-palette"></i> Personalization & Studio</div>
  <h1 class="header-title">11 Luxury Themes & <br><span class="grad">Custom Game Studio</span></h1>
  <p class="header-sub">OLED true black, Midnight, Forest Calm & custom match duration creator</p>
</div>

<div class="phone-container">
  <div class="phone-mockup">
    <div class="phone-notch">
      <div class="notch-camera"></div>
      <div class="notch-sensor"></div>
    </div>
    <div class="phone-statusbar">
      <span>06:45 PM</span>
      <div class="sb-icons">
        <i class="fa-solid fa-wifi"></i>
        <i class="fa-solid fa-signal"></i>
        <i class="fa-solid fa-battery-full"></i>
      </div>
    </div>

    <div class="phone-screen">
      <div style="font-size: 19px; font-weight: 800; display: flex; justify-content: space-between;">
        <span>11-Theme Lighting Matrix</span>
        <span style="font-size: 13px; font-weight: 700; color: #A855F7;">Dark & Light</span>
      </div>

      <div class="themes-grid">
        <div class="theme-card" style="background: #0B1120; border-color: #38BDF8;">
          <div class="tc-circle" style="background: #38BDF8;"></div>
          <span class="tc-name">Midnight Neon</span>
        </div>
        <div class="theme-card" style="background: #000000; border-color: #FFF;">
          <div class="tc-circle" style="background: #FFFFFF;"></div>
          <span class="tc-name">OLED Minimal</span>
        </div>
        <div class="theme-card" style="background: #0F2117; border-color: #10B981;">
          <div class="tc-circle" style="background: #10B981;"></div>
          <span class="tc-name">Forest Calm</span>
        </div>
        <div class="theme-card" style="background: #171219; border-color: #FF2E51;">
          <div class="tc-circle" style="background: #FF2E51;"></div>
          <span class="tc-name">Crimson Fury</span>
        </div>
      </div>

      <div class="custom-game-studio">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span style="font-size: 15px; font-weight: 800;"><i class="fa-solid fa-plus-circle" style="color: #A855F7;"></i> Custom Game Duration</span>
          <span style="font-size: 11px; font-weight: 700; background: rgba(168,85,247,0.2); color: #C084FC; padding: 3px 8px; border-radius: 4px;">Studio</span>
        </div>

        <div>
          <div style="display: flex; justify-content: space-between; font-size: 12.5px; font-weight: 700; color: #94A3B8; margin-bottom: 6px;">
            <span>MATCH LENGTH</span>
            <span style="color: #FFF; font-weight: 800;">25 Mins</span>
          </div>
          <div style="height: 8px; background: rgba(255,255,255,0.1); border-radius: 999px; overflow: hidden;">
            <div style="height: 100%; width: 50%; background: #A855F7;"></div>
          </div>
        </div>

        <div>
          <div style="display: flex; justify-content: space-between; font-size: 12.5px; font-weight: 700; color: #94A3B8; margin-bottom: 6px;">
            <span>OVERTIME VARIANCE</span>
            <span style="color: #FFF; font-weight: 800;">+10 Mins</span>
          </div>
          <div style="height: 8px; background: rgba(255,255,255,0.1); border-radius: 999px; overflow: hidden;">
            <div style="height: 100%; width: 35%; background: #06B6D4;"></div>
          </div>
        </div>

        <div style="background: #A855F7; color: #FFF; font-weight: 800; font-size: 13px; padding: 10px; border-radius: 10px; text-align: center;">
          Save Custom Game Profile
        </div>
      </div>

      <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center;">
        <div style="display: flex; align-items: center; gap: 12px;">
          <i class="fa-solid fa-earth-americas" style="color: #06B6D4; font-size: 20px;"></i>
          <div>
            <div style="font-size: 14px; font-weight: 700;">10 World Languages</div>
            <div style="font-size: 12px; color: #94A3B8;">Full RTL: Arabic & Urdu supported</div>
          </div>
        </div>
        <span style="font-size: 12px; font-weight: 700; color: #06B6D4;">العربية • EN</span>
      </div>

      <!-- Bottom Nav Bar -->
      <div class="bottom-nav">
        <div class="nav-item"><i class="fa-solid fa-house"></i> Home</div>
        <div class="nav-item"><i class="fa-solid fa-calculator"></i> Queue</div>
        <div class="nav-item"><i class="fa-solid fa-timeline"></i> Timeline</div>
        <div class="nav-item"><i class="fa-solid fa-fire"></i> Streaks</div>
        <div class="nav-item active"><i class="fa-solid fa-gear"></i> Settings</div>
      </div>
    </div>
  </div>
</div>
</body>
</html>
"""
    output_file = os.path.join(SCREENSHOTS_DIR, "screenshot_6_themes.png")
    render_html_to_png(html, output_file, 1080, 1920)


def main():
    print("=" * 60)
    print("PRAY THEN PLAY — GOOGLE PLAY STORE ASSET GENERATOR (PRO)")
    print("=" * 60)
    generate_feature_graphic()
    generate_screenshot_1()
    generate_screenshot_2()
    generate_screenshot_3()
    generate_screenshot_4()
    generate_screenshot_5()
    generate_screenshot_6()
    print("=" * 60)
    print("All Google Play assets generated successfully!")

if __name__ == "__main__":
    main()
