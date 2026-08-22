import { EmbedBuilder } from 'discord.js';
import { config } from '../config.js';

export function createRulesEmbed(guild) {
  let infoMention = '#info';
  let generalMention = '#general';
  let feedbackMention = '#feedback';

  if (guild) {
    const infoCh = guild.channels.cache.find((c) => c.name.includes('info') || c.name === 'info');
    const genCh = guild.channels.cache.find((c) => c.name.includes('general') || c.name === 'general');
    const feedCh = guild.channels.cache.find((c) => c.name.includes('feedback') || c.name === 'feedback');

    if (infoCh) infoMention = `<#${infoCh.id}>`;
    if (genCh) generalMention = `<#${genCh.id}>`;
    if (feedCh) feedbackMention = `<#${feedCh.id}>`;
  }

  const embed = new EmbedBuilder()
    .setColor(config.colors.primaryEmerald)
    .setAuthor({
      name: 'PRAY THEN PLAY • SANCTUARY GUIDELINES',
      iconURL: 'attachment://app_icon.png',
    })
    .setTitle('📜 Server Rules & Code of Conduct')
    .setDescription(
      '> **“Salah first. Gaming second. Stay on time. Play with peace of mind.”**\n' +
      '> 4 core tenets to keep our community disciplined, respectful, and toxicity-free.\n\n' +
      config.symbols.divider + '\n\u200b'
    )
    .addFields(
      {
        name: '🕌  1. Prayer Priority',
        value:
          '> • Never delay prayer (*Salah*) for an ongoing match.\n' +
          `> • Check queue times and tools in ${infoMention} before starting long games.\n\u200b`,
        inline: false,
      },
      {
        name: '🤝  2. Zero Toxicity & Respect',
        value:
          `> • Treat everyone with good manners in ${generalMention} and voice lounges.\n` +
          '> • Harassment, vulgarity, racism, and toxic griefing will result in a ban.\n\u200b',
        inline: false,
      },
      {
        name: '🚫  3. No Spam or Unsolicited DMs',
        value:
          '> • Keep discussions clean and on-topic.\n' +
          '> • Unauthorized promotions, invite links, scam links, or DM spam = instant ban.\n\u200b',
        inline: false,
      },
      {
        name: '💡  4. Feedback & Help',
        value:
          '> • Help fellow gamers maintain their prayer streaks with kindness.\n' +
          `> • Share feature ideas, widget requests, and bug reports in ${feedbackMention}.\n\u200b`,
        inline: false,
      }
    )
    .setImage('attachment://banner_hero.png')
    .setFooter({
      text: 'Pray Then Play Protocol • Enforced by Founder & Council',
      iconURL: 'attachment://app_icon.png',
    })
    .setTimestamp();

  return embed;
}