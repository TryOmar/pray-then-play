require('dotenv').config();
const { Client, GatewayIntentBits, PermissionsBitField, ChannelType, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const config = require('../config');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers]
});

client.once('ready', async () => {
  console.log(`[Architect] Logged in as ${client.user.tag}`);
  
  const guild = client.guilds.cache.get(process.env.GUILD_ID);
  if (!guild) {
    console.error('❌ Guild not found. Check GUILD_ID in .env');
    process.exit(1);
  }

  console.log(`🏗️ Provisioning Pray Then Play community in ${guild.name}...`);

  try {
    // 1. Create Roles
    console.log('👑 Creating Roles...');
    const rolesMap = {};
    const rolesToCreate = [
      { name: '👑 Emir // Founder', color: 0xF59E0B, hoist: true },
      { name: '🛡️ Council // Staff', color: 0x10B981, hoist: true },
      { name: '🤖 Automations // Bots', color: 0x06B6D4, hoist: true },
      { name: '💎 VIP Supporter', color: 0x8B5CF6, hoist: true },
      { name: '🏆 Salah Streak Keeper', color: 0x34D399, hoist: false },
      { name: '💻 PC Gamer', color: 0x38BDF8, hoist: false },
      { name: '📱 Mobile Gamer', color: 0x4ADE80, hoist: false },
      { name: '🌐 Web User', color: 0xFBBF24, hoist: false }
    ];

    for (const r of rolesToCreate) {
      let role = guild.roles.cache.find(x => x.name === r.name);
      if (!role) {
        role = await guild.roles.create({
          name: r.name,
          color: r.color,
          hoist: r.hoist,
          reason: 'Pray Then Play Server Architect'
        });
      }
      rolesMap[r.name] = role;
    }

    // 2. Create Categories & Channels
    console.log('📁 Creating Categories and Channels...');
    const categories = [
      {
        name: '📜 INFORMATION & WELCOME',
        channels: ['welcome-and-rules', 'announcements', 'official-links', 'get-roles']
      },
      {
        name: '💬 PRAY THEN PLAY HUB',
        channels: ['general-chat', 'setup-and-support', 'feature-requests', 'bug-reports']
      },
      {
        name: '🎮 GAMER LFG & SQUADS',
        channels: ['lfg-competitive', 'game-clips-and-setups']
      }
    ];

    for (const cat of categories) {
      let category = guild.channels.cache.find(c => c.name === cat.name && c.type === ChannelType.GuildCategory);
      if (!category) {
        category = await guild.channels.create({
          name: cat.name,
          type: ChannelType.GuildCategory
        });
      }

      for (const chName of cat.channels) {
        let channel = guild.channels.cache.find(c => c.name === chName && c.parentId === category.id);
        if (!channel) {
          channel = await guild.channels.create({
            name: chName,
            type: ChannelType.GuildText,
            parent: category.id
          });
        }
      }
    }

    console.log('✅ Server architecture deployed successfully!');
  } catch (err) {
    console.error('❌ Error provisioning server:', err);
  } finally {
    client.destroy();
  }
});

client.login(process.env.DISCORD_TOKEN);
