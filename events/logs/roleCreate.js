const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
    name: "roleCreate",
    run: async(client, role) => {
        let db = await client.database.Logs.findOne({where: {guild_id: `${role.guild.id}_${client.user.id}`}})
        let db1 = await client.database.Settings.findOne({where: {guild_id: `${role.guild.id}_${client.user.id}`}})
        let lang = 'fr'
        if(db1) {lang = db1.get("lang")}
        if(db) {
            let channel = db.get("rolelogs")
            if(channel == null || channel == "0") {}
            else {
                const action = role.guild.fetchAuditLogs({
                    limit: 1, 
                    type: Discord.AuditLogEvent.RoleCreate
                }).then((audit) => audit.entries.first()); 
    
                let author = (await action).executor; 
    
                let embed = new Discord.EmbedBuilder()
                .setTitle(`${lang == 'fr' ? "Nouveau rôle" : "New role"}`)
                .setDescription(`${lang == 'fr' ? `<@${author.id}> a créé le role <@&${role.id}>`: `<@${author.id}> created the role <@&${role.id}>`}`)
                .setTimestamp()
                .setColor(await util.color(client, role, "logs")); 
    
                role.guild.channels.cache.get(db.get(`rolelogs`))?.send({embeds: [embed]}); 
            }
        }
        else {
            await client.database.Logs.create({
                guild_id: `${role.guild.id}_${client.user.id}`
            })
            client.database.Logs.sync()
        }
    }
}