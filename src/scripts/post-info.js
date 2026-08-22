import { Client, GatewayIntentBits } from 'discord.js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createInfoEmbeds } from '../embeds/infoEmbed.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const assetsDir = path.resolve(__dirname, '../../assets');
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function postInfo(guild) {
  console.log('\n[Info] Deploying Multi-Card Info Embeds to #info...');

  const infoChannel = guild.channels.cache.find(
    (c) => c.isTextBased() && (c.name.includes('info') || c.name === 'info')
  );

  if (!infoChannel) {
    console.error(`Info channel not found in ${guild.name}`);
    return false;
  }

  try {
    const messages = await infoChannel.messages.fetch({ limit: 15 });
    for (const msg of messages.values()) {
      await msg.delete();
      await delay(200);
    }
  } catch (e) {}

  const { embeds, components } = createInfoEmbeds();

  const payload = {
    embeds,
    components,
    files: [
      { attachment: path.join(assetsDir, 'app_icon.png'), name: 'app_icon.png' },
      { attachment: path.join(assetsDir, 'banner_hero.png'), name: 'banner_hero.png' },
    ],
  };

  await infoChannel.send(payload);
  console.log(`[SUCCESS] Published Multi-Card Info Embeds with Action Buttons in #${infoChannel.name}`);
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
      await postInfo(guild);
      process.exit(0);
    } catch (err) {
      console.error('Error posting info:', err);
      process.exit(1);
    }
  });
  client.login(process.env.DISCORD_TOKEN);
}