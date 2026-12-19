import { Client, GatewayIntentBits } from 'discord.js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRulesEmbed } from '../embeds/rulesEmbed.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const assetsDir = path.resolve(__dirname, '../../assets');
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function postRules(guild) {
  console.log('\n[Rules] Deploying Rules Embed to #rules...');

  const rulesChannel = guild.channels.cache.find(
    (c) => c.isTextBased() && (c.name.includes('rules') || c.name === 'rules')
  );

  if (!rulesChannel) {
    console.error(`Rules channel not found in ${guild.name}`);
    return false;
  }

  try {
    const messages = await rulesChannel.messages.fetch({ limit: 10 });
    for (const msg of messages.values()) {
      await msg.delete();
      await delay(200);
    }
  } catch (e) {}

  const embed = createRulesEmbed(guild);

  const payload = {
    embeds: [embed],
    files: [
      { attachment: path.join(assetsDir, 'app_icon.png'), name: 'app_icon.png' },
      { attachment: path.join(assetsDir, 'banner_hero.png'), name: 'banner_hero.png' },
    ],
  };

  await rulesChannel.send(payload);
  console.log(`[SUCCESS] Published Rules Embed with Live Channel Mentions in #${rulesChannel.name}`);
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
      await postRules(guild);
      process.exit(0);
    } catch (err) {
      console.error('Error posting rules:', err);
      process.exit(1);
    }
  });
  client.login(process.env.DISCORD_TOKEN);
}