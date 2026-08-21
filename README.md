# 🌐 Pray Then Play — Official Website & Interactive Web Portal

<div align="center">

![Pray Then Play Website Showcase](assets/branding/store/feature_graphic_1024x500.png)

### *High-performance landing page, interactive queue safety simulator, and community portal.*

[![Status](https://img.shields.io/badge/Status-Production%20Ready-emerald?style=for-the-badge)](https://praythenplay.com)
[![Tech Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20Vanilla%20CSS%20%7C%20JS-blue?style=for-the-badge)](index.html)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

</div>

---

## 🌟 Overview

The **Pray Then Play Official Website** serves as the public landing page, interactive web demonstration, and download hub for the Pray Then Play ecosystem.

Built with lightweight, zero-dependency HTML5, Vanilla CSS3 (luxury dark-mode glassmorphic HUD design), and Vanilla JavaScript, it delivers high performance with 0% CPU footprint.

---

## ✨ Features & Sections

1. **⚡ Hero HUD & Live Clock**: Live ticking local clock, upcoming prayer countdown, and 24-hour visual timeline preview.
2. **🎮 Interactive Queue Safety Simulator**:
   - 20+ preconfigured game titles with multi-mode duration presets (Ranked, Unrated, Swiftplay, ARAM, Turbo, etc.).
   - Category filtering: *FPS / Tactical, MOBA, Battle Royale, Casual & Co-Op, Mobile*.
   - Dynamic real-time calculation formula, buffer adjustments (5m, 10m, 15m), and 3-stage visual progress breakdown.
3. **📱 App Showcase Gallery**: High-resolution screenshots of the Flutter app dashboard, queue evaluator, 12-week habit heatmap, and 4 native Android home screen widgets.
4. **🎨 Interactive 11-Theme Matrix**: Real-time interactive color theme previewer for 5 Dark themes, 5 Light themes, and 1 Spec-Ops theme.
5. **🌍 10-Language i18n & RTL Switcher**: Live bidirectional preview for Arabic, English, German, Spanish, French, Indonesian, Malay, Russian, Turkish, and Urdu.
6. **⏱️ Interactive Gaming Session Planner**: Multi-hour session simulator mapping gaming windows and scheduled Salah breaks.
7. **💾 Download Center**: Direct downloads for Windows 10/11 x64 Installer (`.exe`), Android Universal APK (`.apk`), and Instant Web App link.
8. **🤖 Discord Integration**: Live preview of Discord bot Adhan alerts and squad voice lounges.
9. **📜 Quranic Reflection Banner & FAQ Accordion**: Authentic Quranic verse typography (Surah Al-Baqarah 2:238) and interactive FAQ.

---

## 📁 Directory Structure

```
pray-then-play-website/
├── assets/
│   ├── branding/               # Logos, store banners, and showcase screenshots
│   ├── icons/                  # 48+ vector and PNG game logos
│   └── images/                 # App icon & typography marks
├── downloads/                  # Binaries (Windows setup .exe, Android .apk)
├── js/
│   └── app.js                  # Simulator calculation logic, theme matrix & city switcher
├── styles/
│   └── main.css                # Glassmorphic HUD design system & responsive layout
└── index.html                  # Main semantic HTML5 markup
```

---

## 🚀 Running Locally

You can serve the static website with any local web server:

```bash
# Using Python
python -m http.server 3000

# Or using Node.js npx serve
npx serve .
```

Visit `http://localhost:3000` in your browser.

---

## 📜 License

This project is open-source under the **MIT License**.
