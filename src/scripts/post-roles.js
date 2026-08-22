import { Client, GatewayIntentBits } from 'discord.js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRolesEmbed } from '../embeds/rolesEmbed.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const assetsDir = path.resolve(__dirname, '../../assets');
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function postRoles(guild) {
  console.log('\n[Roles] Deploying Roles Embed & 4 Select Menus to #roles...');

  const rolesChannel = guild.channels.cache.find(
    (c) => c.isTextBased() && (c.name.includes('roles') || c.name === 'roles')
  );

  if (!rolesChannel) {
    console.error(`Roles channel not found in ${guild.name}`);
    return false;
  }

  try {
    const messages = await rolesChannel.messages.fetch({ limit: 15 });
    for (const msg of messages.values()) {
      await msg.delete();
      await delay(200);
    }
  } catch (e) {}

  const { embed, components } = createRolesEmbed();

  const payload = {
    embeds: [embed],
    components,
    files: [
      { attachment: path.join(assetsDir, 'app_icon.png'), name: 'app_icon.png' },
      { attachment: path.join(assetsDir, 'banner_hero.png'), name: 'banner_hero.png' },
    ],
  };

  await rolesChannel.send(payload);
  console.log(`[SUCCESS] Published Roles Embed with Select Menus in #${rolesChannel.name}`);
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
      await postRoles(guild);
      process.exit(0);
    } catch (err) {
      console.error('Error posting roles embed:', err);
      process.exit(1);
    }
  });
  client.login(process.env.DISCORD_TOKEN);
}