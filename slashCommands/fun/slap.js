const star = require("star-labs")
const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
  name: 'slap',
  aliases: ['frappe'],
  description: 'Frappe une personne',
  usage: '-slap <mention>',
  default_perm: "1",
  options: [
    {
        User: {
            name: 'utilisateur',
            description: "Frappe une personne",
            required: true
        }
    }
  ],
  run: async(client, interaction, lang, commandName) => {
    if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
    let user = interaction.options.getUser("utilisateur")
    if(!user) return interaction.reply(`${lang == "fr" ? "Qui veux-tu frapper ?" : "Who do you want to slap ?"}`)
    const embed = new Discord.EmbedBuilder()
    .setColor(await util.color(client, interaction, module.exports.name))
    .setDescription(`${lang == 'fr' ? `${interaction.member} frappe ${user} !` : `${interaction.member} slap ${user} !`}`)
    .setTimestamp()
    .setImage(star.slap())

    interaction.reply({ embeds: [embed], ephemeral: await util.ephemeral(client, interaction, module.exports.name)}).catch(console.error)
  }
}