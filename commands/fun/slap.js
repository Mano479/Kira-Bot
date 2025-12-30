const star = require("star-labs")
const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
  name: 'slap',
  aliases: ['frappe'],
  description: 'Frappe une personne',
  usage: '-slap <mention>',
  default_perm: "1",
  run: async(client, message, args, lang, commandName) => {
    if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
    let user = message.mentions.members.first() || message.guild.members.cache.get(args[0])
    if(!user) return message.reply(`${lang == "fr" ? "Qui veux-tu frapper ?" : "Who do you want to slap ?"}`)
    const embed = new Discord.EmbedBuilder()
    .setColor(await util.color(client, message, module.exports.name))
    .setDescription(`${lang == 'fr' ? `${message.member} frappe ${user} !` : `${message.member} slap ${user} !`}`)
    .setTimestamp()
    .setImage(star.slap())

    message.reply({ embeds: [embed]}).catch(console.error)
  }
}