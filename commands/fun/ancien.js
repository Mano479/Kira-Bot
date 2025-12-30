const { EmbedBuilder } = require('discord.js')
const moment = require('moment')
const util = require('../../util/index')
module.exports = {
    name: 'ancien',
    description: "permet de voie le membre le plus ancien du serveur",
    aliases: ['old'],
    usage: "-ancien",
    default_perm: "1",
    run: async (client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let mem = message.guild.members.cache
            .filter((m) => !m.user.bot)
            .sort((a, b) => a.user.createdAt - b.user.createdAt)
            .first();
        const Embed = new EmbedBuilder()
            .setTitle(`${lang == 'fr' ? "Ancien" : "Oldest"}`)
            .setColor(await util.color(client, message, module.exports.name))
            .setTimestamp()
            .setDescription(`${lang == "fr" ? `Le membre le plus ancien du serveur est: \`${mem.user.tag}\`\nSon compte a été créé le: \`${moment(mem.user.createdAt).format('DD/MM/YY')}\``: `The oldest member of the server is: \`${mem.user.tag}\`\nHis account was created on: \`${moment(mem.user.createdAt).format('DD/MM/YY')}\``}`)
        message.reply({ embeds: [Embed]});
    }
}