import { Client, GatewayIntentBits } from 'discord.js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createDailyRemindersEmbed } from '../embeds/dailyRemindersEmbed.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const assetsDir = path.resolve(__dirname, '../../assets');
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function postReminders(guild) {
  console.log('\n[Reminders] Deploying Daily Reminders Embed to #daily-reminders...');

  const remindersChannel = guild.channels.cache.find(
    (c) => c.isTextBased() && (c.name.includes('daily-reminders') || c.name.includes('reminders'))
  );

  if (!remindersChannel) {
    console.error(`Reminders channel not found in ${guild.name}`);
    return false;
  }

  try {
    const messages = await remindersChannel.messages.fetch({ limit: 15 });
    for (const msg of messages.values()) {
      await msg.delete();
      await delay(200);
    }
  } catch (e) {}

  const payload = {
    embeds: [createDailyRemindersEmbed()],
    files: [
      { attachment: path.join(assetsDir, 'app_icon.png'), name: 'app_icon.png' },
      { attachment: path.join(assetsDir, 'banner_hero.png'), name: 'banner_hero.png' },
    ],
  };

  await remindersChannel.send(payload);
  console.log(`[SUCCESS] Published Daily Reminders Embed in #${remindersChannel.name}`);
  return true;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages] });
  client.once('ready', async () => {
    console.log(`[Client] Logged in as ${client.user.tag}`);
    const guild = client.guilds.cache.get(process.env.GUILD_ID);
    if (!guild) {
      console.error(`Guild not found: ${process.env.GUILD_ID}`);
      process.exit(1);
    }
    try {
      await postReminders(guild);
      process.exit(0);
    } catch (err) {
      console.error('Error posting reminders embed:', err);
      process.exit(1);
    }
  });
  client.login(process.env.DISCORD_TOKEN);
}