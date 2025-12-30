const { Message } = require('discord.js');
const {bot} = require('../../structure/client');

const util = require('../../util/index')

module.exports = {
    name: 'stop',
    aliases: ['dc', 'disconnect'],
    usage: '-stop',
    description: "permet d'arréter la musique sur le serveur",
    default_perm: "1",
    /**
     * 
     * @param {bot} client 
     * @param {Message} message 
     * @param {String[]} args
     */
    run: async(client, message, args, lang, commandName) => {
      if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
      try {
        if(!message.member.voice.channel) return message.reply(`${lang == 'fr' ? "Vous devez être dans un salon vocal pour exécuter cette commande" : "You must be in a voice channel to perform this command"}`).catch(console.error);
        const queue = player.getQueue(message.guild.id);

        if (!queue || !queue.playing) return message.reply(`${lang == 'fr' ? "Aucune musique en train de jouer" : "No music playing"}`).catch(console.error);

        queue.destroy();
        client.voice.disconnect();

        message.reply(`${lang == 'fr' ? "Je me suis déconnecté": "I logged out"}`).catch(console.error);
      } catch(e) {
        console.log(e)
      }
    },
};