const love = require("discord_love")
const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
  name: 'hug',
  aliases: ['calin'],
  description: 'Envoie un calin à une personne',
  usage: '-hug <mention>',
  default_perm: "1",
  options: [
    {
        User: {
            name: 'utilisateur',
            description: "Envoie un calin à une personne",
            required: true
        }
    }
  ],
  run: async(client, interaction, lang, commandName) => {
    if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
    let user = interaction.options.getUser("utilisateur")
    if(!user) return interaction.reply(`${lang == "fr" ? "A qui veux-tu faire un calin ?" : "Who do you want to hug ?"}`)
    const embed = new Discord.EmbedBuilder()
    .setColor(await util.color(client, interaction, module.exports.name))
    .setDescription(`${lang == 'fr' ? `${interaction.member} fait un calin à ${user} !` : `${interaction.member} hugs ${user} !`}`)
    .setTimestamp()
    .setImage(love.hug())

    interaction.reply({ embeds: [embed], ephemeral: await util.ephemeral(client, interaction, module.exports.name)}).catch(console.error)
  }
}