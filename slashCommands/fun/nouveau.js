const Discord = require('discord.js')
const moment = require('moment')
const util = require('../../util/index')

module.exports = {
    name: 'nouveau',
    description: "Permet de voir le membre le plus récent du serveur",
    aliases: ['new', 'nouveaux', "recent"],
    usage: "-nouveau",
    default_perm: "1",
    run: async (client, interaction, lang, commandName) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let mem = interaction.guild.members.cache
        .filter((m) => !m.user.bot)
        .sort((a, b) => b.user.createdAt - a.user.createdAt)
        .first();
        const Embed = new Discord.EmbedBuilder()
        .setTitle(`${lang == "fr" ? "Nouveau" : "New"}`)
        .setColor(await util.color(client, interaction, module.exports.name))
        .setTimestamp()
        .setDescription(`${lang == "fr" ? `Le membre le plus récent du serveur est: \`${mem.user.tag}\`\nSon compte a été créé le: \`${moment(mem.user.createdAt).format('DD/MM/YY')}\``: `The newest member of the server is: \`${mem.user.tag}\`\nHis account was created on: \`${moment(mem.user.createdAt).format('DD/MM/YY')}\``}`)
        interaction.reply({ embeds: [Embed]});
    }
}