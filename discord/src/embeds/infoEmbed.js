import { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { config } from '../config.js';

export function createInfoEmbeds() {
  // Card 1: Header / Mission
  const headerEmbed = new EmbedBuilder()
    .setColor(config.colors.primaryEmerald)
    .setAuthor({
      name: 'PRAY THEN PLAY • OFFICIAL SANCTUARY',
      iconURL: 'attachment://app_icon.png',
    })
    .setTitle('💎 Pray Then Play — Salah First. Gaming Second.')
    .setDescription(
      '> **“Stay on time. Play with peace of mind.”**\n' +
      '> An offline-first spiritual ecosystem empowering Muslim gamers to balance competitive gaming with prayer discipline.'
    )
    .setImage('attachment://banner_hero.png');

  // Card 2: Core Features (2-Line Key/Value with Spacing)
  const featuresEmbed = new EmbedBuilder()
    .setColor(config.colors.primaryEmerald)
    .setTitle('⚡ Application Features & Widgets')
    .setDescription(
      '**🟢 Smart Queue Check**\n' +
      'Real-time evaluation of match duration vs. next prayer.\n\n' +
      '**🪐 Astronomical Prayer Engine**\n' +
      '100% offline prayer calculations for 40+ world cities & GPS.\n\n' +
      '**📱 4 Android Widgets**\n' +
      'Gamer Command Center, Salah Timeline & Safe Modes.\n\n' +
      '**🎨 11 Themes & 10 Languages**\n' +
      'Dark, OLED, Light with full RTL Arabic and Urdu support.'
    );

  // Card 3: Project Links & Releases (Dedicated Card)
  const linksEmbed = new EmbedBuilder()
    .setColor(config.colors.primaryEmerald)
    .setTitle('🚀 Official Links & Releases')
    .setDescription(
      '**💻 1. GitHub Repository**\n' +
      '[Source Code & Contributions](' + config.brand.links.githubApp + ')\n\n' +
      '**🌐 2. Official Website**\n' +
      '[GitHub Pages Portal](' + config.brand.links.website + ')\n\n' +
      '**🚀 3. Web Application**\n' +
      '[Online Simulator & Dashboard](' + config.brand.links.webApp + ')\n\n' +
      '**📦 4. Application Releases**\n' +
      '[Download APK & Windows Setup](' + config.brand.links.releases + ')'
    );

  // Card 4: Support & Sponsorship (Dedicated Card)
  const supportEmbed = new EmbedBuilder()
    .setColor(config.colors.primaryEmerald)
    .setTitle('☕ Support & Sponsorship')
    .setDescription(
      'Pray Then Play is 100% free, ad-free, and open-source.\n\n' +
      '**☕ Buy Me a Coffee**\n' +
      '[buymeacoffee.com/tryomar](' + config.brand.links.buyMeACoffee + ')\n\n' +
      '**💳 PayPal**\n' +
      '[paypal.me/OmarAbbas905](' + config.brand.links.paypal + ')\n\n' +
      '**💖 GitHub Sponsor**\n' +
      '[github.com/sponsors/TryOmar](' + config.brand.links.githubSponsors + ')'
    )
    .setFooter({
      text: 'Pray Then Play • 100% Offline-First • Zero Ads • Open Source',
      iconURL: 'attachment://app_icon.png',
    })
    .setTimestamp();

  // Button Row 1: Project Links & Releases
  const row1 = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setLabel('GitHub Repo')
      .setStyle(ButtonStyle.Link)
      .setURL(config.brand.links.githubApp)
      .setEmoji('💻'),
    new ButtonBuilder()
      .setLabel('Website')
      .setStyle(ButtonStyle.Link)
      .setURL(config.brand.links.website)
      .setEmoji('🌐'),
    new ButtonBuilder()
      .setLabel('Web App')
      .setStyle(ButtonStyle.Link)
      .setURL(config.brand.links.webApp)
      .setEmoji('🚀'),
    new ButtonBuilder()
      .setLabel('Releases (APK / .exe)')
      .setStyle(ButtonStyle.Link)
      .setURL(config.brand.links.releases)
      .setEmoji('📦')
  );

  // Button Row 2: Sponsorship & Donations
  const row2 = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setLabel('Buy Me a Coffee')
      .setStyle(ButtonStyle.Link)
      .setURL(config.brand.links.buyMeACoffee)
      .setEmoji('☕'),
    new ButtonBuilder()
      .setLabel('PayPal')
      .setStyle(ButtonStyle.Link)
      .setURL(config.brand.links.paypal)
      .setEmoji('💳'),
    new ButtonBuilder()
      .setLabel('GitHub Sponsor')
      .setStyle(ButtonStyle.Link)
      .setURL(config.brand.links.githubSponsors)
      .setEmoji('💖')
  );

  return {
    embeds: [headerEmbed, featuresEmbed, linksEmbed, supportEmbed],
    components: [row1, row2],
  };
}