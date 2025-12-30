const Discord = require('discord.js')
const util = require('../../util/index')
const axios = require('axios')
module.exports = {
    name: "username",
    aliases: ["usernames", "pseudo", "pseudos"],
    description: "Permet de savoir si un pseudo est disponible sur certain réseaux",
    usage: "-username <pseudo>",
    default_perm: "1",
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        if(!args[0]) return message.reply({content: `${lang == 'fr' ? "Pseudo invalide" : "Invalid username"}`})
        let embed = new Discord.EmbedBuilder()
        .setTitle("Username")
        .setColor(await util.color(client, message, module.exports.name))
        .setTimestamp()
        .setDescription(`${lang == 'fr' ? `Check de \`${args.join(" ")}\` en cours...\n\nVeuillez patientez, cela peut durer quelques minutes` : `Checking \`${args[0]}\` in progress...\n\nPlease wait, this may take a few minutes`}`)
        
        let msg = await message.reply({embeds: [embed]})

        let a = await axios.post("https://api.bs-prod.aspr.dev/api/social-media/request-search", {
        username: args.join(' '),
        userId: message.author.id//"3dca7cd8-96fe-4a6a-a42c-2161bd11ba02"
    }).catch(console.error)
    console.log(a)
    await axios.get(`https://api.bs-prod.aspr.dev/api/search-streamed-results?cache_key=${a.data.data}`)
    .then(b => {
        let res = "["
        res += b.data.slice(b.data.indexOf(`{"status":"finished",`), b.data.length)
        res += "]"
        let result = JSON.parse(res)
        console.log(result)
        console.log(result[0].results.snapchat)
        let snapchat = `Snapchat: ${result[0].results.snapchat == false ? `${lang == 'fr' ? "Indisponible": "Unavailable"}` : `${lang == 'fr' ? "Disponible" : "Avaible"}`}\n`
        let spotify = `Spotify: ${result[0].results.spotify == false ? `${lang == 'fr' ? "Indisponible": "Unavailable"}` : `${lang == 'fr' ? "Disponible" : "Avaible"}`}\n`
        let facebook = `Facebook: ${result[0].results.facebook == false ? `${lang == 'fr' ? "Indisponible": "Unavailable"}` : `${lang == 'fr' ? "Disponible" : "Avaible"}`}\n`
        let twitter = `Twitter: ${result[0].results.twitter == false ? `${lang == 'fr' ? "Indisponible": "Unavailable"}` : `${lang == 'fr' ? "Disponible" : "Avaible"}`}\n`
        let instagram = `Instagram: ${result[0].results.instagram == false ? `${lang == 'fr' ? "Indisponible": "Unavailable"}` : `${lang == 'fr' ? "Disponible" : "Avaible"}`}\n`
        let pinterest = `Pinterest: ${result[0].results.pinterest == false ? `${lang == 'fr' ? "Indisponible": "Unavailable"}` : `${lang == 'fr' ? "Disponible" : "Avaible"}`}\n`
        let tiktok = `Tiktok: ${result[0].results.tiktok == false ? `${lang == 'fr' ? "Indisponible": "Unavailable"}` : `${lang == 'fr' ? "Disponible" : "Avaible"}`}\n`
        let twitch = `Twitch: ${result[0].results.twitch == false ? `${lang == 'fr' ? "Indisponible": "Unavailable"}` : `${lang == 'fr' ? "Disponible" : "Avaible"}`}\n`
        let reddit = `Reddit: ${result[0].results.reddit == false ? `${lang == 'fr' ? "Indisponible": "Unavailable"}` : `${lang == 'fr' ? "Disponible" : "Avaible"}`}\n`
        let youtube = `Youtube: ${result[0].results.youtube == false ? `${lang == 'fr' ? "Indisponible": "Unavailable"}` : `${lang == 'fr' ? "Disponible" : "Avaible"}`}\n`
        let patreon = `Patreon: ${result[0].results.patreon == false ? `${lang == 'fr' ? "Indisponible": "Unavailable"}` : `${lang == 'fr' ? "Disponible" : "Avaible"}`}\n`
        let etsy = `Etsy: ${result[0].results.etsy == false ? `${lang == 'fr' ? "Indisponible": "Unavailable"}` : `${lang == 'fr' ? "Disponible" : "Avaible"}`}\n`
        let eth = `Ethernum: ${result[0].results.eth == false ? `${lang == 'fr' ? "Indisponible": "Unavailable"}` : `${lang == 'fr' ? "Disponible" : "Avaible"}`}\n`
        embed.setDescription(`${args.join(" ")}\n\n${tiktok + instagram + snapchat + twitter + twitch + youtube + facebook + reddit + pinterest + patreon + spotify + etsy + eth}`)
        msg.edit({embeds: [embed]})
    })

    }
}