const Discord = require('discord.js');
const {bot} = require('../../structure/client');
const color_convert = require('color-convert')
const util = require('../../util/index')

module.exports = {
    name: "vocal", 
    aliases: ["vocstat", "vocstats", "vc"], 
    description: "Voir le nombre de personnes qui sont en vocal",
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
        let all = interaction.guild.members.cache.filter(m => m.voice.channel).size
        let vocmute = interaction.guild.members.cache.filter(m => m.voice.mute).size
        let vocdeaf = interaction.guild.members.cache.filter(m => m.voice.deaf).size

        let embed = new Discord.EmbedBuilder()
        .setTitle("Vocal")
        .setDescription(`**${lang == 'fr' ? "En vocal" : "In voice"} :** ${all}\n**${lang == "fr" ? "Mute micro" : "Mute micro"} :** ${vocmute}\n**${lang == "fr" ? "Mute casque" : "Headphones mute"} :** ${vocdeaf}`)
        .setTimestamp()
        .setColor(await util.color(client, interaction, "vocal"));

        interaction.reply({embeds: [embed], ephemeral: await util.ephemeral(client, interaction, "vocal")});
    }
}