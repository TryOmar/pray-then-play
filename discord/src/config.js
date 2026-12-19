import dotenv from 'dotenv';
dotenv.config();

export const config = {
  // Authentication & Guild
  token: process.env.DISCORD_TOKEN || '',
  clientId: process.env.CLIENT_ID || '',
  guildId: process.env.GUILD_ID || '1540607614876913704',

  // Visual Styling & Colors
  colors: {
    primaryEmerald: '#10B981',
    deepEmerald: '#059669',
    darkObsidian: '#0B1020',
    goldAmber: '#F59E0B',
    royalPurple: '#8B5CF6',
    cyanAccent: '#06B6D4',
    dangerCrimson: '#F43F5E',
    slateMuted: '#94A3B8',
  },

  // Formatting Dividers
  symbols: {
    divider: '────────────────────────────────────────',
    subDivider: '┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄',
  },

  // Ecosystem Brand Data
  brand: {
    name: 'Pray Then Play',
    tagline: 'Salah first. Gaming second. Stay on time. Play with peace of mind.',
    description:
      'An offline-first spiritual ecosystem empowering Muslim gamers to balance competitive gaming with prayer discipline.',
    links: {
      githubApp: 'https://github.com/TryOmar/pray-then-play',
      website: 'https://tryomar.github.io/pray-then-play-website/',
      webApp: 'https://tryomar.github.io/pray-then-play-website/app',
      releases: 'https://github.com/TryOmar/pray-then-play/releases',
      buyMeACoffee: 'https://buymeacoffee.com/tryomar',
      paypal: 'https://paypal.me/OmarAbbas905',
      githubSponsors: 'https://github.com/sponsors/TryOmar',
    },
  },

  // Role Definitions (STRICTLY NO EMOJIS IN ROLE NAMES)
  roles: [
    // 1. Staff & Permissions
    {
      name: 'Founder',
      color: '#F59E0B',
      hoist: true,
      permissions: ['Administrator'],
      mentionable: true,
      key: 'founder',
    },
    {
      name: 'Admin',
      color: '#10B981',
      hoist: true,
      permissions: [
        'ManageMessages',
        'KickMembers',
        'BanMembers',
        'ModerateMembers',
        'ManageThreads',
        'ViewAuditLog',
      ],
      mentionable: true,
      key: 'admin',
    },
    {
      name: 'Bot',
      color: '#06B6D4',
      hoist: true,
      permissions: [
        'ManageChannels',
        'ManageRoles',
        'EmbedLinks',
        'AttachFiles',
        'ManageMessages',
      ],
      mentionable: false,
      key: 'bot',
    },
    {
      name: 'Supporter',
      color: '#8B5CF6',
      hoist: true,
      permissions: ['ChangeNickname', 'UseExternalEmojis', 'AttachFiles'],
      mentionable: false,
      key: 'supporter',
    },
    {
      name: 'Member',
      color: '#99AAB5',
      hoist: false,
      permissions: [],
      key: 'member',
    },

    // 2. App Platform Roles (Self-Assignable)
    { name: '─── PLATFORMS ───', color: '#2B2D31', hoist: false, isDivider: true, key: 'div_platforms' },
    { name: 'Windows User', color: '#38BDF8', hoist: false, key: 'role_windows' },
    { name: 'Android User', color: '#4ADE80', hoist: false, key: 'role_android' },
    { name: 'Web User', color: '#FBBF24', hoist: false, key: 'role_web' },

    // 3. Game Squads (Self-Assignable)
    { name: '─── GAMES ───', color: '#2B2D31', hoist: false, isDivider: true, key: 'div_games' },
    { name: 'Valorant', color: '#FD5E53', hoist: false, key: 'role_val' },
    { name: 'League of Legends', color: '#C89B3C', hoist: false, key: 'role_league' },
    { name: 'Counter-Strike 2', color: '#F472B6', hoist: false, key: 'role_cs2' },
    { name: 'Fortnite', color: '#A78BFA', hoist: false, key: 'role_fortnite' },
    { name: 'Minecraft', color: '#52B788', hoist: false, key: 'role_minecraft' },
    { name: 'Rocket League', color: '#38BDF8', hoist: false, key: 'role_rocketleague' },
    { name: 'Dota 2', color: '#E63946', hoist: false, key: 'role_dota2' },
    { name: 'Overwatch 2', color: '#F97316', hoist: false, key: 'role_overwatch2' },
    { name: 'Chess', color: '#E9C46A', hoist: false, key: 'role_chess' },

    // 4. Languages & Regions (Self-Assignable)
    { name: '─── LANGUAGES ───', color: '#2B2D31', hoist: false, isDivider: true, key: 'div_languages' },
    { name: 'Arabic', color: '#10B981', hoist: false, key: 'role_lang_ar' },
    { name: 'English', color: '#06B6D4', hoist: false, key: 'role_lang_en' },
    { name: 'French', color: '#3B82F6', hoist: false, key: 'role_lang_fr' },
    { name: 'German', color: '#EAB308', hoist: false, key: 'role_lang_de' },
    { name: 'Spanish', color: '#EF4444', hoist: false, key: 'role_lang_es' },
    { name: 'Turkish', color: '#DC2626', hoist: false, key: 'role_lang_tr' },
    { name: 'Urdu', color: '#059669', hoist: false, key: 'role_lang_ur' },
    { name: 'Indonesian', color: '#F43F5E', hoist: false, key: 'role_lang_id' },

    // 5. Notifications (Self-Assignable)
    { name: '─── NOTIFICATIONS ───', color: '#2B2D31', hoist: false, isDivider: true, key: 'div_notify' },
    { name: 'App Releases & Updates', color: '#10B981', hoist: false, key: 'role_notify_releases' },
    { name: 'Announcements', color: '#F59E0B', hoist: false, key: 'role_notify_announcements' },
    { name: 'Community Events', color: '#8B5CF6', hoist: false, key: 'role_notify_events' },
  ],

  // Categories & Channels Layout (info 1st, roles last!)
  categories: [
    {
      name: '⛩️・SANCTUARY',
      type: 'category',
      readOnly: true,
      channels: [
        {
          name: '💎・info',
          type: 'text',
          topic: 'About Pray Then Play, direct releases, official links, and donation tiers.',
          embedType: 'info',
        },
        {
          name: '📜・rules',
          type: 'text',
          topic: 'Server guidelines and Islamic gamer code of conduct.',
          embedType: 'rules',
        },
        {
          name: '📢・announcements',
          type: 'text',
          topic: 'Official Pray Then Play announcements, releases, and milestones.',
        },
        {
          name: '🌙・reminders',
          type: 'text',
          topic: 'Daily reflections, hadith, and Islamic motivation for gamers.',
          embedType: 'reminders',
        },
        {
          name: '🎭・roles',
          type: 'text',
          topic: 'Select your app platform, game squads, language, and notification alerts.',
          embedType: 'roles',
        },
      ],
    },
    {
      name: '🎮・COMMUNITY',
      type: 'category',
      readOnly: false,
      channels: [
        {
          name: '💬・general',
          type: 'text',
          topic: 'Main community lounge for gaming, tech, reflections, and casual discussions.',
        },
        {
          name: '💡・feedback',
          type: 'text',
          topic: 'Submit app feature requests, feedback, ideas, and report bugs.',
        },
      ],
    },
    {
      name: '⚡・DEVELOPMENT',
      type: 'category',
      readOnly: true,
      channels: [
        {
          name: '💻・github',
          type: 'text',
          topic: 'Automated GitHub feed for Pray Then Play app and website repositories.',
        },
      ],
    },
    {
      name: '🔊・VOICE',
      type: 'category',
      readOnly: false,
      channels: [
        { name: '🔊・General', type: 'voice', userLimit: 0 },
        { name: '⚔️・Competitive', type: 'voice', userLimit: 0 },
        { name: '🕹️・Casual', type: 'voice', userLimit: 0 },
        { name: '👥・Duo Room', type: 'voice', userLimit: 2 },
        { name: '🌙・AFK', type: 'voice', userLimit: 0 },
      ],
    },
    {
      name: '🔒・STAFF',
      type: 'category',
      readOnly: false,
      staffOnly: true,
      channels: [
        {
          name: '🛡️・staff',
          type: 'text',
          topic: 'Private staff coordination and moderation hub.',
        },
      ],
    },
  ],
};