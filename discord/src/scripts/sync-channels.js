import {
  Client,
  GatewayIntentBits,
  ChannelType,
  PermissionFlagsBits,
} from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { config } from '../config.js';

dotenv.config();

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function syncChannels(guild) {
  console.log('\n======================================================');
  console.log(`[CHANNELS] Syncing layout for: ${guild.name} (${guild.id})`);
  console.log('======================================================\n');

  let categoriesCreated = 0;
  let channelsCreated = 0;
  let channelsCleaned = 0;

  const founderRole = guild.roles.cache.find((r) => r.name === 'Founder');
  const adminRole = guild.roles.cache.find((r) => r.name === 'Admin');

  // 1. Clean obsolete categories / channels
  console.log('[1/2] Checking for obsolete channels...');
  const targetCategoryNames = config.categories.map((c) => c.name.toLowerCase());
  const targetChannelNames = config.categories.flatMap((c) =>
    c.channels.map((ch) => ch.name.toLowerCase())
  );

  for (const channel of guild.channels.cache.values()) {
    const isCategory = channel.type === ChannelType.GuildCategory;
    const nameLower = channel.name.toLowerCase();

    if (isCategory) {
      if (!targetCategoryNames.includes(nameLower)) {
        try {
          console.log(`  - Removing obsolete category: "${channel.name}"`);
          await channel.delete('Streamlining categories');
          channelsCleaned++;
          await delay(300);
        } catch (e) {}
      }
    } else {
      if (!targetChannelNames.includes(nameLower)) {
        try {
          console.log(`  - Removing obsolete channel: "#${channel.name}"`);
          await channel.delete('Streamlining channels');
          channelsCleaned++;
          await delay(300);
        } catch (e) {}
      }
    }
  }

  // 2. Create / Verify Categories and Channels
  console.log('\n[2/2] Building Category & Channel Layout...');

  for (const catDef of config.categories) {
    let category = guild.channels.cache.find(
      (c) =>
        c.type === ChannelType.GuildCategory &&
        c.name.toLowerCase() === catDef.name.toLowerCase()
    );

    const categoryOverwrites = [];

    if (catDef.staffOnly) {
      categoryOverwrites.push({
        id: guild.roles.everyone.id,
        deny: [PermissionFlagsBits.ViewChannel],
      });
      if (founderRole) {
        categoryOverwrites.push({
          id: founderRole.id,
          allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages],
        });
      }
      if (adminRole) {
        categoryOverwrites.push({
          id: adminRole.id,
          allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages],
        });
      }
    } else if (catDef.readOnly) {
      categoryOverwrites.push({
        id: guild.roles.everyone.id,
        allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.ReadMessageHistory],
        deny: [
          PermissionFlagsBits.SendMessages,
          PermissionFlagsBits.AddReactions,
          PermissionFlagsBits.CreatePublicThreads,
          PermissionFlagsBits.CreatePrivateThreads,
        ],
      });
      if (founderRole) {
        categoryOverwrites.push({
          id: founderRole.id,
          allow: [PermissionFlagsBits.SendMessages, PermissionFlagsBits.EmbedLinks, PermissionFlagsBits.AttachFiles],
        });
      }
    }

    if (!category) {
      try {
        category = await guild.channels.create({
          name: catDef.name,
          type: ChannelType.GuildCategory,
          permissionOverwrites: categoryOverwrites,
          reason: 'Pray Then Play Server Deployment',
        });
        console.log(`\n📁 Created Category: "${catDef.name}"`);
        categoriesCreated++;
        await delay(400);
      } catch (err) {
        console.error(`Failed to create category "${catDef.name}":`, err.message);
        continue;
      }
    } else {
      console.log(`\n📁 Category Exists: "${catDef.name}"`);
      try {
        await category.permissionOverwrites.set(categoryOverwrites);
      } catch (e) {}
    }

    let channelPos = 0;
    for (const chDef of catDef.channels) {
      const isVoice = chDef.type === 'voice';
      const channelType = isVoice ? ChannelType.GuildVoice : ChannelType.GuildText;

      let channel = guild.channels.cache.find(
        (c) =>
          c.parentId === category.id &&
          c.name.toLowerCase() === chDef.name.toLowerCase()
      );

      if (!channel) {
        try {
          channel = await guild.channels.create({
            name: chDef.name,
            type: channelType,
            parent: category.id,
            position: channelPos,
            topic: chDef.topic || undefined,
            userLimit: chDef.userLimit || undefined,
            permissionOverwrites: categoryOverwrites,
            reason: 'Pray Then Play Server Deployment',
          });
          console.log(`  + [${isVoice ? 'VOICE' : 'TEXT'}] Created: #${chDef.name} (Pos ${channelPos})`);
          channelsCreated++;
          await delay(400);
        } catch (err) {
          console.error(`  - Failed to create channel "${chDef.name}":`, err.message);
          continue;
        }
      } else {
        console.log(`  * Channel Exists: #${chDef.name} -> Setting Position ${channelPos}`);
        try {
          await channel.edit({
            position: channelPos,
            topic: chDef.topic || undefined,
            userLimit: chDef.userLimit || undefined,
          });
        } catch (e) {}
      }
      channelPos++;
    }
  }

  console.log(`\n[SUCCESS] Category & Channel Sync Complete! Created: ${categoriesCreated} Categories, ${channelsCreated} Channels, Cleaned: ${channelsCleaned}\n`);
  return { categoriesCreated, channelsCreated, channelsCleaned };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const client = new Client({ intents: [GatewayIntentBits.Guilds] });

  client.once('ready', async () => {
    console.log(`[Client] Logged in as ${client.user.tag}`);
    const guild = client.guilds.cache.get(process.env.GUILD_ID);
    if (!guild) {
      console.error(`Could not find Guild ID: ${process.env.GUILD_ID}`);
      process.exit(1);
    }

    try {
      await syncChannels(guild);
      process.exit(0);
    } catch (err) {
      console.error('Error during channel sync:', err);
      process.exit(1);
    }
  });

  client.login(process.env.DISCORD_TOKEN);
}