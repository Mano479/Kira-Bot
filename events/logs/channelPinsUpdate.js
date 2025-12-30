const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
    name: "channelPinsUpdate",
    run: async(client, channel) => {
        console.log(channel)
        let db = await client.database.Logs.findOne({where: {guild_id: `${channel.guild.id}_${client.user.id}`}})
        let db1 = await client.database.Settings.findOne({where: {guild_id: `${channel.guild.id}_${client.user.id}`}})
        let lang = 'fr'
        if(db1) {lang = db1.get("lang")}
        if(db) {
            let channel_db = db.get("channellogs")
            if(channel_db== null || channel_db == "0") {}
            else {
                const action = channel.guild.fetchAuditLogs({
                    limit: 1, 
                    type: Discord.AuditLogEvent.MessagePin
                }).then((audit) => audit.entries.first()); 
    
                let author = (await action).executor; 
                if(channel.messages.cache.get((await action).extra.messageId)?.pinned == true) {
    
                    let embed = new Discord.EmbedBuilder()
                    .setTitle(`${lang == 'fr' ? "Message épinglé" : "Pin message"}`)
                    .setDescription(`${lang == 'fr' ? `<@${author.id}> a épinglé un [message](https://discord.com/channels/${channel.guild.id}/${channel.id}/${(await action).extra.messageId}) dans le salon <#${channel.id}>`: `<@${author.id}> created the channel <#${channel.id}>`}`)
                    .setTimestamp()
                    .setColor(await util.color(client, channel, "logs")); 
        
                    channel.guild.channels.cache.get(db.get(`channellogs`))?.send({embeds: [embed]}); 
                }
                else {
                    let embed = new Discord.EmbedBuilder()
                    .setTitle(`${lang == 'fr' ? "Message désépinglé" : "Unpin message"}`)
                    .setDescription(`${lang == 'fr' ? `<@${author.id}> a désépinglé un [message](https://discord.com/channels/${channel.guild.id}/${channel.id}/${(await action).extra.messageId}) dans le salon <#${channel.id}>`: `<@${author.id}> created the channel <#${channel.id}>`}`)
                    .setTimestamp()
                    .setColor(await util.color(client, channel, "logs")); 
        
                    channel.guild.channels.cache.get(db.get(`channellogs`))?.send({embeds: [embed]}); 
                }
            }
        }
        else {
            await client.database.Logs.create({
                guild_id: `${channel.guild.id}_${client.user.id}`
            })
            client.database.Logs.sync()
        }
    }
}