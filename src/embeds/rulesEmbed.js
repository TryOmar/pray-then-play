import { EmbedBuilder } from 'discord.js';
import { config } from '../config.js';

export function createRulesEmbed() {
  const embed = new EmbedBuilder()
    .setColor(config.colors.primaryEmerald)
    .setAuthor({
      name: 'PRAY THEN PLAY • SANCTUARY GUIDELINES',
      iconURL: 'attachment://app_icon.png',
    })
    .setTitle('📜 Server Rules & Islamic Gamer Code of Conduct')
    .setDescription(
      '> **“Salah first. Gaming second. Stay on time. Play with peace of mind.”**\n' +
      '> Welcome to the official **Pray Then Play** community sanctuary. Please honor the 4 core tenets below to ensure a disciplined, uplifting, and toxicity-free environment.\n\n' +
      config.symbols.divider + '\n\u200b'
    )
    .addFields(
      {
        name: '🕌  1. Spiritual Priority & Discipline',
        value:
          '> • Always prioritize your prayers (*Salah*) over ongoing matches.\n' +
          '> • Use the app’s **Smart Queue Check** before starting long games to ensure you never risk delaying prayer.\n\u200b',
        inline: false,
      },
      {
        name: '🤝  2. Islamic Adab & Zero Toxicity',
        value:
          '> • Treat every member with maturity, patience, and mutual respect.\n' +
          '> • Harassment, vulgarity, racism, sectarianism, and toxic griefing are strictly prohibited.\n' +
          '> • Maintain dignity and sportsmanship in both victory and defeat.\n\u200b',
        inline: false,
      },
      {
        name: '🚫  3. Clean Sanctuary (No Spam / Unsolicited DMs)',
        value:
          '> • Keep discussions relevant to each channel\'s designated topic.\n' +
          '> • Unauthorized self-promotion, invite links, scam links, or unsolicited DMs will result in an instant ban.\n\u200b',
        inline: false,
      },
      {
        name: '💡  4. Community Support & Constructive Feedback',
        value:
          '> • Help fellow gamers maintain their prayer streaks and answer questions with kindness.\n' +
          '> • Share suggestions, widget ideas, and bug reports in <#feedback-and-bugs>.\n\u200b',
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