const ms = require('ms');
const util = require('../../util/index')

module.exports = {
    name: 'seek',
    aliases: [],
    usage: '-seek <temps>',
    description: "permet d'avancer ou de reculer la chanson en cours",
    default_perm: "1",
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

      try {
        if(!message.member.voice.channel) return message.reply(`${lang == 'fr' ? "Vous devez être dans un salon vocal pour exécuter cette commande" : "You must be in a voice channel to perform this command"}`).catch(console.error); 
        if(!args[0]) return message.reply(`${lang == 'fr' ? "Veuillez me donner un temps valide" : "Please give me a valid time"}`).catch(console.error)
        const queue = player.getQueue(message.guild.id);

        if (!queue || !queue.playing) return message.reply(`${lang == 'fr' ? "Aucune musique en train de jouer" : "No music playing"}`).catch(console.error);

        const timeToMS = ms(args.join(' '));

        if (timeToMS >= queue.current.durationMS) return message.reply(`${lang == 'fr' ? "Le temps donné est supérieur au nombre de musiques dans la playlist, veuillez donner un temps comme `5s, 1m...`" : "The given time is greater than the number of songs in the playlist, please give a time like `5s, 1m...`"}`).catch(console.error);

        await queue.seek(timeToMS);

        message.reply(`${lang == 'fr' ? "Heure réglée sur la chanson en cours" : "Time set to current song"} : **${ms(timeToMS, { long: true })}**`).catch(console.error);
      } catch(e) {
        console.log(e)
      }
    },
};