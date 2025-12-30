const { EmbedBuilder, ActionRowBuilder, ButtonBuilder } = require('discord.js');
const Discord = require('discord.js');
const {bot} = require('../../structure/client');
const util = require('../../util/index')

module.exports = {
    name: 'nowplaying',
    aliases: ['np'],
    usage: '-nowplaying',
    description: "permet de voir la chanson en cours",
    default_perm: "1",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args
     */
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

      try {
      if(!message.member.voice.channel) return message.channel.send(`${lang == 'fr' ? "Vous devez être dans un salon vocal pour exécuter cette commande" : "You must be in a voice channel to perform this command"}`).catch(console.error);
        const queue = player.getQueue(message.guild.id);

        if (!queue || !queue.playing) return message.channel.send(`${lang == 'fr' ? "Aucune musique en train de jouer" : "No music playing"}`).catch(console.error);

        const track = queue.current;

        const embed = new EmbedBuilder();
        embed.setColor(await util.color(client, message, module.exports.name));
        embed.setThumbnail(track.thumbnail);
        embed.setTitle(track.title)

        const methods = ['disabled', 'track', 'queue'];

        const timestamp = queue.getPlayerTimestamp();
        const trackDuration = timestamp.progress == 'Infinity' ? 'infinity (live)' : track.duration;
        let wesh;
        if(methods[queue.repeatMode] == 'disabled') {
          wesh = `${lang == 'fr' ? "désactivé" : "disabled"}`
        }
        else wesh = `${lang.music.enable}`

        embed.setDescription(`Volume: **${queue.volume}**%\n${lang == 'fr' ? "Durée:" : "Duration:"} **${trackDuration}**\n${lang == 'fr' ? "Mode répétition:" : "Repeat mode:"} **${wesh}**\n${lang == 'fr' ? "Demandé par" : "Ask by"} ${track.requestedBy}`);

        embed.setTimestamp();

        const saveButton = new ButtonBuilder();

        saveButton.setLabel(`${lang == 'fr' ? "Enregistrer la chanson" : "Record song"}`);
        saveButton.setCustomId('pisteTrack');
        saveButton.setStyle(Discord.ButtonStyle.Success);

        const row = new ActionRowBuilder().addComponents(saveButton);

        const msg = await message.channel.send({ embeds: [embed], components: [row] }).catch(console.error)

      const filter = (interaction) => interaction.user.id === message.author.id;

      const collector = message.channel.createMessageComponentCollector(
          {
              filter,
              time: 3000000,
              componentType: Discord.ComponentType.Button
          });

      collector.on('collect', async (interaction) => {
        if (interaction.customId === "pisteTrack") {
          let queue2 = player.getQueue(message.guild.id);

          if (!queue2 || !queue2.playing) return interaction.reply(`${lang == 'fr' ? "Aucune musique en train de jouer" : "No music playing"}`).catch(console.error);

          interaction.member.user.send(`${lang == 'fr' ? "Vous avez enregistré la chanson" : "You recorded the song"} ${queue2.current.title} | ${queue2.current.author} ${lang == 'fr' ? "du serveur" : "from the server"} ${message.guild.name}`).then(() => {
              interaction.reply(`${lang == 'fr' ? "Je t'ai envoyé le titre de la musique en message privé" : "I sent you the title of the music in direct message"}`).catch(console.error);
          }).catch(error => {
              interaction.reply(`${lang == 'fr' ? "Je ne peux pas vous envoyer de message privé" : "I can't send you direct message"}`).catch(console.error);
          });
        }
      })
      collector.on("error", (err) => {
        console.log(err)
      })
      } catch(e) {
        console.log(e)
      }

    },
};