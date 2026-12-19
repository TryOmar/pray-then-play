# Pray Then Play — Official Website & Showcase Portal

<div align="center">

![Pray Then Play Website Showcase](assets/branding/store/feature_graphic_1024x500.png)

### *High-performance landing page, interactive queue safety simulator, and companion portal.*

[![Status](https://img.shields.io/badge/Status-Production%20Ready-emerald?style=for-the-badge)](https://tryomar.github.io/pray-then-play-website/)
[![Live Web App](https://img.shields.io/badge/Web_App-Live_Companion-00E676?style=for-the-badge&logo=googlechrome&logoColor=black)](https://tryomar.github.io/pray-then-play-website/app/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

</div>

---

## Overview

The **Pray Then Play Official Website** serves as the public landing page, interactive web demonstration, and download hub for the Pray Then Play ecosystem.

Built with lightweight, zero-dependency HTML5, Vanilla CSS3 (luxury dark-mode glassmorphic HUD design), and Vanilla JavaScript, it delivers maximum responsiveness and fast page load times with a 0% CPU footprint.

---

## Table of Contents

- [Features and Interactive Modules](#features-and-interactive-modules)
- [Directory Structure](#directory-structure)
- [Local Development](#local-development)
- [CI/CD Deployment Pipeline](#cicd-deployment-pipeline)
- [License](#license)

---

## Features and Interactive Modules

| Feature Module | Technology | Description |
| :--- | :--- | :--- |
| **Hero HUD & Live Clock** | Vanilla JS | Live ticking clock, upcoming prayer countdown, and 24-hour visual day timeline. |
| **Queue Safety Simulator** | Vanilla JS | Real-time calculation engine with 20+ games, custom buffer toggles, and 3-stage visual progress breakdown. |
| **11-Theme Lighting Matrix** | CSS Tokens & JS | Real-time interactive color theme previewer for 5 Dark themes, 5 Light themes, and 1 Spec-Ops theme. |
| **10-Language i18n & RTL** | SVG Vectors & JS | Live bidirectional preview for Arabic, English, German, Spanish, French, Indonesian, Malay, Russian, Turkish, and Urdu with vector flags. |
| **Session Timeline Planner** | Vanilla JS | Multi-hour gaming session simulator mapping gaming windows and scheduled Salah breaks. |
| **Download Center** | HTML5 / Assets | Direct downloads for Windows 10/11 x64 Installer (`.exe`), Android Universal APK (`.apk`), and Live Web Client. |
| **Showcase Gallery** | CSS Grid | High-resolution gallery displaying the app dashboard, queue evaluator, 12-week heatmap, and 4 Android widgets. |

---

## Directory Structure

```
pray-then-play-website/
├── assets/
│   ├── branding/               # Logos, store banners, and showcase screenshots
│   ├── flags/                  # 10 authentic vector SVG flag crests
│   ├── icons/                  # 22+ authentic game logos (PNG & SVG)
│   └── images/                 # App icon & typography marks
├── downloads/                  # Binaries (Windows setup .exe, Android .apk)
├── js/
│   └── app.js                  # Simulator calculation logic, theme matrix & city switcher
├── styles/
│   └── main.css                # Glassmorphic HUD design system & responsive layout
├── 404.html                    # SPA fallback redirect script
├── vercel.json                 # Static routing & caching headers
└── index.html                  # Main semantic HTML5 markup
```

---

## Local Development

You can serve the static website with any local web server:

```bash
# Using Python 3
python -m http.server 3000

# Or using Node.js npx serve
npx serve .
```

Navigate to `http://localhost:3000` in your browser.

---

## CI/CD Deployment Pipeline

The website utilizes a decoupled GitHub Actions pipeline (`deploy-pages.yml`):
- **Fast-Path**: Fetches the pre-compiled `pray-then-play-web-bundle.zip` directly from the main App release in ~2 seconds, unzips into `/app/`, and deploys to GitHub Pages in **~20 seconds**.
- **Fallback-Path**: Automatically compiles Flutter Web on demand if no pre-built release bundle is present.

---

## License

This project is open-source under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Stay on time. Play with peace of mind.**

Built for the global Muslim gaming community.

</div>
