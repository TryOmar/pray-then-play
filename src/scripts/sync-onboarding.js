import { Client, GatewayIntentBits, REST, Routes, SnowflakeUtil } from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config();

export async function syncOnboarding(client, guild) {
  console.log('\n======================================================');
  console.log(`[ONBOARDING] Configuring Community Onboarding for: ${guild.name} (${guild.id})`);
  console.log('======================================================\n');

  // 1. Fetch live guild features
  await guild.fetch();
  const hasCommunity = guild.features.includes('COMMUNITY');
  console.log(`[Status] Community Feature Enabled: ${hasCommunity ? 'YES' : 'NO'}`);

  // 2. Resolve default public channels
  const targetChannelNames = [
    '💎・info',
    '📜・rules',
    '📢・announcements',
    '🌙・reminders',
    '💬・general',
    '💡・feedback',
    '💻・github',
  ];

  const defaultChannelIds = [];
  for (const name of targetChannelNames) {
    const ch = guild.channels.cache.find(
      (c) => c.name.toLowerCase() === name.toLowerCase()
    );
    if (ch) {
      defaultChannelIds.push(ch.id);
      console.log(`  + Default Channel: #${ch.name} (${ch.id})`);
    }
  }

  // 3. Helper to resolve role IDs
  const getRoleId = (roleName) => {
    const role = guild.roles.cache.find(
      (r) => r.name.toLowerCase() === roleName.toLowerCase()
    );
    return role ? role.id : null;
  };

  const memberRoleId = getRoleId('Member');
  console.log(`  + Auto-Role: Member (${memberRoleId})`);

  // 4. Build 4 Pre-Join Onboarding Prompts (all in_onboarding: true)
  const prompts = [
    // Prompt 1: Platforms (Pre-Join, Required -> Auto-assigns Platform + Member role)
    {
      id: SnowflakeUtil.generate().toString(),
      title: 'What platform do you use Pray Then Play on?',
      single_select: false,
      required: true,
      in_onboarding: true,
      type: 0,
      options: [
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Windows Desktop',
          description: 'Uses the Windows desktop application',
          emoji_name: '🪟',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Windows User'), memberRoleId].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Android App & Widgets',
          description: 'Uses the Android APK and home widgets',
          emoji_name: '📱',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Android User'), memberRoleId].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Web Browser',
          description: 'Uses the Web App & Online Simulator',
          emoji_name: '🌐',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Web User'), memberRoleId].filter(Boolean),
          channel_ids: [],
        },
      ],
    },

    // Prompt 2: Games (Pre-Join, Optional)
    {
      id: SnowflakeUtil.generate().toString(),
      title: 'What games do you play the most?',
      single_select: false,
      required: false,
      in_onboarding: true,
      type: 0,
      options: [
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Valorant',
          description: 'Tactical 5v5 FPS',
          emoji_name: '🎯',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Valorant')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'League of Legends',
          description: 'MOBA competitive matches',
          emoji_name: '⚔️',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('League of Legends')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Counter-Strike 2',
          description: 'CS2 competitive matches',
          emoji_name: '💣',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Counter-Strike 2')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Fortnite',
          description: 'Battle Royale & creative modes',
          emoji_name: '🪂',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Fortnite')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Minecraft',
          description: 'Survival & creative servers',
          emoji_name: '⛏️',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Minecraft')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Rocket League',
          description: 'Soccar aerial warfare',
          emoji_name: '⚽',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Rocket League')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Dota 2',
          description: 'Strategy & team warfare',
          emoji_name: '🛡️',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Dota 2')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Overwatch 2',
          description: 'Hero team shooter',
          emoji_name: '🔥',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Overwatch 2')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Chess',
          description: 'Tactical chess matches',
          emoji_name: '♟️',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Chess')].filter(Boolean),
          channel_ids: [],
        },
      ],
    },

    // Prompt 3: Language Communities (Pre-Join, Optional)
    {
      id: SnowflakeUtil.generate().toString(),
      title: 'Which language community would you like to join?',
      single_select: false,
      required: false,
      in_onboarding: true,
      type: 0,
      options: [
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Arabic (العربية)',
          description: 'Arabic language community',
          emoji_name: '🌙',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Arabic')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'English',
          description: 'English language community',
          emoji_name: '🌍',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('English')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'French (Français)',
          description: 'French language community',
          emoji_name: '🇫🇷',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('French')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'German (Deutsch)',
          description: 'German language community',
          emoji_name: '🇩🇪',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('German')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Spanish (Español)',
          description: 'Spanish language community',
          emoji_name: '🇪🇸',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Spanish')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Turkish (Türkçe)',
          description: 'Turkish language community',
          emoji_name: '🇹🇷',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Turkish')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Urdu (اردو)',
          description: 'Urdu language community',
          emoji_name: '🇵🇰',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Urdu')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Indonesian (Bahasa Indonesia)',
          description: 'Indonesian language community',
          emoji_name: '🇮🇩',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Indonesian')].filter(Boolean),
          channel_ids: [],
        },
      ],
    },

    // Prompt 4: Notifications (Pre-Join, Optional)
    {
      id: SnowflakeUtil.generate().toString(),
      title: 'Which notification alerts do you want to receive?',
      single_select: false,
      required: false,
      in_onboarding: true,
      type: 0,
      options: [
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'App Releases & Updates',
          description: 'Alerts when new Windows, APK, or Web versions drop',
          emoji_name: '🚀',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('App Releases & Updates')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Announcements & Milestones',
          description: 'Major ecosystem announcements & milestone news',
          emoji_name: '📢',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Announcements')].filter(Boolean),
          channel_ids: [],
        },
        {
          id: SnowflakeUtil.generate().toString(),
          title: 'Community Events',
          description: 'Tournaments, community nights & Q&As',
          emoji_name: '🎉',
          emoji_id: null,
          emoji_animated: false,
          role_ids: [getRoleId('Community Events')].filter(Boolean),
          channel_ids: [],
        },
      ],
    },
  ];

  console.log('\n[Onboarding] Pushing 4 Pre-Join Prompts to Discord API...');

  const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

  try {
    const payload = {
      prompts,
      default_channel_ids: defaultChannelIds,
      enabled: true,
      mode: 0,
    };

    const response = await rest.put(Routes.guildOnboarding(guild.id), {
      body: payload,
    });

    console.log('\n======================================================');
    console.log('🎉 [SUCCESS] 4-Step Pre-Join Onboarding is LIVE!');
    console.log('======================================================');
    console.log(`- Status: ${response.enabled ? 'ENABLED' : 'CONFIGURED'}`);
    console.log(`- Pre-Join Prompts: ${response.prompts?.filter(p => p.in_onboarding).length}/4`);
    console.log(`- Default Channels: ${response.default_channel_ids?.length}`);
    return true;
  } catch (error) {
    console.error('\n[API Error] Could not update onboarding:');
    console.error(JSON.stringify(error.rawError || error.message, null, 2));
    return false;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const client = new Client({
    intents: [GatewayIntentBits.Guilds],
  });

  client.once('ready', async () => {
    console.log(`[Client] Logged in as ${client.user.tag}`);
    const guild = client.guilds.cache.get(process.env.GUILD_ID);
    if (!guild) {
      console.error(`Guild not found: ${process.env.GUILD_ID}`);
      process.exit(1);
    }
    try {
      await syncOnboarding(client, guild);
      process.exit(0);
    } catch (err) {
      console.error('Error during onboarding sync:', err);
      process.exit(1);
    }
  });

  client.login(process.env.DISCORD_TOKEN);
}