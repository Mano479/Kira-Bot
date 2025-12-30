const Discord = require('discord.js');
const {bot} = require('../../structure/client');
const color_convert = require('color-convert');
const util = require('../../util/index')

module.exports = {
    name: "avatar", 
    aliases: ["pic"], 
    description: "Voir la photo de profil d'un utilisateur ou de soi-même", 
    usage: "-avatar [user]",
    default_perm: "1",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     */
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let user = message.mentions.members.first() || message.guild.members.cache.get(args[0]) || message.member;
        let embed = new Discord.EmbedBuilder()
        .setTitle(`${lang == "fr" ? `Voici l'avatar de ${user.user.username}`: `Here is the avatar of ${user.user.username}`}`)
        .setImage(user.user.displayAvatarURL({dynamic: true, size: 4096}))
        .setTimestamp()
        .setColor(await util.color(client, message, module.exports.name));

        message.reply({embeds: [embed]});
    }
}