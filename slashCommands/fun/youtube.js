const Discord = require('discord.js')
const color_convert = require('color-convert')
const yt = require('youtube-search-without-api-key');
const util = require('../../util/index')
module.exports = {
  name: 'youtube',
  description: "Permet de faire une recherche youtube",
  options: [
    {
        String: {
            name: "recherche",
            description: "Permet de faire une recherche youtube",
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
        .setTitle("Youtube")
        .setColor(await util.color(client, interaction, "youtube"))
        .setTimestamp()
        .setDescription(`Recherche de \`${interaction.options.getString("recherche")}\` en cours...`)
        let msg = await interaction.reply({embeds: [my_embed], ephemeral: await util.ephemeral(client, interaction, "youtube")})

        const videos = await yt.search(interaction.options.getString("recherche"));
        videos.length = 5
        let embed = {
            color: Discord.resolveColor(await util.color(client, interaction, "youtube")),
            title: "Youtube",
            timestamp: new Date().toISOString(),
            fields: [],
            description: `${lang == 'fr' ? "Voici les résultats: ": "Here is the results: "}`
        }
            videos.forEach(element => {
                embed["description"] += `\n**[${element.title}](${element.url})**\n${lang == "fr" ? "Durée:" : "Time:"} ${element.duration_raw}\n${lang == "fr" ? "Vues:" : "Views:"} ${element.views}\n`
        })
        interaction.editReply({embeds: [embed], ephemeral: await util.ephemeral(client, interaction, "youtube")})
  }
}