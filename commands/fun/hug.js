const love = require("discord_love")
const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
  name: 'hug',
  aliases: ['calin'],
  description: 'Envoie un calin à une personne',
  usage: '-hug <mention>',
  default_perm: "1",
  run: async(client, message, args, lang, commandName) => {
    if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
    let user = message.mentions.members.first() || message.guild.members.cache.get(args[0])
    if(!user) return message.reply(`${lang == "fr" ? "A qui veux-tu faire un calin ?" : "Who do you want to hug ?"}`)
    const embed = new Discord.EmbedBuilder()
    .setColor(await util.color(client, message, module.exports.name))
    .setDescription(`${lang == 'fr' ? `${message.member} fait un calin à ${user} !` : `${message.member} hugs ${user} !`}`)
    .setTimestamp()
    .setImage(love.hug())

    message.reply({ embeds: [embed]}).catch(console.error)
  }
}