const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
    name: "news",
    aliases: ["actualité", "actualités"],
    description: "Permet de voir les actualité du jour",
    usage: "-news",
    default_perm: "1",
    run: async(client, message, args, lang) => {
        const googleNewsScraper = require('google-news-scraper')
        const embed1 = new Discord.EmbedBuilder()
        .setTitle("News")
        .setColor(await util.color(client, message, module.exports.name))
        .setTimestamp()
        .setDescription(`${lang == 'fr' ? "Veuillez patienez..." : "Please wait..."}`)
        let msg = await message.reply({embeds: [embed1]})
        const articles = await googleNewsScraper({
            searchTerm: "News",
            prettyURLs: false,
            queryVars: {
                hl:"fr-FR",
                gl:"FR",
                ceid:"FR:fr"
              },
            timeframe: "1d",
        
        })
        const embed = new Discord.EmbedBuilder()
        .setTitle("News")
        .setColor(await util.color(client, message, module.exports.name))
        .setTimestamp()
        if(articles[4]) {
            embed.setFields(
                {
                    name: `${articles[0].title}`,
                    value: `Source: ${articles[0].source}\nLien: ${articles[0].link}`
                },
                {
                    name: `${articles[1].title}`,
                    value: `Source: ${articles[1].source}\nLien: ${articles[1].link}`
                },
                {
                    name: `${articles[2].title}`,
                    value: `Source: ${articles[2].source}\nLien: ${articles[2].link}`
                },
                {
                    name: `${articles[3].title}`,
                    value: `Source: ${articles[3].source}\nLien: ${articles[3].link}`
                },
                {
                    name: `${articles[4].title}`,
                    value: `Source: ${articles[4].source}\nLien: ${articles[4].link}`
                }
            )
            return msg.edit({embeds: [embed]})
        }
        else if(articles[3]) {
            embed.setFields(
                {
                    name: `${articles[0].title}`,
                    value: `Source: ${articles[0].source}\nLien: ${articles[0].link}`
                },
                {
                    name: `${articles[1].title}`,
                    value: `Source: ${articles[1].source}\nLien: ${articles[1].link}`
                },
                {
                    name: `${articles[2].title}`,
                    value: `Source: ${articles[2].source}\nLien: ${articles[2].link}`
                },
                {
                    name: `${articles[3].title}`,
                    value: `Source: ${articles[3].source}\nLien: ${articles[3].link}`
                }
            )
            return msg.edit({embeds: [embed]})
        }
        else if(articles[2]) {
            embed.setFields(
                {
                    name: `${articles[0].title}`,
                    value: `Source: ${articles[0].source}\nLien: ${articles[0].link}`
                },
                {
                    name: `${articles[1].title}`,
                    value: `Source: ${articles[1].source}\nLien: ${articles[1].link}`
                },
                {
                    name: `${articles[2].title}`,
                    value: `Source: ${articles[2].source}\nLien: ${articles[2].link}`
                }
            )
            return msg.edit({embeds: [embed]})
        }
        else if(articles[1]) {
            embed.setFields(
                {
                    name: `${articles[0].title}`,
                    value: `Source: ${articles[0].source}\nLien: ${articles[0].link}`
                },
                {
                    name: `${articles[1].title}`,
                    value: `Source: ${articles[1].source}\nLien: ${articles[1].link}`
                }
            )
            return msg.edit({embeds: [embed]})
        }
        else if(articles[0]) {
            embed.setFields(
                {
                    name: `${articles[0].title}`,
                    value: `Source: ${articles[0].source}\nLien: ${articles[0].link}`
                }
            )
            return msg.edit({embeds: [embed]})
        }
        else {
            embed.setDescription("Pas de news bizarre...")
        }
    }
}