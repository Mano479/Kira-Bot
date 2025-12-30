const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
    name: "set-anniversaire",
    aliases: ["set-birthday"],
    description: "Permet de configurer le salon où souhaiter les anniversaire des membres",
    usage: "-set-anniversaire <salon>",
    default_perm: "owner",
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        if(!args[0]) return message.reply({content: `${lang == 'fr' ? "Salon invalide" : "Invalid channel"}`})
        let channel = message.mentions.channels.first() || message.guild.channels.cache.get(args[0]) || message.channel
        let embed = new Discord.EmbedBuilder()
        .setColor(await util.color(client, message, module.exports.name))
        .setTimestamp()
        .setTitle(`${lang == 'fr' ? "Anniversaire" : "Birthday"}`)
        .setDescription(`${lang == 'fr' ? `Le salon des anniversaires a été set sur <#${channel.id}> !` : `The birthday channel has been set on <#${channel.id}> !`}`)
        client.database.Settings.update({anniv_channel: channel.id},{where: {guild_id: message.guild.id}})
        message.reply({embeds: [embed]})
    }
}