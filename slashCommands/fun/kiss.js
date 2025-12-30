const love = require("discord_love")
const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
  name: 'kiss',
  aliases: ['bisous'],
  description: 'Permet d\'envoyer un bisous à une personne',
  usage: '-kiss <mention>',
  default_perm: "1",
  options: [
    {
        User: {
            name: "utilisateur",
            description: "Permet d'envoyer un bisous à une personne",
            required: true
        }
    }
  ],
  run: async(client, interaction, lang, commandName) => {
    if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
    let user = interaction.options.getUser("utilisateur")
    if(!user) return interaction.reply(`${lang == "fr" ? "A qui veux-tu faire un bisous ?" : "Who do you want to give a kiss to?"}`)
    const embed = new Discord.EmbedBuilder()
    .setColor(await util.color(client, interaction, module.exports.name))
    .setDescription(`${lang == 'fr' ? `${interaction.member} embrasse ${user} !` : `${interaction.member} kiss ${user} !`}`)
    .setTimestamp()
    .setImage(love.kiss())

    interaction.reply({ embeds: [embed], ephemeral: await util.ephemeral(client, interaction, module.exports.name)}).catch(console.error)
  }
}