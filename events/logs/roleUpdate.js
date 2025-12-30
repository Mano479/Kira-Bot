const Discord = require('discord.js')
const util = require('../../util/index')
const bitfieldCalculator = require('discord-bitfield-calculator');

module.exports = {
    name: "roleUpdate",
    run: async(client, oldrole, newrole) => {
        console.log(oldrole, newrole)
        let db = await client.database.Logs.findOne({where: {guild_id: `${newrole.guild.id}_${client.user.id}`}})
        let db1 = await client.database.Settings.findOne({where: {guild_id: `${newrole.guild.id}_${client.user.id}`}})
        let lang = 'fr'
        if(db1) {lang = db1.get("lang")}
        if(db) {
            let channel = db.get("rolelogs")
            if(channel == null || channel == "0") {}
            else {
                const action = newrole.guild.fetchAuditLogs({
                    limit: 1, 
                    type: Discord.AuditLogEvent.RoleUpdate
                }).then((audit) => audit.entries.first()); 
    
                let author = (await action).executor; 
                let changes = (await action).changes
                console.log(changes)
                if(changes[0].key == "permissions") {
                    let old_changes = bitfieldCalculator.permissions(changes[0].old)
                    let new_changes = bitfieldCalculator.permissions(changes[0].new)
                    let perm_enlever = []
                    old_changes.forEach(o => {
                        if(new_changes.includes(o)) {

                        }
                        else perm_enlever.push(o)
                    })
                    let perm_ajouter = []
                    new_changes.forEach(o => {
                        if(old_changes.includes(o)) {

                        }
                        else perm_ajouter.push(o)
                    })
                    let embed = new Discord.EmbedBuilder()
                    .setTitle(`${lang == 'fr' ? "Rôle changé" : "Role updated"}`)
                    .setDescription(`${lang == 'fr' ? `<@${author.id}> a modifié le role <@&${newrole.id}>\n\nPermission enlevé: \`${perm_enlever.join("\n") || "Aucune"}\`\nPermission ajouté: \`${perm_ajouter.join("\n") || "Aucune"}\``: `<@${author.id}> updated the role <@&${newrole.id}>\nPermissions removed: \`${perm_enlever.join("\n") || "none"}\`\nPermissions add: \`${perm_ajouter.join("\n") || "none"}\``}`)
                    .setTimestamp()
                    .setColor(await util.color(client, newrole, "logs")); 
        
                    newrole.guild.channels.cache.get(db.get(`rolelogs`))?.send({embeds: [embed]}); 

                }
                else if(changes[0].key == "name") {
                    let embed = new Discord.EmbedBuilder()
                    .setTitle(`${lang == 'fr' ? "Rôle changé" : "Role updated"}`)
                    .setDescription(`${lang == 'fr' ? `<@${author.id}> a modifié le role <@&${newrole.id}>\n\nAncien nom: \`${changes[0].old}\`\nNouveau nom: \`${changes[0].new}\``: `<@${author.id}> updated the role <@&${newrole.id}>\nOld name: \`${changes[0].old}\`\nNew name: \`${changes[0].new}}\``}`)
                    .setTimestamp()
                    .setColor(await util.color(client, newrole, "logs")); 
        
                    newrole.guild.channels.cache.get(db.get(`rolelogs`))?.send({embeds: [embed]}); 

                }
                else {
                    let embed = new Discord.EmbedBuilder()
                    .setTitle(`${lang == 'fr' ? "Rôle changé" : "Role updated"}`)
                    .setDescription(`${lang == 'fr' ? `<@${author.id}> a modifié le role <@&${newrole.id}>\n\nModification: \`${changes[0].key}\`\nAncien: \`${changes[0].old}\`\nNouveau: \`${changes[0].new}\``: `<@${author.id}> updated the role <@&${newrole.id}>\nChanges: \`${changes[0].key}\`\nOld: \`${changes[0].old}\`\nNew: \`${changes[0].new}}\``}`)
                    .setTimestamp()
                    .setColor(await util.color(client, newrole, "logs")); 
        
                    newrole.guild.channels.cache.get(db.get(`rolelogs`))?.send({embeds: [embed]}); 

                }
            }
        }
        else {
            await client.database.Logs.create({
                guild_id: `${newrole.guild.id}_${client.user.id}`
            })
            client.database.Logs.sync()
        }
    }
}