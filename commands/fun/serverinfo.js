const Discord = require('discord.js'); 
const {bot} = require('../../structure/client');
const color_convert = require('color-convert')
const util = require('../../util/index')

module.exports = {
    name: "serverinfo", 
    aliases: ["si"], 
    description: "Voir plusieurs informations sur un serveur", 
    usage: "-serverinfo", 
    default_perm: "1",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let vocal = message.guild.members.cache.filter(m => m.voice.channel).size
        let ligne = message.guild.members.cache.filter(m => m.presence).size
        let bots = 0
        let role = message.guild.roles.cache.size/*map(function(r) {return r})
        if(role.length > 40) role.length = 40 
        role = role.join(" ").replace("@everyone", "")*/
        message.guild.members.cache.forEach(m => {if(m.user.bot) bots +=1})
        let embed = new Discord.EmbedBuilder()
        .setTitle(`${lang == 'fr' ? "Serveur Info" : "Server Info"}`)
        .setThumbnail(message.guild.iconURL({dynamic: true}))
        .setColor(await util.color(client, message, module.exports.name))
        .addFields(
            {
                name: `${lang == "fr" ? "Nom du serveur": "Name of the server"}`, 
                value: `${message.guild.name || "Pas de nom ??"}`, 
                inline: false,
            }, 
            {
                name: `ID`, 
                value: `${message.guild.id || "Pas d'id ???"}`,
                inline: false,
            }, 
            {
                name: `Owner`, 
                value: `<@${message.guild.ownerId}>`, 
                inline: false,
            },
            {
                name: `${lang == "fr" ? "Création le" : "Created at"}`, 
                value: `<t:${parseInt(message.guild.createdTimestamp / 1000)}:f>`
            },
            {
                name: `${lang == "fr" ? "Nombre de membres": "Number of members"}`, 
                value: `${message.guild.memberCount} ${lang == 'fr' ? "membres" : "members"}\n${bots} bots\n${ligne} ${lang == 'fr' ? "en ligne" : "online"}\n${vocal} ${lang == 'fr' ? "en vocal" : "in voice channel"}`, 
                inline: false,
            }, 
            {
                name: `${lang == "fr" ? "Nombre de salons": "Number of channels"}`, 
                value: `${message.guild.channels.cache.size || "0"}`, 
                inline: false,
            },
            {
                name: `${lang == "fr" ? "Nombre d'émoji": "Number of emoji"}`,
                value: `${message.guild.emojis.cache.size || "0"}`,
                inline: false
            },
            {
                name: `${lang == 'fr' ? "Nombre de role(s)" : "Number of role(s)"}`, 
                value: `${role || "0"}`, 
                inline: false,
            },
            {
                name: `${lang == "fr" ? "Nombre de boosts" : "Number of boosts"}`, 
                value: `${message.guild.premiumSubscriptionCount || `${lang == "fr" ? "Aucun" : "No"}`} boost(s)`, 
                inline: false,
            }
        )
        .setTimestamp();

        message.channel.send({embeds: [embed]});
    }
}