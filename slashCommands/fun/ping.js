const Discord = require('discord.js')
const color_convert = require('color-convert')
const util = require('../../util/index')

module.exports = {
    name: "ping",
    description: "Voir la latence du bot et de l'API", 
    /**
     * 
     * @param {bot} client 
     * @param {Discord.interaction} interaction 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, interaction, lang) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`, ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
        let la_db = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
        let color = la_db.get("color")
        if(color === null || color === undefined) color = "BLURPLE";
        let embed1 = new Discord.EmbedBuilder()
        .setTitle("Calcul")
        .setDescription("Veuillez patientez...")
        .setColor(await util.color(client, interaction, "ping"))
        let msg = await interaction.reply({embeds: [embed1], ephemeral: await util.ephemeral(client, interaction, "ping")}); 
        let embed = new Discord.EmbedBuilder()
        .setFields({name:`API`, value: `${client.ws.ping}ms`, inline: true}, {name: `Bot`, value: `${Math.floor(Date.now() - interaction.createdAt)}ms`, inline: true})
        .setColor(await util.color(client, interaction, "ping"));

        interaction.editReply({embeds: [embed], ephemeral: await util.ephemeral(client, interaction, "ping")});
    }
}