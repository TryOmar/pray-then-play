import { Client, GatewayIntentBits, REST, Routes } from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config();

export async function syncWelcomeScreen(client, guild) {
  console.log('\n======================================================');
  console.log(`[WELCOME] Configuring Welcome Screen for: ${guild.name} (${guild.id})`);
  console.log('======================================================\n');

  const infoCh = guild.channels.cache.find((c) => c.name === '💎・info');
  const rulesCh = guild.channels.cache.find((c) => c.name === '📜・rules');
  const rolesCh = guild.channels.cache.find((c) => c.name === '🎭・roles');
  const generalCh = guild.channels.cache.find((c) => c.name === '💬・general');

  const welcomeChannels = [];

  if (rulesCh) {
    welcomeChannels.push({
      channel_id: rulesCh.id,
      description: 'Read the Rules',
      emoji_name: '📜',
    });
    console.log(`  + Task 1: Read the Rules -> #${rulesCh.name}`);
  }

  if (infoCh) {
    welcomeChannels.push({
      channel_id: infoCh.id,
      description: 'Explore the App',
      emoji_name: '💎',
    });
    console.log(`  + Task 2: Explore the App -> #${infoCh.name}`);
  }

  if (rolesCh) {
    welcomeChannels.push({
      channel_id: rolesCh.id,
      description: 'Pick your Roles',
      emoji_name: '🎭',
    });
    console.log(`  + Task 3: Pick your Roles -> #${rolesCh.name}`);
  }

  if (generalCh) {
    welcomeChannels.push({
      channel_id: generalCh.id,
      description: 'Say Salam in General',
      emoji_name: '💬',
    });
    console.log(`  + Task 4: Say Salam in General -> #${generalCh.name}`);
  }

  const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

  try {
    const payload = {
      enabled: true,
      description: 'Assalamu Alaikum! Welcome to Pray Then Play. Salah first. Gaming second. Follow the tasks below to get started!',
      welcome_channels: welcomeChannels,
    };

    const response = await rest.patch(Routes.guildWelcomeScreen(guild.id), {
      body: payload,
    });

    console.log('\n======================================================');
    console.log('🎉 [SUCCESS] Welcome Screen Successfully Synchronized!');
    console.log('======================================================');
    console.log(`- Description: "${response.description}"`);
    console.log(`- Welcome Channels: ${response.welcome_channels?.length}`);
    return true;
  } catch (error) {
    console.error('\n[API Error] Could not update welcome screen:');
    console.error(error.rawError || error.message);
    return false;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const client = new Client({ intents: [GatewayIntentBits.Guilds] });

  client.once('ready', async () => {
    console.log(`[Client] Logged in as ${client.user.tag}`);
    const guild = client.guilds.cache.get(process.env.GUILD_ID);
    if (!guild) {
      console.error(`Guild not found: ${process.env.GUILD_ID}`);
      process.exit(1);
    }
    try {
      await syncWelcomeScreen(client, guild);
      process.exit(0);
    } catch (err) {
      console.error('Error during welcome screen sync:', err);
      process.exit(1);
    }
  });

  client.login(process.env.DISCORD_TOKEN);
}