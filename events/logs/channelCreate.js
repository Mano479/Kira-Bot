const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
    name: "channelCreate",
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
                    type: Discord.AuditLogEvent.ChannelCreate
                }).then((audit) => audit.entries.first()); 
    
                let author = (await action).executor; 
    
                let embed = new Discord.EmbedBuilder()
                .setTitle(`${lang == 'fr' ? "Nouveau salon" : "New channel"}`)
                .setDescription(`${lang == 'fr' ? `<@${author.id}> a créé le salon <#${channel.id}>`: `<@${author.id}> created the channel <#${channel.id}>`}`)
                .setTimestamp()
                .setColor(await util.color(client, channel, "logs")); 
    
                channel.guild.channels.cache.get(db.get(`channellogs`))?.send({embeds: [embed]}); 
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