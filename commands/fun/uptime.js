const Discord = require('discord.js');
const {bot} = require('../../structure/client');
const color_convert = require('color-convert')
const util = require('../../util/index')

module.exports = {
    name: "uptime", 
    aliases: ["up", "ut"], 
    description: "Voir depuis quand le bot est en ligne", 
    usage: "-uptime", 
    default_perm: "1",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let embed = new Discord.EmbedBuilder()
        .setTitle("Uptime")
        .setDescription(`${lang == "fr" ? "Ma dernière connexion était" : "My last login was"} <t:${parseInt(client.readyTimestamp / 1000)}:R>`)
        .setTimestamp()
        .setColor(await util.color(client, message, module.exports.name));

        message.channel.send({embeds: [embed]});
    }
}