const Discord = require('discord.js')
const util = require('../../util/index')
module.exports = {
  name: 'gay',
  aliases: ["pd", "homo"],
  description: 'Permet de savoir le taux de gay d\'une personne',
  usage: '-gay [la personne]',
  default_perm: "1",
  options: [
    {
        User: {
            name: "utilisateur",
            description: "Permet de savoir le taux de gay d\'une personne",
            required: false
        }
    }
  ],
  run: async(client, interaction, lang) => {
    if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
    let user = interaction.options.getUser("utilisateur") || interaction.member;

    const embed = new Discord.EmbedBuilder()
    .setTitle(`Gay`)
    .setDescription(`${lang == "fr" ? `${user} est gay à ` + `${Math.floor(Math.random() * 100) + 1}%` : `${user} is ${Math.floor(Math.random() * 100) + 1}% gay`}`)
    .setColor(await util.color(client, interaction, module.exports.name))
    .setTimestamp()

    interaction.reply({ embeds: [embed], ephemeral: await util.ephemeral(client, interaction, module.exports.name)}).catch(console.error)
  }
}