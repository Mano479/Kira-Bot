const Discord = require('discord.js')
const color_convert = require('color-convert')
const yt = require('youtube-search-without-api-key');
const util = require('../../util/index')

module.exports = {
  name: 'youtube',
  aliases: ['ytbrecherche'],
  description: "permet de faire une recherche youtube",
  usage: "-youtube <ta recherche>",
  default_perm: "1",
  run: async(client, message, args, lang, commandName) => {
    if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
    if(!args[0]) return message.reply(`${lang == "fr" ? "Tu dois mettre quelque chose à rechercher !" : "You have to put something to look for !"}`)
    
    const my_embed = new Discord.EmbedBuilder()
        .setTitle("Youtube")
        .setColor(await util.color(client, message, module.exports.name))
        .setTimestamp()
        .setDescription(`Recherche de \`${args.join(" ")}\` en cours...`)
        let msg = await message.reply({embeds: [my_embed]})

        const videos = await yt.search(args.join(" "));
        videos.length = 5
        let embed = {
            color: Discord.resolveColor(await util.color(client, message, module.exports.name)),
            title: "Youtube",
            timestamp: new Date().toISOString(),
            fields: [],
            description: `${lang == 'fr' ? "Voici les résultats: ": "Here is the results: "}`
        }
            videos.forEach(element => {
                embed["description"] += `\n**[${element.title}](${element.url})**\n${lang == "fr" ? "Durée:" : "Time:"} ${element.duration_raw}\n${lang == "fr" ? "Vues:" : "Views:"} ${element.views}\n`
        })
        msg.edit({embeds: [embed]})
  }
}