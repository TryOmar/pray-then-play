# 🕌 PRAY THEN PLAY — DISCORD COMMUNITY & SERVER ARCHITECT

Official Discord automation, community management, and instant server architect for **Pray Then Play**.

---

## ⚡ Quick Start

### 1. Setup Environment
```bash
npm install
cp .env.example .env
```
Fill in your credentials from the [Discord Developer Portal](https://discord.com/developers/applications).

### 2. 1-Click Server Architect (Vibe Build)
Run the automated architect to construct the full community structure:
```bash
npm run deploy-server
```
**This script automatically provisions:**
- **Roles Hierarchy**: `👑 Emir // Founder`, `🛡️ Council // Staff`, `🤖 Automations // Bots`, `💎 VIP Supporter`, `💻 PC Gamers`, `📱 Mobile Gamers`, `🏆 Salah Streak Keepers`, and game roles.
- **Categories & Channels**:
  - `📜 INFORMATION & WELCOME` (`#rules`, `#announcements`, `#official-links`)
  - `🎭 ROLE SELECTION` (`#get-roles` with interactive buttons)
  - `💬 PRAY THEN PLAY HUB` (`#general-chat`, `#support`, `#feature-requests`, `#bug-reports`)
  - `🎮 GAMER LFG & SQUADS` (`#lfg-competitive`, `#clips`)
  - `🔊 VOICE LOUNGES` (`Duo`, `Trio`, `5v5 Squad`)

### 3. Register Slash Commands
```bash
npm run deploy-commands
```

### 4. Start Bot Runner
```bash
npm start
```
