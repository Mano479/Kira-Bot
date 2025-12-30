const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
    name: "guildBanRemove",
    run: async(client, ban) => {
        console.log(ban)
        let db = await client.database.Logs.findOne({where: {guild_id: `${ban.guild.id}_${client.user.id}`}})
        let db1 = await client.database.Settings.findOne({where: {guild_id: `${ban.guild.id}_${client.user.id}`}})
        let lang = 'fr'
        if(db1) {lang = db1.get("lang")}
        if(db) {
            let channel = db.get("modlogs")
            if(channel == null || channel == "0") {}
            else {
                const action = ban.guild.fetchAuditLogs({
                    limit: 1, 
                    type: Discord.AuditLogEvent.MemberBanRemove
                }).then((audit) => audit.entries.first()); 
    
                let author = (await action)?.executor; 
                console.log(await action)
                if(author) {
                    let embed = new Discord.EmbedBuilder()
                    .setTitle(`Unban`)
                    .setColor(await util.color(client, ban, "logs"))
                    .setTimestamp()
                    .setDescription(`${lang == 'fr' ? `${author} viens de unban ${ban.user.username}#${ban.user.discriminator} (${ban.user.id})` : `${author} just unban ${ban.user.username}#${ban.user.discriminator} (${ban.user.id})`}`)
                    ban.guild.channels.cache.get(db.get("modlogs"))?.send({embeds: [embed]})
                }
            }
        }
        else {
            await client.database.Logs.create({
                guild_id: `${ban.guild.id}_${client.user.id}`
            })
            client.database.Logs.sync()
        }
    }
}