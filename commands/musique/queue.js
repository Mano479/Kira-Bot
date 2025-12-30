const { EmbedBuilder, Message } = require('discord.js');
const {bot} = require('../../structure/client');
const util = require('../../util/index')

module.exports = {
    name: 'queue',
    aliases: ['q', 'playlist'],
    usage: '-queue',
    description: "permet de voir la playlist",
    defualt_perm: "1",
    /**
     * 
     * @param {bot} client 
     * @param {Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, message, args, lang, commandName) => {
        //if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        try {
        if(!message.member.voice.channel) return message.reply(`${lang == 'fr' ? "Vous devez être dans un salon vocal pour exécuter cette commande" : "You must be in a voice channel to perform this command"}`).catch(console.error); 
        const queue = player.getQueue(message.guild.id);

        if (!queue) return message.reply(`${lang == 'fr' ? "Aucune musique en train de jouer" : "No music playing"}`).catch(console.error);

        if (!queue.tracks[0]) return message.reply(`${lang == 'fr' ? "Aucune musique ne se trouve dans la playlist après cette musique": "No music is in the playlist after this music"}`).catch(console.error);

        const embed = new EmbedBuilder();
        const methods = ['', '🔁', '🔂'];

        embed.setColor(await util.color(client, message, module.exports.name));
        embed.setTitle(`${lang == 'fr' ? "File d'attente du serveur" : "Server Queue"} - ${message.guild.name} ${methods[queue.repeatMode]}`);

        const tracks = queue.tracks.map((track, i) => `**${i + 1}** - ${track.title} | ${track.author} (${lang == 'fr' ? "Demandé par" : "Ask by"} : ${track.requestedBy.username})`);

        const songs = queue.tracks.length;
        const nextSongs = songs > 5 ? `Et **${songs - 5}** ${lang == "fr" ? "autre chanson(s)" : "other song(s)"}...` : `${lang == 'fr' ? "Dans la liste de lecture" : "In Reading List"} **${songs}** ${lang == 'fr' ? "chanson(s)" : "song(s)"}...`;

        embed.setDescription(`${lang == 'fr' ? "En cours" : "Current"} ${queue.current.title}\n\n${tracks.slice(0, 5).join('\n')}\n\n${nextSongs}`);

        embed.setTimestamp();

        message.reply({ embeds: [embed] }).catch(console.error);
      } catch(e) {
        console.log(e)
      }
    },
};