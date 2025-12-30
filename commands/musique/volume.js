const maxVol = require('../../config').maxVol
const util = require('../../util/index')

module.exports = {
    name: 'volume',
    aliases: ['vol'],
    usage: `-volume <1-100>`,
    description: "permet de régler le volume du serveur",
    default_perm: "1",
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        try {
        if(!message.member.voice.channel) return message.reply(`${lang == 'fr' ? "Vous devez être dans un salon vocal pour exécuter cette commande" : "You must be in a voice channel to perform this command"}`).catch(console.error);
        const queue = player.getQueue(message.guild.id);

        if (!queue || !queue.playing) return message.reply(`${lang == 'fr' ? "Aucune musique en train de jouer" : "No music playing"}`).catch(console.error);

        const vol = parseInt(args[0]);

        if (!vol) return message.reply(`${lang == 'fr' ? "Le volume est" : "The volume is"} ${queue.volume}\n`).catch(console.error);

        if (queue.volume === vol) return message.reply(`${lang == 'fr' ? "Le volume actuel est le même que celui-ci": "The current volume is the same as this"}`).catch(console.error);

        if (vol < 0 || vol > maxVol) return message.reply(`${lang == 'fr' ? "Nombre invalide" : "Invalid number"}`).catch(console.error);

        const success = queue.setVolume(vol);

        return message.reply(success ? `${lang == "fr" ? "Le volume a été changé pour" : "The volume has been changed to"} **${vol}**/**${maxVol}**%` : `${lang == 'fr' ? "Erreur..." : "Error..."}`).catch(console.error);
      } catch(e) {
        console.log(e)
      }
    },
};