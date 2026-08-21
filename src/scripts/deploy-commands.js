require('dotenv').config();
const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const commands = [
  new SlashCommandBuilder()
    .setName('salah')
    .setDescription('Get current Islamic prayer times for your city')
    .addStringOption(option =>
      option.setName('city')
        .setDescription('City name (e.g. Cairo, London, New York)')
        .setRequired(false)
    ),
  new SlashCommandBuilder()
    .setName('queue')
    .setDescription('Calculate if it is safe to play a match before Salah')
    .addStringOption(option =>
      option.setName('game')
        .setDescription('Game title (e.g. Valorant, League, CS2)')
        .setRequired(true)
    )
    .addIntegerOption(option =>
      option.setName('duration')
        .setDescription('Estimated match duration in minutes')
        .setRequired(false)
    ),
  new SlashCommandBuilder()
    .setName('download')
    .setDescription('Get direct download links for Pray Then Play (Windows, Android, Web)'),
  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Replies with Pong and bot latency')
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log('🔄 Registering slash commands with Discord REST API...');
    await rest.put(
      Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
      { body: commands }
    );
    console.log('✅ Slash commands registered successfully!');
  } catch (error) {
    console.error('❌ Error registering slash commands:', error);
  }
})();
