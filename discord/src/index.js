require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const config = require('./config');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`🕌 Pray Then Play Bot is online as ${client.user.tag}`);
  client.user.setActivity('🕌 Salah Times • /queue to check');
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const { commandName } = interaction;

  if (commandName === 'ping') {
    await interaction.reply({ content: `🏓 Pong! Latency: ${client.ws.ping}ms`, ephemeral: true });
  } else if (commandName === 'download') {
    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setTitle('📥 Download Pray Then Play')
      .setDescription('Never miss Salah for a match again. Get the latest release across all platforms:')
      .addFields(
        { name: '🪟 Windows Setup (.exe)', value: '[Download v2.0.0](https://praythenplay.com/downloads/PrayThenPlay-Setup-v2.0.0-x64.exe) (15.3 MB)', inline: true },
        { name: '📱 Android APK', value: '[Download APK](https://praythenplay.com/downloads/PrayThenPlay-v2.0.0.apk) (66.2 MB)', inline: true },
        { name: '🌐 Web App', value: '[Launch Web App](http://localhost:3000)', inline: true }
      )
      .setFooter({ text: 'Pray Then Play • Community Edition' });

    await interaction.reply({ embeds: [embed] });
  }
});

client.login(process.env.DISCORD_TOKEN);
