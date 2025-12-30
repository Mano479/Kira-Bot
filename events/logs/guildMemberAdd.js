const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
    name: "guildMemberAdd",
    run: async(client, member) => {
        console.log(member)
        let db = await client.database.Logs.findOne({where: {guild_id: `${member.guild.id}_${client.user.id}`}})
        let db1 = await client.database.Settings.findOne({where: {guild_id: `${member.guild.id}_${client.user.id}`}})
        let lang = 'fr'
        if(db1) {lang = db1.get("lang")}
        if(db) {
            let channel_db = db.get("modlogs")
            if(channel_db== null || channel_db == "0") {}
            else {
                /*const action = member.guild.fetchAuditLogs({
                    limit: 1, 
                    type: Discord.AuditLogEvent.MemberKick
                }).then((audit) => audit.entries.first()); 
    
                let author = (await action)?.executor;*/

    
                let embed = new Discord.EmbedBuilder()
                .setTitle(`${lang == 'fr' ? "Membre join" : "Member join"}`)
                .setDescription(`${lang == 'fr' ? `<@${member.user.id}> a rejoins le serveur !\nMaintenant \`${member.guild.members.cache.size}\` membres !`: `<@${member.user.id}> join the server !\nNow \`${member.guild.members.cache.size}\` members !`}`)
                .setTimestamp()
                .setColor(await util.color(client, member, "logs")); 
                member.guild.channels.cache.get(db.get(`modlogs`))?.send({embeds: [embed]}); 
            }
        }
        else {
            await client.database.Logs.create({
                guild_id: `${member.guild.id}_${client.user.id}`
            })
            client.database.Logs.sync()
        }
    }
}