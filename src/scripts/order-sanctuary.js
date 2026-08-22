import { Client, GatewayIntentBits } from 'discord.js';
import dotenv from 'dotenv';
import { config } from '../config.js';

dotenv.config();

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once('ready', async () => {
  const guild = client.guilds.cache.get(process.env.GUILD_ID);
  if (!guild) process.exit(1);

  const sanctuaryCat = guild.channels.cache.find(c => c.name === '⛩️・SANCTUARY');
  if (sanctuaryCat) {
    const infoCh = guild.channels.cache.find(c => c.name === '💎・info' && c.parentId === sanctuaryCat.id);
    const rulesCh = guild.channels.cache.find(c => c.name === '📜・rules' && c.parentId === sanctuaryCat.id);
    const annCh = guild.channels.cache.find(c => c.name === '📢・announcements' && c.parentId === sanctuaryCat.id);
    const remCh = guild.channels.cache.find(c => c.name === '🌙・reminders' && c.parentId === sanctuaryCat.id);
    const rolesCh = guild.channels.cache.find(c => c.name === '🎭・roles' && c.parentId === sanctuaryCat.id);

    const updates = [];
    if (infoCh) updates.push({ channel: infoCh.id, position: 0 });
    if (rulesCh) updates.push({ channel: rulesCh.id, position: 1 });
    if (annCh) updates.push({ channel: annCh.id, position: 2 });
    if (remCh) updates.push({ channel: remCh.id, position: 3 });
    if (rolesCh) updates.push({ channel: rolesCh.id, position: 4 });

    if (updates.length > 0) {
      await guild.channels.setPositions(updates);
      console.log('✅ Channels in ⛩️・SANCTUARY ordered successfully: #info -> #rules -> #announcements -> #reminders -> #roles');
    }
  }
  process.exit(0);
});

client.login(process.env.DISCORD_TOKEN);