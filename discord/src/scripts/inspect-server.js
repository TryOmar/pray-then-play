import { Client, GatewayIntentBits, ChannelType } from 'discord.js';
import dotenv from 'dotenv';
dotenv.config();

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once('ready', async () => {
  const guildId = process.env.GUILD_ID;
  const guild = client.guilds.cache.get(guildId);

  if (!guild) {
    console.error(`❌ Could not find Guild with ID: ${guildId}`);
    process.exit(1);
  }

  console.log(`\n=======================================================`);
  console.log(`⟕ SERVER INSPECTION: ${guild.name} (ID: ${guild.id})`);
  console.log(`=======================================================\n`);

  console.log(`Щ ROLES (${guild.roles.cache.size}):`);
  const sortedRoles = [...guild.roles.cache.values()].sort((a, b) => b.position - a.position);
  for (const role of sortedRoles) {
    console.log(`  - [Pos ${role.position}] ${role.name} (${role.hexColor}) ${role.hoist ? '[HOISTED]' : ''}`);
  }

  console.log(`\n\x1b[36m📍 CATEGORIES &_ CHANNELS:\x1b[0m`);
  const categories = guild.channels.cache.filter((c) => c.type === ChannelType.GuildCategory);
  
  for (const cat of categories.values()) {
    console.log(`\n📍 ${cat.name} (ID: ${cat.id})`);
    const children = guild.channels.cache.filter((c) => c.parentId === cat.id);
    for (const ch of children.values()) {
      const typeStr = ch.type === ChannelType.GuildVoice ? 'VOICE' : 'TEXT';
      console.log(`  ⊔₀[${typeStr}] #${ch.name} (ID: ${ch.id})`);
    }
  }

  console.log(`\n =======================================================\n`);
  process.exit(0);
});

client.login(process.env.DISCORD_TOKEN).catch((err) => {
  console.error('Login error:', err);
  process.exit(1);
});