import { Client, GatewayIntentBits } from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { syncRoles } from './sync-roles.js';
import { syncChannels } from './sync-channels.js';
import { postRules } from './post-rules.js';
import { postInfo } from './post-info.js';
import { postRoles } from './post-roles.js';
import { postReminders } from './post-reminders.js';

dotenv.config();

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function deployAll(guild) {
  console.log('\n======================================================');
  console.log('PRAY THEN PLAY — MASTER DISCORD SERVER DEPLOYMENT');
  console.log(`Target Guild: ${guild.name} (${guild.id})`);
  console.log('======================================================\n');

  // STEP 1: SYNC ROLES
  console.log('[1/4] 1. SYNCING ROLES (NO EMOJIS)...');
  await syncRoles(guild);
  await delay(1000);

  // STEP 2: SYNC CATEGORIES & CHANNELS
  console.log('\n[2/4] 2. SYNCING CATEGORIES & CHANNELS...');
  await syncChannels(guild);
  await delay(1000);

  // STEP 3: PUBLISH RICH EMBEDS IN INFORMATION CHANNELS
  console.log('\n[3/4] 3. PUBLISHING RICH BRAND EMBEDS...');
  await postRules(guild);
  await delay(500);
  await postInfo(guild);
  await delay(500);
  await postRoles(guild);
  await delay(500);
  await postReminders(guild);

  console.log('\n======================================================');
  console.log('🎉 PRAY THEN PLAY SERVER ARCHITECTURE DEPLOYED SUCCESSFULLY! 🎉');
  console.log('======================================================\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
  });

  client.once('ready', async () => {
    console.log(`[Client] Logged in as ${client.user.tag}`);
    const guild = client.guilds.cache.get(process.env.GUILD_ID);
    if (!guild) {
      console.error(`Could not find Guild ID: ${process.env.GUILD_ID}`);
      process.exit(1);
    }
    try {
      await deployAll(guild);
      process.exit(0);
    } catch (err) {
      console.error('Fatal error during deployment:', err);
      process.exit(1);
    }
  });

  client.login(process.env.DISCORD_TOKEN);
}