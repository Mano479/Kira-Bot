const Discord = require('discord.js')
const util = require('../../util/index')
const axios = require('axios')

module.exports = {
    name: "random-image",
    aliases: ["randomimage", "rimage"],
    description: "Permet de générer une image aléatoire",
    usage: "-random-image",
    default_perm: "1",
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

        let embed = new Discord.EmbedBuilder()
        .setTitle("Image")
        .setColor(await util.color(client, message, module.exports.name))
        .setTimestamp()
        .setImage("https://source.unsplash.com/random/200x200?sig=" + Math.floor(Math.random() * 1000))
        console.log(Math.floor(Math.random() * 1000))
        message.reply({embeds: [embed]})
        

    }
}