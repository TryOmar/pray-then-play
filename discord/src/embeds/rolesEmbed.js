import {
  EmbedBuilder,
  ActionRowBuilder,
  StringSelectMenuBuilder,
  StringSelectMenuOptionBuilder,
} from 'discord.js';
import { config } from '../config.js';

export function createRolesEmbed() {
  const embed = new EmbedBuilder()
    .setColor(config.colors.primaryEmerald)
    .setAuthor({
      name: 'PRAY THEN PLAY • IDENTITY & ROLES',
      iconURL: 'attachment://app_icon.png',
    })
    .setTitle('🎭 Self-Assignable Roles & Notification Preferences')
    .setDescription(
      '> Customize your server badge and notification pings.\n' +
      '> Use the interactive dropdown menus below to equip or unequip roles at any time.\n\n' +
      config.symbols.divider + '\n\u200b'
    )
    .addFields(
      {
        name: '📱  1. App Platform Roles',
        value: '> `Windows User` • `Android User` • `Web User`\n\u200b',
        inline: false,
      },
      {
        name: '🎮  2. Game Squad Roles',
        value:
          '> `Valorant` • `League of Legends` • `Counter-Strike 2` • `Fortnite` • `Minecraft`\n' +
          '> `Rocket League` • `Dota 2` • `Overwatch 2` • `Chess`\n\u200b',
        inline: false,
      },
      {
        name: '🌐  3. Language & Region Roles',
        value:
          '> `Arabic` • `English` • `French` • `German`\n' +
          '> `Spanish` • `Turkish` • `Urdu` • `Indonesian`\n\u200b',
        inline: false,
      },
      {
        name: '🔔  4. Notification Alerts',
        value: '> `App Releases & Updates` • `Announcements` • `Community Events`\n\u200b',
        inline: false,
      }
    )
    .setImage('attachment://banner_hero.png')
    .setFooter({
      text: 'Select an option below to update your profile • Instant sync',
      iconURL: 'attachment://app_icon.png',
    })
    .setTimestamp();

  // 1. Platform Select Menu
  const platformSelect = new StringSelectMenuBuilder()
    .setCustomId('select_platform_roles')
    .setPlaceholder('📱 [Step 1] Select your App Platform(s)...')
    .setMinValues(0)
    .setMaxValues(3)
    .addOptions(
      new StringSelectMenuOptionBuilder()
        .setLabel('Windows User')
        .setDescription('Uses the Windows desktop application')
        .setValue('role_windows')
        .setEmoji('🪟'),
      new StringSelectMenuOptionBuilder()
        .setLabel('Android User')
        .setDescription('Uses the Android APK & Home Widgets')
        .setValue('role_android')
        .setEmoji('📱'),
      new StringSelectMenuOptionBuilder()
        .setLabel('Web User')
        .setDescription('Uses the Web App & Online Simulator')
        .setValue('role_web')
        .setEmoji('🌐')
    );

  // 2. Games Select Menu
  const gameSelect = new StringSelectMenuBuilder()
    .setCustomId('select_game_roles')
    .setPlaceholder('🎮 [Step 2] Select your Favorite Games...')
    .setMinValues(0)
    .setMaxValues(9)
    .addOptions(
      new StringSelectMenuOptionBuilder()
        .setLabel('Valorant')
        .setDescription('Tactical 5v5 shooter')
        .setValue('role_val')
        .setEmoji('🎯'),
      new StringSelectMenuOptionBuilder()
        .setLabel('League of Legends')
        .setDescription('MOBA competitive matches')
        .setValue('role_league')
        .setEmoji('⚔️'),
      new StringSelectMenuOptionBuilder()
        .setLabel('Counter-Strike 2')
        .setDescription('CS2 competitive FPS')
        .setValue('role_cs2')
        .setEmoji('💣'),
      new StringSelectMenuOptionBuilder()
        .setLabel('Fortnite')
        .setDescription('Battle Royale & creative modes')
        .setValue('role_fortnite')
        .setEmoji('🪂'),
      new StringSelectMenuOptionBuilder()
        .setLabel('Minecraft')
        .setDescription('Survival, building & servers')
        .setValue('role_minecraft')
        .setEmoji('⛏️'),
      new StringSelectMenuOptionBuilder()
        .setLabel('Rocket League')
        .setDescription('Soccar aerial matches')
        .setValue('role_rocketleague')
        .setEmoji('⚽'),
      new StringSelectMenuOptionBuilder()
        .setLabel('Dota 2')
        .setDescription('Strategy & team warfare')
        .setValue('role_dota2')
        .setEmoji('🛡️'),
      new StringSelectMenuOptionBuilder()
        .setLabel('Overwatch 2')
        .setDescription('Hero-based team shooter')
        .setValue('role_overwatch2')
        .setEmoji('🔥'),
      new StringSelectMenuOptionBuilder()
        .setLabel('Chess')
        .setDescription('Lichess & Chess.com tactical matches')
        .setValue('role_chess')
        .setEmoji('♟️')
    );

  // 3. Language Select Menu
  const langSelect = new StringSelectMenuBuilder()
    .setCustomId('select_lang_roles')
    .setPlaceholder('🌐 [Step 3] Select your Language / Region...')
    .setMinValues(0)
    .setMaxValues(8)
    .addOptions(
      new StringSelectMenuOptionBuilder()
        .setLabel('Arabic (العربية)')
        .setDescription('Arabic language community')
        .setValue('role_lang_ar')
        .setEmoji('🌙'),
      new StringSelectMenuOptionBuilder()
        .setLabel('English')
        .setDescription('English language community')
        .setValue('role_lang_en')
        .setEmoji('🌍'),
      new StringSelectMenuOptionBuilder()
        .setLabel('French (Français)')
        .setDescription('French language community')
        .setValue('role_lang_fr')
        .setEmoji('🇫🇷'),
      new StringSelectMenuOptionBuilder()
        .setLabel('German (Deutsch)')
        .setDescription('German language community')
        .setValue('role_lang_de')
        .setEmoji('🇩🇪'),
      new StringSelectMenuOptionBuilder()
        .setLabel('Spanish (Español)')
        .setDescription('Spanish language community')
        .setValue('role_lang_es')
        .setEmoji('🇪🇸'),
      new StringSelectMenuOptionBuilder()
        .setLabel('Turkish (Türkçe)')
        .setDescription('Turkish language community')
        .setValue('role_lang_tr')
        .setEmoji('🇹🇷'),
      new StringSelectMenuOptionBuilder()
        .setLabel('Urdu (اردو)')
        .setDescription('Urdu language community')
        .setValue('role_lang_ur')
        .setEmoji('🇵🇰'),
      new StringSelectMenuOptionBuilder()
        .setLabel('Indonesian (Bahasa Indonesia)')
        .setDescription('Indonesian language community')
        .setValue('role_lang_id')
        .setEmoji('🇮🇩')
    );

  // 4. Notifications Select Menu
  const notifySelect = new StringSelectMenuBuilder()
    .setCustomId('select_notify_roles')
    .setPlaceholder('🔔 [Step 4] Select your Notification Alerts...')
    .setMinValues(0)
    .setMaxValues(3)
    .addOptions(
      new StringSelectMenuOptionBuilder()
        .setLabel('App Releases & Updates')
        .setDescription('Alerts when new Windows, APK, or Web versions drop')
        .setValue('role_notify_releases')
        .setEmoji('🚀'),
      new StringSelectMenuOptionBuilder()
        .setLabel('Announcements')
        .setDescription('Major ecosystem announcements & milestone news')
        .setValue('role_notify_announcements')
        .setEmoji('📢'),
      new StringSelectMenuOptionBuilder()
        .setLabel('Community Events')
        .setDescription('Gaming tournaments, community nights & Q&As')
        .setValue('role_notify_events')
        .setEmoji('🎉')
    );

  const row1 = new ActionRowBuilder().addComponents(platformSelect);
  const row2 = new ActionRowBuilder().addComponents(gameSelect);
  const row3 = new ActionRowBuilder().addComponents(langSelect);
  const row4 = new ActionRowBuilder().addComponents(notifySelect);

  return { embed, components: [row1, row2, row3, row4] };
}