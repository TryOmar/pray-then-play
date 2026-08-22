import { EmbedBuilder } from 'discord.js';
import { config } from '../config.js';

export function createDailyRemindersEmbed() {
  const embed = new EmbedBuilder()
    .setColor(config.colors.primaryEmerald)
    .setAuthor({
      name: 'PRAY THEN PLAY • DAILY REMINDERS',
      iconURL: 'attachment://app_icon.png',
    })
    .setTitle('🌙 Spiritual Discipline & Daily Reminders')
    .setDescription(
      '> *“Take advantage of five before five:\n' +
      '> 1. Your youth before your old age,\n' +
      '> 2. Your health before your sickness,\n' +
      '> 3. Your wealth before your poverty,\n' +
      '> 4. Your free time before your work, and\n' +
      '> 5. Your life before your death.”*\n' +
      '> — **Prophet Muhammad ﷺ** *(Shu’ab al-Iman)*\n\n' +
      config.symbols.divider + '\n\u200b'
    )
    .addFields(
      {
        name: '📖  Sanctuary Purpose',
        value:
          '> • A quiet sanctuary for daily Quranic verses, authentic hadith, and beneficial reminders.\n' +
          '> • A space to pause, reflect, and reset intentions between competitive matches.\n\u200b',
        inline: false,
      },
      {
        name: '⏱️  The Gamer’s Balance',
        value:
          '> • Gaming with friends is a great way to unwind, but spiritual success comes from fulfilling our obligations on time.\n' +
          '> • *“Indeed, prayer has been decreed upon the believers a decree of specified times.”* **(Surah An-Nisa 4:103)**\n\u200b',
        inline: false,
      }
    )
    .setImage('attachment://banner_hero.png')
    .setFooter({
      text: 'Pray Then Play • Remember Allah wherever you are',
      iconURL: 'attachment://app_icon.png',
    })
    .setTimestamp();

  return embed;
}