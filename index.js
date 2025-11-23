import 'dotenv/config';
import { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once('clientReady', () => {
  console.log(`✅ Bot is online as ${client.user.tag}`);
});

client.on('interactionCreate', async interaction => {
  if (interaction.isChatInputCommand()) {
    if (interaction.commandName === 'info') {
      const embed = new EmbedBuilder()
        .setTitle('V4 GAMING LIVE')
        .setDescription('Choose a section below.')
        .setImage(process.env.IMAGE_URL)
        .setColor(0x8B0000);

      const row = new ActionRowBuilder()
        .addComponents(
          new ButtonBuilder()
            .setCustomId('rules_button')
            .setLabel('📜 Rules')
            .setStyle(ButtonStyle.Primary),
          new ButtonBuilder()
            .setCustomId('owner_button')
            .setLabel('👑 About Owner')
            .setStyle(ButtonStyle.Primary),
          new ButtonBuilder()
            .setCustomId('roleinfo_button')
            .setLabel('🎭 Role Info')
            .setStyle(ButtonStyle.Primary)
        );

      await interaction.reply({ embeds: [embed], components: [row] });
    }
  }

  if (interaction.isButton()) {
    if (interaction.customId === 'rules_button') {
      const rulesEmbed = new EmbedBuilder()
        .setTitle('📜 Server Rules')
        .setDescription(
          '**1.** Be respectful to all members\n' +
          '**2.** No spamming or self-promotion\n' +
          '**3.** Keep conversations appropriate\n' +
          '**4.** Follow Discord Terms of Service\n' +
          '**5.** Listen to moderators and admins'
        )
        .setColor(0x8B0000)
        .setFooter({ text: 'Thank you for following the rules!' });

      await interaction.reply({ embeds: [rulesEmbed], ephemeral: true });
    }

    if (interaction.customId === 'owner_button') {
      const ownerEmbed = new EmbedBuilder()
        .setTitle('👑 About the Owner')
        .setDescription(
          'The server is managed by our dedicated team who work hard to create an awesome gaming community.\n\n' +
          '**Vision:** Build the best gaming experience\n' +
          '**Mission:** Connect gamers worldwide\n' +
          '**Values:** Respect, Fun, Competition'
        )
        .setColor(0x8B0000)
        .setFooter({ text: 'V4 Gaming - Est. 2024' });

      await interaction.reply({ embeds: [ownerEmbed], ephemeral: true });
    }

    if (interaction.customId === 'roleinfo_button') {
      const roleInfoEmbed = new EmbedBuilder()
        .setTitle('🎭 Role Information')
        .setDescription(
          '**@Member** - Default role for all members\n' +
          '**@VIP** - Special perks and access\n' +
          '**@Moderator** - Helps keep the server safe\n' +
          '**@Admin** - Server management team\n' +
          '**@Owner** - Server founder and leader\n\n' +
          '*Roles can be earned through activity and contribution!*'
        )
        .setColor(0x8B0000)
        .setFooter({ text: 'Keep engaging to rank up!' });

      await interaction.reply({ embeds: [roleInfoEmbed], ephemeral: true });
    }
  }
});

client.login(process.env.BOT_TOKEN);
