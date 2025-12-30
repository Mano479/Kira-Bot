const util = require('../../util/index')
const Discord = require('discord.js')
const figlet = require('figlet')

module.exports = {
    name: "ascii",
    aliases: [],
    usage: "-ascii <ton texte>",
    description: "Permet de faire du texte ascii",
    default_perm: "1",
    options: [
        {
            String: {
                name: "texte",
                required: true,
                description: "Converti du texte en ascii"
            }
        }
    ],
    run: async(client, interaction, lang) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        var maxLen = 100
        if(interaction.options.getString("texte").length > maxLen) return interaction.reply(`${lang == 'fr' ? "La longueur maximal est de 100 caractères !" : "Maximum length is 100 characters"}`)
        
        if(!interaction.options.getString("texte")) return interaction.reply(`${lang == "fr" ? "Vous devez mettre du texte !" : "You must put text"}`);
        
        figlet.text(interaction.options.getString("texte"), {
                font: "", 
            }, async(err, data) => {
                interaction.reply(`\`\`\`${data}\`\`\``);
        })
    }
}