const util = require('../../util/index')
module.exports = {
    name: 'back',
    aliases: ['previous'],
    usage: '-back',
    description: "permet de jouer la chanson précédente",
    default_perm: "1",
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

      try {
        if(!message.member.voice.channel) return message.reply(`${lang == 'fr' ? "Vous devez être dans un salon vocal pour exécuter cette commande" : "You must be in a voice channel to perform this command"}`).catch(console.error); 
        const queue = player.getQueue(message.guild.id);

        if (!queue || !queue.playing) return message.reply(`${lang == 'fr' ? "Aucune musique en train de jouer" : "No music playing"}`).catch(console.error);

        if (!queue.previousTracks[1]) return message.reply(`${lang == 'fr' ? "Aucune musique n'a été jouée avant celle en train de jouer": "No music was played before the one currently playing"}`).catch(console.error);

        await queue.back();

        message.reply(`${lang == "fr" ? "Lecture de la piste précédente en cours" : "Playing the previous track in progress"}`).catch(console.error);
      } catch(e) {
        console.log(e)
      }
    },
};