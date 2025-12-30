const util = require('../../util/index')
const Discord = require('discord.js')
const figlet = require('figlet')

module.exports = {
    name: "ascii",
    aliases: [],
    usage: "-ascii <ton texte>",
    description: "Permet de faire du texte ascii",
    default_perm: "1",
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        var maxLen = 100
        if(args.join(' ').length > maxLen) return message.reply(`${lang == 'fr' ? "La longueur maximal est de 100 caractères !" : "Maximum length is 100 characters"}`)
        
        if(!args[0]) return message.reply(`${lang == "fr" ? "Vous devez mettre du texte !" : "You must put text"}`);
        
        figlet.text(args.join(" "), {
                font: "", 
            }, async(err, data) => {
                message.reply(`\`\`\`${data}\`\`\``);
        })
    }
}