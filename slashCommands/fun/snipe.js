const util = require('../../util/index')
const Discord = require('discord.js')

module.exports = {
    name: "snipe",
    aliases: ["sn"],
    description: "Permet de voir le dernier interaction supprimé du salon",
    usage: "-snipe [salon]",
    default_perm: "1",
    options: [
        {
            Channel: {
                name: "salon",
                description: "Voir le dernier message supprimé d'un salon",
                required: false
            }
        }
    ],
    run: async(client, interaction, lang) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let db = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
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
        console.log(interaction.options.getChannel("salon"))
        let current_channel = interaction.options.getChannel("salon")?.id || interaction.channel.id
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
        .setColor(await util.color(client, interaction, module.exports.name))
        .setTimestamp()
        .setDescription(`${msg || `${author ? `${lang == 'fr' ? "Je n'arrive pas à trouver le message...\nSûrement un Embed" : "I can't find the message...\Probably an Embed"}` : `${lang == 'fr' ? "Aucun message supprimé dans ce salon" : "No deleted messages in this channel"}`}`}`)
        if(sniped_pic == "yes") embed.setThumbnail(author_pic)
        

        interaction.reply({embeds: [embed], ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
    }
}