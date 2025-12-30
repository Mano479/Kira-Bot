const util = require('../../util/index')
module.exports = {
    name: 'skip',
    aliases: ['sk'],
    usage: '-skip',
    description: "permet de passer une chanson",
    default_perm: "1",

    /**
     * 
     * @param {bot} client 
     * @param {Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, message, args, lang, commandName) => {
    if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

      try {
        if(!message.member.voice.channel) return message.reply(`${lang == 'fr' ? "Vous devez être dans un salon vocal pour exécuter cette commande" : "You must be in a voice channel to perform this command"}`).catch(console.error);
        const queue = player.getQueue(message.guild.id);

        if (!queue || !queue.playing) return message.reply(`${lang == 'fr' ? "Aucune musique en train de jouer" : "No music playing"}`).catch(console.error);

        const success = queue.skip();

        return message.reply(success ? `${lang == "fr" ? "Musique actuelle" : "Current music"} ${queue.current.title} ${lang == 'fr' ? "passé" : "skip"}` : `${lang == 'fr' ? "Erreur..." : "Error..."}`).catch(console.error);
      } catch(e) {
        console.log(e)
      }
    },
};
