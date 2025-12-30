const Discord = require('discord.js')
const color_convert = require('color-convert')
const googleIt = require('google-it')
const util = require('../../util/index')

module.exports = {
  name: 'google',
  description: "Permet de faire une recherche google",
  options: [
    {
        String: {
            name: "search",
            description: "recherche",
            required: true
        }
    }
  ],
  run: async(client, interaction, lang, interaction_member, interaction_guild) => {    
    if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`, ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
    let la_db = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
    let color = la_db.get("color")
    if(color === null || color === undefined) color = "BLURPLE";

    const my_embed = new Discord.EmbedBuilder()
        .setTitle("Goolge")
        .setColor(await util.color(client, interaction, "google"))
        .setTimestamp()
        .setDescription(`Recherche de \`${interaction.options.getString("search")}\` en cours...`)
        let msg = await interaction.reply({embeds: [my_embed], ephemeral: await util.ephemeral(client, interaction, "google")})

        googleIt({'query': interaction.options.getString("search"), "disableConsole": true}).then(async results => {
            let embed = {
                color: Discord.resolveColor(await util.color(client, interaction, "google")),
                title: "Google",
                timestamp: new Date().toISOString(),
                fields: [],
                description: `${lang == 'fr' ? "Voici les résultats: ": "Here is the results: "}`
            }
                results.length = 5
                results.forEach(element => {
                embed["description"] += `\n**[${element.title}](${element.link})**\n\n${element.snippet}\n`
            })
            interaction.editReply({embeds: [embed], ephemeral: await util.ephemeral(client, interaction, "google")})
    }).catch(e => {
        console.error(e)
    })
  }
}