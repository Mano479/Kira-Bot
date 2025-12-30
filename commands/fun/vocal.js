const Discord = require('discord.js');
const {bot} = require('../../structure/client');
const color_convert = require('color-convert')
const util = require('../../util/index')

module.exports = {
    name: "vocal", 
    aliases: ["vocstat", "vocstats", "vc"], 
    description: "Voir le nombre de personnes qui sont en vocal",
    default_perm: "1",
    usage: "-vocal",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let all = message.guild.members.cache.filter(m => m.voice.channel).size
        let vocmute = message.guild.members.cache.filter(m => m.voice.mute).size
        let vocdeaf = message.guild.members.cache.filter(m => m.voice.deaf).size

        let embed = new Discord.EmbedBuilder()
        .setTitle("Vocal")
        .setDescription(`**${lang == 'fr' ? "En vocal" : "In voice"} :** ${all}\n**${lang == "fr" ? "Mute micro" : "Mute micro"} :** ${vocmute}\n**${lang == "fr" ? "Mute casque" : "Headphones mute"} :** ${vocdeaf}`)
        .setTimestamp()
        .setColor(await util.color(client, message, module.exports.name));

        message.channel.send({embeds: [embed]});
    }
}