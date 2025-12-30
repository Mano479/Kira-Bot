const Discord = require('discord.js')
const color_convert = require('color-convert')
const googleIt = require('google-it')
const util = require('../../util/index')

module.exports = {
  name: 'google',
  aliases: ['recherche'],
  description: "permet de faire une recherche google",
  usage: "-google <ta recherche>",
  default_perm: "1",
  run: async(client, message, args, lang, commandName) => {    
    if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
    if(!args[0]) return message.reply(`${lang == "fr" ? "Tu dois mettre quelque chose à rechercher !" : "You have to put something to look for !"}`)
    
    const my_embed = new Discord.EmbedBuilder()
        .setTitle("Goolge")
        .setColor(await util.color(client, message, module.exports.name))
        .setTimestamp()
        .setDescription(`Recherche de \`${args.join(" ")}\` en cours...`)
        let msg = await message.reply({embeds: [my_embed]})

        googleIt({'query': args.join(" "), "disableConsole": true}).then(async results => {
            let embed = {
                color: await util.color(client, message, module.exports.name),
                title: "Google",
                timestamp: new Date().toISOString(),
                fields: [],
                description: `${lang == 'fr' ? "Voici les résultats: ": "Here is the results: "}`
            }
                results.length = 5
                results.forEach(element => {
                embed["description"] += `\n**[${element.title}](${element.link})**\n\n${element.snippet}\n`
            })
            msg.edit({embeds: [embed]})
    }).catch(e => {
        console.error(e)
    })
  }
}