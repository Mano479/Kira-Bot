const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
    name: "messageDelete",
    run: async(client, message) => {
        let db = await client.database.Logs.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
        let db1 = await client.database.Settings.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
        let lang = 'fr'
        if(db1) {lang = db1.get("lang")}
        if(db) {
            let channel = db.get("msglogs")
            if(channel == null || channel == "0") {}
            else {
                const action = message.guild.fetchAuditLogs({
                    limit: 1, 
                    type: Discord.AuditLogEvent.MessageDelete
                }).then((audit) => audit.entries.first()); 
    
                let author = (await action)?.executor; 
                if(author) {
                    console.log(message.embeds[0]?.data)
                    console.log(message.embeds[0]?.data)
                    let embed = new Discord.EmbedBuilder()
                    .setTitle(`${lang == 'fr' ? "Mesage supprimé" : "Deleted message"}`)
                    .setDescription(`${lang == 'fr' ? `<@${author.id}> a supprimé un message:\n\nSalon: <#${message.channel.id}>\nId: ${message.id}\nContenu: ${message.content || "Aucun"}${message.embeds[0] ? "\nEmbed: Voir ci-dessous": ""}`: `<@${author.id}> deleted message:\n\nChannel: <#${message.channel.id}>\nId: ${message.id}\nContenu: ${message.content || "none"}${message.embeds[0] ? "\nEmbed: See below": ""}`}`)
                    .setTimestamp()
                    .setColor(await util.color(client, message, "logs")); 
        
                    if(message.embeds[0]) message.guild.channels.cache.get(db.get("msglogs"))?.send({embeds: [embed, message.embeds[0].data]})
                    else message.guild.channels.cache.get(db.get(`msglogs`))?.send({embeds: [embed]}); 
                }
            }
        }
        else {
            await client.database.Logs.create({
                guild_id: `${message.guild.id}_${client.user.id}`
            })
            client.database.Logs.sync()
        }
    }
}