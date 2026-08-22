# ⛩️ Master Discord Server Design Preferences & Blueprint

This document records the exact architectural standards, naming conventions, typography rules, role hierarchy guidelines, and agent workflow preferences established for Discord server creation and maintenance.

---

## 🛑 1. Agent Workflow & Execution Policy

1. **Explicit Approval Required Before Execution**:
   - The AI agent must **never** auto-proceed to execute implementation plans or run modifying commands without explicit permission.
   - Always present the implementation plan first, then **pause and wait** for the user to type `"start"`, `"proceed"`, or give explicit approval.
2. **Strict Modularity & Isolated Execution**:
   - Never generate or edit the server via one monolithic script.
   - Run only the specific, isolated script needed for a requested change (e.g. `node src/scripts/post-info.js` to update `#info` without touching other channels or roles).
   - Independent modular scripts:
     - `sync-roles.js`: Role hierarchy & permissions.
     - `sync-channels.js`: Categories, channels, and permission overwrites.
     - `post-rules.js`, `post-info.js`, `post-roles.js`, `post-reminders.js`: Individual channel embeds.
     - `inspect-server.js`: Live server layout inspector.

---

## 👑 2. Role Architecture & Hierarchy Rules

1. **STRICTLY NO EMOJIS in Role Names**:
   - Role names must use clean, professional text only.
   - Example: `Founder`, `Admin`, `Bot`, `Supporter`, `Member`, `Windows User`, `Valorant`, `Arabic`.
2. **Hoisted Administrative Tiers**:
   - Only hoist administrative and supporter tiers:
     - `Founder` (`#F59E0B` Amber Gold) — Administrator
     - `Admin` (`#10B981` Emerald) — Moderation & Management
     - `Bot` (`#06B6D4` Cyan) — Integrations
     - `Supporter` (`#8B5CF6` Royal Purple) — VIPs & Donators
     - `Member` (`#99AAB5` Slate) — Default verified member
3. **Self-Assignable Identity Categories**:
   - **Platforms**: `Windows User`, `Android User`, `Web User`
   - **Game Squads**: `Valorant`, `League of Legends`, `Counter-Strike 2`, `Fortnite`, `Minecraft`, `Rocket League`, `Dota 2`, `Overwatch 2`, `Chess`
   - **Languages / Regions**: `Arabic`, `English`, `French`, `German`, `Spanish`, `Turkish`, `Urdu`, `Indonesian`
   - **Notifications**: `App Releases & Updates`, `Announcements`, `Community Events`

---

## 📁 3. Category & Channel Naming Conventions & Ordering

1. **Single-Word, Crisp Channel Names**:
   - Prefer single-word or short names over long descriptive titles.
   - Examples: `#rules`, `#info`, `#roles`, `#reminders`, `#general`, `#feedback`, `#github`, `#staff`.
2. **Category Ordering in Protocol/Sanctuary**:
   - Standard channel sequence:
     1. `#info` *(1st channel at top!)*
     2. `#rules`
     3. `#announcements`
     4. `#reminders`
     5. `#roles` *(Last channel at bottom!)*
3. **No Double Slashes `//` in Categories**:
   - Category headers must use clean, single-concept titles with a leading theme icon.
   - Format: `ICON・CATEGORY_NAME` (e.g. `⛩️・SANCTUARY`, `🎮・COMMUNITY`, `⚡・DEVELOPMENT`, `🔊・VOICE`, `🔒・STAFF`).
4. **Consolidated Channels (Anti-Clutter)**:
   - Combine related topics into unified hubs (e.g. unified `#feedback` for feature ideas + bugs).
   - Eliminate unnecessary channels that dilute activity (e.g. remove separate media/highlight channels).
5. **Short Voice Channel Names**:
   - Keep voice channel names short and clean (e.g. `🔊・General`, `⚔️・Competitive`, `🕹️・Casual`, `👥・Duo Room`, `🌙・AFK`).

---

## 📜 4. Embed Typography & Formatting Standards

1. **Ultra-Minimalist & Scannable Content**:
   - Keep descriptions and cards short and punchy. Avoid dense multi-line paragraphs.
2. **2-Line Key/Value Format (Zero Line-Wrapping)**:
   - When presenting links or structured features, format with **Bold Key on Line 1** and **Link/Value on Line 2**, followed by a blank space (`\n\n`).
   - This prevents links and values from breaking awkwardly onto new lines on mobile and smaller desktop screens.
   - Example:
     ```markdown
     **💻 1. GitHub Repository**
     [Source Code & Contributions](https://github.com/TryOmar/pray-then-play)

     **🌐 2. Official Website**
     [GitHub Pages Portal](https://tryomar.github.io/pray-then-play-website/)

     **🚀 3. Web Application**
     [Online Simulator & Dashboard](https://tryomar.github.io/pray-then-play-website/app)

     **📦 4. Application Releases**
     [Download APK & Windows Setup](https://github.com/TryOmar/pray-then-play/releases)
     ```
3. **Modular 4-Card Architecture for `#info`**:
   - Complex informational channels (like `#info`) should be split into **4 distinct, focused sequential cards**:
     - **Card 1 (Hero Card)**: Banner image, brand mission & tagline (*"Salah first. Gaming second."*).
     - **Card 2 (Features Card)**: Clean 2-line feature highlights with spacing.
     - **Card 3 (Official Links & Releases Card)**: 2-line official links and releases.
     - **Card 4 (Support & Sponsorship Card)**: 2-line donation platforms + Action Buttons.
4. **Domain Handling**:
   - Do **not** use un-registered / un-configured custom domains. Always use the active GitHub Pages or repository links directly.
5. **Standard Project Link Order**:
   1. 💻 **GitHub Repository**
   2. 🌐 **Official Website** (`GitHub Pages Portal`)
   3. 🚀 **Web Application** (`GitHub Pages Web App`)
   4. 📦 **Releases (APK & Windows .exe)**
   5. ☕ **Support & Donations** (`Buy Me a Coffee`, `PayPal`, `GitHub Sponsors`)
6. **Interactive Action Button Rows**:
   - Row 1: Direct Project Links & Releases (`[💻 GitHub]`, `[🌐 Website]`, `[🚀 Web App]`, `[📦 Releases]`).
   - Row 2: Donations & Sponsorship (`[☕ Buy Me a Coffee]`, `[💳 PayPal]`, `[💖 GitHub Sponsor]`).

---

## 📌 5. Standard Server Blueprint Template

```
⛩️・SANCTUARY (Read-Only)
├── 1. #💎・info          -> 4 Modular Cards (Hero, Features, Links & Releases, Sponsorship)
├── 2. #📜・rules         -> Minimalist 4-Tenet Code of Conduct
├── 3. #📢・announcements -> Official Updates & Releases
├── 4. #🌙・reminders     -> Prophetic Hadith & Reflection
└── 5. #🎭・roles         -> 4 Step-by-Step Multi-Select Menus

🎮・COMMUNITY
├── #💬・general          -> Main Community Lounge
└── #💡・feedback         -> Unified Feature Suggestions & Bug Reports

⚡・DEVELOPMENT (Read-Only)
└── #💻・github           -> Automated Repository Webhooks

🔊・VOICE
├── 🔊・General
├── ⚔️・Competitive
├── 🕹️・Casual
├── 👥・Duo Room
└── 🌙・AFK

🔒・STAFF (Staff Only)
└── #🛡️・staff            -> Private Staff Coordination & Council Hub
```

---

*This document is dynamically maintained and updated whenever new design preferences or server rules are introduced.*