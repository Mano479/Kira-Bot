const Discord = require('discord.js'); 
const {bot} = require('../../structure/client');
const color_convert = require('color-convert')
const util = require('../../util/index')

module.exports = {
    name: "serverinfo", 
    aliases: ["si"], 
    description: "Voir plusieurs informations sur un serveur", 
    usage: "-serverinfo", 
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
        let vocal = interaction.guild.members.cache.filter(m => m.voice.channel).size
        let ligne = interaction.guild.members.cache.filter(m => m.presence).size
        let bots = 0
        interaction.guild.members.cache.forEach(m => {if(m.user.bot) bots +=1})
        let embed = new Discord.EmbedBuilder()
        .setTitle(`${lang == 'fr' ? "Serveur Info" : "Server Info"}`)
        .setThumbnail(interaction.guild.iconURL({dynamic: true}))
        .setColor(await util.color(client, interaction, "serverinfo"))
        .addFields(
            {
                name: `${lang == "fr" ? "Nom du serveur": "Name of the server"}`, 
                value: `${interaction.guild.name}`, 
                inline: false,
            }, 
            {
                name: `ID`, 
                value: `${interaction.guild.id}`,
                inline: false,
            }, 
            {
                name: `Owner`, 
                value: `<@${interaction.guild.ownerId}>`, 
                inline: false,
            },
            {
                name: `${lang == "fr" ? "Création le" : "Created at"}`, 
                value: `<t:${parseInt(interaction.guild.createdTimestamp / 1000)}:f>`
            },
            {
                name: `${lang == "fr" ? "Nombre de membres": "Number of members"}`, 
                value: `${interaction.guild.memberCount} ${lang == 'fr' ? "membres" : "members"}\n${bots} bots\n${ligne} ${lang == 'fr' ? "en ligne" : "online"}\n${vocal} ${lang == 'fr' ? "en vocal" : "in voice channel"}`, 
                inline: false,
            }, 
            {
                name: `${lang == "fr" ? "Nombre de salons": "Number of channels"}`, 
                value: `${interaction.guild.channels.cache.size}`, 
                inline: false,
            },
            {
                name: `${lang == "fr" ? "Nombre d'émoji": "Number of emoji"}`,
                value: `${interaction.guild.emojis.cache.size}`,
                inline: false
            },
            {
                name: `Role(s)`, 
                value: `${interaction.guild.roles.cache.map(function(r) {return r}).join(" ").replace("@everyone", "") || "Aucun"}`, 
                inline: false,
            },
            {
                name: `${lang == "fr" ? "Nombre de boosts" : "Number of boosts"}`, 
                value: `${interaction.guild.premiumSubscriptionCount || `${lang == "fr" ? "Aucun" : "No"}`} boost(s)`, 
                inline: false,
            }
        )
        .setTimestamp();

        interaction.reply({embeds: [embed], ephemeral: await util.ephemeral(client, interaction, "serverinfo")});
    }
}