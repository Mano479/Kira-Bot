const util = require('../../util/index')
const Discord = require('discord.js')

module.exports = {
    name: "snipe",
    aliases: ["sn"],
    description: "Permet de voir le dernier message supprimé du salon",
    usage: "-snipe [salon]",
    default_perm: "1",
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let db = await client.database.Settings.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
        let snipe = JSON.parse(db.get("snipe"))
        let sniped = JSON.parse(db.get("snipe_settings"))
        let sniped_link
        let sniped_user
        let sniped_pic
        sniped.forEach(a => {
            sniped_link = a.link
            sniped_pic = a.pic
            sniped_user = a.user
        })
        let current_channel = message.mentions.channels.first()?.id || message.guild.channels.cache.get(args[0])?.id || message.channel.id
        let ch;
        let msg;
        let msg1;
        let author;
        let author_pic
        snipe.forEach(sn => {
            if(sn.channel == current_channel) {
                ch = sn.channel
                msg = sn.message
                author = sn.author
                author_pic = sn.author_pic
            }
        })
        msg1 = msg
        console.log(sniped_link)
        if(sniped_link == "yes") {
            let links = ["https://", "http://", ".com", "discord.gg", "discord.com", ".com", ".net", ".org", ".fr"]; 

            links.forEach((link) => {
                if(msg) {
                    if(msg.includes(link)){
                    msg = `**--------[LIEN]--------**`
                    }
                }
            })
        }

        const embed = new Discord.EmbedBuilder()
        .setTitle(`${sniped_user == "no" ? `${author || "Snipe"}` : "Snipe"}`)
        .setColor(await util.color(client, message, module.exports.name))
        .setTimestamp()
        .setDescription(`${msg || `${author ? `${lang == 'fr' ? "Je n'arrive pas à trouver le message...\nSûrement un Embed" : "I can't find the message...\Probably an Embed"}` : `${lang == 'fr' ? "Aucun message supprimé dans ce salon" : "No deleted messages in this channel"}`}`}`)
        if(sniped_pic == "yes") embed.setThumbnail(author_pic)
        

        message.reply({embeds: [embed]})
    }
}