const util = require('../../util/index')
module.exports = {
    name: 'shuffle',
    aliases: ['shfl'],
    usage: '-shuffle',
    description: "permet de mélanger la playlist",
    default_perm: "1",
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

      try {
        if(!message.member.voice.channel) return message.channel.send(`${lang == 'fr' ? "Vous devez être dans un salon vocal pour exécuter cette commande" : "You must be in a voice channel to perform this command"}`).catch(console.error);
        const queue = player.getQueue(message.guild.id);

        if (!queue || !queue.playing) return message.channel.send(`${lang == 'fr' ? "Aucune musique en train de jouer" : "No music playing"}`).catch(console.error);

        if (!queue.tracks[0]) return message.channel.send(`${lang == 'fr' ? "Aucune musique ne se trouve dans la playlist après cette musique" : "No music is in the playlist after this music"}`).catch(console.error);

        await queue.shuffle();

        return message.channel.send(`${lang == 'fr' ? "La file d'attente a été mélangée" : "The queue was shuffled"} **${queue.tracks.length}** ${lang == 'fr' ? "chanson(s)" : "song(s)"}`).catch(console.error);
      } catch(e) {
        console.log(e)
      }
    },
};