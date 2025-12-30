const Discord = require('discord.js')
const util = require('../../util/index')
module.exports = {
  name: 'gay',
  aliases: ["pd", "homo"],
  description: 'Permet de savoir le taux de gay d\'une personne',
  usage: '-gay [la personne]',
  default_perm: "1",
  run: async(client, message, args, lang, commandName) => {
    if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
    let user = message.mentions.members.first() || message.guild.members.cache.get(args[0]) || message.author;

    const embed = new Discord.EmbedBuilder()
    .setTitle(`Gay`)
    .setDescription(`${lang == "fr" ? `${user} est gay à ` + `${Math.floor(Math.random() * 100) + 1}%` : `${user} is ${Math.floor(Math.random() * 100) + 1}% gay`}`)
    .setColor(await util.color(client, message, module.exports.name))
    .setTimestamp()

    message.reply({ embeds: [embed]}).catch(console.error)
  }
}