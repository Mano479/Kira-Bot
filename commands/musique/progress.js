const util = require('../../util/index')
module.exports = {
    name: 'progress',
    aliases: ['pbar'],
    usage: '-progress',
    description: "permet de voir la barre de progression de la chanson en cours",
    default_perm:"1",
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

      try {
        if(!message.member.voice.channel) return message.reply(`${lang == 'fr' ? "Vous devez être dans un salon vocal pour exécuter cette commande" : "You must be in a voice channel to perform this command"}`).catch(console.error);
        const queue = player.getQueue(message.guild.id);

        if (!queue || !queue.playing) return message.reply(`${lang == 'fr' ? "Aucune musique en train de jouer" : "No music playing"}`).catch(console.error);

        const progress = queue.createProgressBar();
        const timestamp = queue.getPlayerTimestamp();

        if (timestamp.progress == 'Infinity') return message.reply(`${lang == 'fr' ? "Joue en live, aucune donnée à afficher": "Play live, no data to display"}`).catch(console.error);

        message.reply(`${progress} (**${timestamp.progress}**%)`).catch(console.error);
      } catch(e) {
        console.log(e)
      }
    },
};