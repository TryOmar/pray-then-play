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
     - `sync-onboarding.js`: Programmatic Community Onboarding, Question Prompts & Auto-Roles.
     - `sync-welcome-screen.js`: Programmatic Welcome Screen & To-Do channels.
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
3. **Native Auto-Member Role Pattern**:
   - Attach the **`Member`** role to all options in Question 1 (Platforms - Pre-Join Required) of Discord Onboarding.
   - Because answering Question 1 is mandatory to join, 100% of new members automatically receive the `Member` role instantly with zero 24/7 bot hosting required.
4. **Self-Assignable Identity Categories**:
   - **Platforms**: `Windows User`, `Android User`, `Web User`
   - **Game Squads**: `Valorant`, `League of Legends`, `Counter-Strike 2`, `Fortnite`, `Minecraft`, `Rocket League`, `Dota 2`, `Overwatch 2`, `Chess`
   - **Languages / Regions**: `Arabic`, `English`, `French`, `German`, `Spanish`, `Turkish`, `Urdu`, `Indonesian`
   - **Notifications**: `App Releases & Updates`, `Announcements`, `Community Events`

---

## 🚀 3. Discord Community Onboarding & Server Guide Standards

1. **Programmatic API Provisioning**:
   - Discord's native onboarding is configured automatically via `npm run sync:onboarding` (`PUT /guilds/{id}/onboarding`).
   - Welcome screen is configured via `npm run sync:welcome` (`PATCH /guilds/{guildId}/welcome-screen`).
2. **Default Channels (7 Public Channels)**:
   - `#💎・info`, `#📜・rules`, `#📢・announcements`, `#🌙・reminders`, `#💬・general`, `#💡・feedback`, `#💻・github`.
3. **4-Step Pre-Join Onboarding Sequence (`in_onboarding: true`)**:
   - **Step 1 (Platforms & Auto-Member)**: Pre-join, Required (`[Windows User, Member]`, `[Android User, Member]`, `[Web User, Member]`).
   - **Step 2 (Games)**: Pre-join, Optional (All 9 game squads with visual icons).
   - **Step 3 (Languages)**: Pre-join, Optional (All 8 language communities with visual icons).
   - **Step 4 (Notifications)**: Pre-join, Optional (`App Releases & Updates`, `Announcements`, `Community Events` with visual icons).
   *(All 4 questions also remain accessible in the "Channels & Roles" page for post-join editing)*
4. **Server Guide Standards**:
   - **Welcome Sign Message**:
     > *“Assalamu Alaikum! Welcome to Pray Then Play. Salah first. Gaming second. Follow the tasks below to get started!”*
   - **4 Simple Action Tasks**:
     1. `Read the Rules` → `#📜・rules`
     2. `Explore the App` → `#💎・info`
     3. `Pick your Roles` → `#🎭・roles`
     4. `Say Salam in General` → `#💬・general`
   - **Resource Pages**: Read-only channels added to Server Guide resources (`#info`, `#rules`, `#announcements`, `#reminders`, `#github`, `#roles`).

---

## 📁 4. Category & Channel Naming Conventions & Ordering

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

## 📜 5. Embed Typography & Formatting Standards

1. **⚠️ CRITICAL: CHANNEL MENTIONS IN EMBED TEXT**:
   - **ALWAYS resolve and inject the real numeric Discord Channel ID: `<#CHANNEL_ID>`** (e.g. `<#1540619706380189727>`).
   - **NEVER** write channel names inside mention brackets like `<#feedback>` or `<#feedback-and-bugs>` because Discord will not resolve them and they will display as broken, unclickable raw text.
2. **Ultra-Minimalist & Scannable Content**:
   - Keep descriptions and cards short, punchy, and summarized. Avoid dense multi-line paragraphs.
3. **2-Line Key/Value Format (Zero Line-Wrapping)**:
   - When presenting links or structured features, format with **Bold Key on Line 1** and **Link/Value on Line 2**, followed by a blank space (`\n\n`).
   - This prevents links and values from breaking awkwardly onto new lines on mobile and smaller desktop screens.
4. **Modular 4-Card Architecture for `#info`**:
   - Split complex informational channels (like `#info`) into **4 distinct, focused sequential cards**:
     - **Card 1 (Hero Card)**: Banner image, brand mission & tagline (*"Salah first. Gaming second."*).
     - **Card 2 (Features Card)**: Clean 2-line feature highlights with spacing.
     - **Card 3 (Official Links & Releases Card)**: 2-line official links and releases.
     - **Card 4 (Support & Sponsorship Card)**: 2-line donation platforms + Action Buttons.
5. **Domain Handling**:
   - Do **not** use un-registered / un-configured custom domains. Always use the active GitHub Pages or repository links directly.
6. **Standard Project Link Order**:
   1. 💻 **GitHub Repository**
   2. 🌐 **Official Website** (`GitHub Pages Portal`)
   3. 🚀 **Web Application** (`GitHub Pages Web App`)
   4. 📦 **Releases (APK & Windows .exe)**
   5. ☕ **Support & Donations** (`Buy Me a Coffee`, `PayPal`, `GitHub Sponsors`)
7. **Interactive Action Button Rows**:
   - Row 1: Direct Project Links & Releases (`[💻 GitHub]`, `[🌐 Website]`, `[🚀 Web App]`, `[📦 Releases]`).
   - Row 2: Donations & Sponsorship (`[☕ Buy Me a Coffee]`, `[💳 PayPal]`, `[💖 GitHub Sponsor]`).

---

## 📌 6. Standard Server Blueprint Template

```
⛩️・SANCTUARY (Read-Only)
├── 1. #💎・info          -> 4 Modular Cards (Hero, Features, Links & Releases, Sponsorship)
├── 2. #📜・rules         -> Minimalist 4-Tenet Code of Conduct (Live <#CHANNEL_ID> mentions)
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