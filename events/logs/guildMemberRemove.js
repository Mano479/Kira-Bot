const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
    name: "guildMemberRemove",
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
                const action = member.guild.fetchAuditLogs({
                    limit: 1, 
                    type: Discord.AuditLogEvent.MemberKick
                }).then((audit) => audit.entries.first()); 
    
                if(await action) {
                    if((await action).target.id == member.user.id) {
                        let author = (await action)?.executor;
                        let embed = new Discord.EmbedBuilder()
                        .setTitle(`${lang == 'fr' ? "Membre kick" : "Member kick"}`)
                        .setDescription(`${lang == 'fr' ? `${member.user.username}#${member.user.discriminator} a été kick par <@${author.id}> !\nRaison: \`${(await action).reason || "Aucune raison"}\` !`: `${member.user.username} has been kicked by <@${author.id}> !\nReason:\`${(await action).reason || "Aucune raison"}\` !`}`)
                        .setTimestamp()
                        .setColor(await util.color(client, member, "logs")); 
                        member.guild.channels.cache.get(db.get(`modlogs`))?.send({embeds: [embed]}); 
                
                    }
                    else {
                        let embed = new Discord.EmbedBuilder()
                        .setTitle(`${lang == 'fr' ? "Membre leave" : "Member leave"}`)
                        .setDescription(`${lang == 'fr' ? `${member.user.username}#${member.user.discriminator} a quitté le serveur !\nMaintenant \`${member.guild.members.cache.size}\` membres !`: `${member.user.username} leave the server !\nNow \`${member.guild.members.cache.size}\` members !`}`)
                        .setTimestamp()
                        .setColor(await util.color(client, member, "logs")); 
                        member.guild.channels.cache.get(db.get(`modlogs`))?.send({embeds: [embed]}); 
                    }
                    
                }
                else {
                    let embed = new Discord.EmbedBuilder()
                    .setTitle(`${lang == 'fr' ? "Membre leave" : "Member leave"}`)
                    .setDescription(`${lang == 'fr' ? `${member.user.username}#${member.user.discriminator} a quitté le serveur !\nMaintenant \`${member.guild.members.cache.size}\` membres !`: `${member.user.username} leave the server !\nNow \`${member.guild.members.cache.size}\` members !`}`)
                    .setTimestamp()
                    .setColor(await util.color(client, member, "logs")); 
                    member.guild.channels.cache.get(db.get(`modlogs`))?.send({embeds: [embed]}); 
                }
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