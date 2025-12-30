const Discord = require('discord.js');
const {bot} = require('../../structure/client');
const color_convert = require('color-convert')
const util = require('../../util/index')

module.exports = {
    name: "uptime", 
    description: "Voir depuis quand le bot est en ligne", 
    /**
     * 
     * @param {bot} client 
     * @param {Discord.interaction} interaction 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, interaction, lang, interaction_member, interaction_guild) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`, ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
        let la_db = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
        let color = la_db.get("color")
        if(color === null || color === undefined) color = "BLURPLE";
        let embed = new Discord.EmbedBuilder()
        .setTitle("Uptime")
        .setDescription(`${lang == "fr" ? "Ma dernière connexion était" : "My last login was"} <t:${parseInt(client.readyTimestamp / 1000)}:R>`)
        .setTimestamp()
        .setColor(await util.color(client, interaction, "uptime"));

        interaction.reply({embeds: [embed], ephemeral: await util.ephemeral(client, interaction, "uptime")});
    }
}