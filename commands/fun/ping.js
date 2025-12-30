const Discord = require('discord.js')
const color_convert = require('color-convert')
const util = require('../../util/index')

module.exports = {
    name: "ping",
    aliases: ["speed", "latency"], 
    description: "Voir la latence du bot", 
    usage: "-ping", 
    default_perm: "1",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let embed1 = new Discord.EmbedBuilder()
        .setTitle("Calcul")
        .setDescription("Veuillez patientez...")
        .setColor(await util.color(client, message, module.exports.name))
        let msg = message.channel.send({embeds: [embed1]}); 
        let embed = new Discord.EmbedBuilder()
        .setFields({name:`API`, value: `${client.ws.ping}ms`, inline: true}, {name: `Bot`, value: `${(await msg).createdAt - message.createdAt}ms`, inline: true})
        .setColor(await util.color(client, message, module.exports.name));

        (await msg).edit({embeds: [embed]});
    }
}