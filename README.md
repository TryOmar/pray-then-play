# Pray Then Play

<div align="center">

![Pray Then Play Hero](marketing/banners/banner_github_hero.png)

### *Salah first. Gaming second. Stay on time. Play with peace of mind.*

[![Flutter Client](https://img.shields.io/badge/Flutter-Android%20%7C%20Windows%20%7C%20Web-02569B?style=for-the-badge&logo=flutter&logoColor=white)](app)
[![Discord](https://img.shields.io/badge/Discord-Join%20Community-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/mXbwVSAqq2)
[![Google Play](https://img.shields.io/badge/Google%20Play-Download-10B981?style=for-the-badge&logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=com.praythenplay.app)
[![Releases](https://img.shields.io/badge/GitHub-Releases-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/TryOmar/pray-then-play/releases)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](app/LICENSE)

</div>

---

## Monorepo Layout

Unified monorepo following the AmeerJoy Product Ecosystem Standard:

```text
pray-then-play/
├── app/                      # Cross-platform Flutter app (Android, Windows, Web, iOS, macOS, Linux)
├── website/                  # Zero-build static landing page, privacy.html & web simulator
├── discord/                  # Modular Discord server architect scripts & community bot
├── marketing/                # Brand logos, store banners, screenshots & asset generator
├── .github/workflows/        # Monorepo CI (analyze/test/syntax) & draft release builds
├── .gitignore
├── pray-then-play.code-workspace
└── README.md
```

| Directory | Description | Key Entry |
| :--- | :--- | :--- |
| [`app/`](app) | Flutter `2.0.2+4` client with Smart Queue Check, 4 Android widgets, 11 themes, 10 languages & Windows tray support | `app/pubspec.yaml` |
| [`website/`](website) | Static landing page, store-ready `privacy.html`, and live web companion | `website/index.html` |
| [`discord/`](discord) | Discord server architect scripts, onboarding, embeds & bot | `discord/package.json` |
| [`marketing/`](marketing) | Logos, game icons, Play Store screenshots & hero banners | `marketing/generate_store_assets.py` |

---

## Free, Private & Local-First

- **100% Free & Ad-Free:** No accounts, no subscriptions, no tracking SDKs.
- **Offline-First Privacy:** Prayer times, queue checks, habits, and preferences run locally on your device. See [`website/privacy.html`](website/privacy.html).
- **Downloads:** Install from [Google Play](https://play.google.com/store/apps/details?id=com.praythenplay.app) or grab Windows/Android binaries from [GitHub Releases](https://github.com/TryOmar/pray-then-play/releases).

---

## Contributing & Support

- **Ideas & Contributions:** Pull requests are welcome! Please **reach out on [Discord](https://discord.gg/mXbwVSAqq2) first** to align on scope before opening large PRs.
- **Support the Project:** Pray Then Play is kept free and actively maintained through community support on [Buy Me a Coffee](https://buymeacoffee.com/tryomar). Supporters receive the **Supporter** Discord role and optional listing on the supporters wall (added manually after donating).

---

## Quick Verification

```bash
# Flutter app
cd app
flutter pub get
flutter analyze --no-fatal-infos --no-fatal-warnings
flutter test

# Discord scripts
cd discord
npm ci
node --check src/config.js
```

---

## License

Licensed under the **MIT License** — see [`app/LICENSE`](app/LICENSE).
