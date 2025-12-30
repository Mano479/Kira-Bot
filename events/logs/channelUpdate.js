const Discord = require('discord.js')
const util = require('../../util/index')
const bitfieldCalculator = require('discord-bitfield-calculator');

module.exports = {
    name: "channelUpdate",
    run: async(client, oldchannel, newchannel) => {
        console.log(oldchannel, newchannel)
        let db = await client.database.Logs.findOne({where: {guild_id: `${newchannel.guild.id}_${client.user.id}`}})
        let db1 = await client.database.Settings.findOne({where: {guild_id: `${newchannel.guild.id}_${client.user.id}`}})
        let lang = 'fr'
        if(db1) {lang = db1.get("lang")}
        if(db) {
            let channel = db.get("channellogs")
            if(channel == null || channel == "0") {}
            else {
                const action = newchannel.guild.fetchAuditLogs({
                    limit: 1, 
                    type: Discord.AuditLogEvent.ChannelUpdate
                }).then((audit) => audit.entries.first()); 
                if((await action)) {
                let author = (await action).executor; 
                let changes = (await action).changes
                console.log(changes)
                let perm_old_channel = []
                let perm_new_channel = []
                oldchannel.permissionOverwrites.cache.forEach(perm => {
                    perm_old_channel.push({id: perm.id, allow: perm.allow.bitfield, deny: perm.deny.bitfield})
                })
                newchannel.permissionOverwrites.cache.forEach(perm => {
                    perm_new_channel.push({id: perm.id, allow: perm.allow.bitfield, deny: perm.deny.bitfield})
                })
                console.log(perm_old_channel)
                console.log(perm_new_channel)
                let changement = []
                perm_new_channel.forEach(p => {
                    let a_1 = p
                    let is_it = true
                    perm_old_channel.forEach(a => {
                        if(a.id == p.id) {
                            is_it = false
                            if(a.allow != p.allow) {
                                if(a.deny != p.deny) {
                                    if(newchannel.guild.roles.cache.get(p.id)) {
                                        a_1 = {id: `<@&${p.id}>`, allow: p.allow, deny: p.deny}
                                    }
                                    else if(newchannel.guild.members.cache.get(p.id)) {
                                        a_1 = {id: `<@${p.id}>`, allow: p.allow, deny: p.deny}
                                    }
                                    changement.push(a_1)
                                    
                                }
                            }
                        }
                    })


                    if(is_it) {
                        if(newchannel.guild.roles.cache.get(p.id)) {
                            a_1 = {id: `<@&${p.id}>`, allow: p.allow, deny: p.deny}
                        }
                        else if(newchannel.guild.members.cache.get(p.id)) {
                            a_1 = {id: `<@${p.id}>`, allow: p.allow, deny: p.deny}
                        }
                        changement.push(a_1)
                    }
                })
                let changement2 = []
                perm_old_channel.forEach(p => {
                    let a_1 = p
                    let is_it = true
                    perm_new_channel.forEach(a => {
                        if(a.id == p.id) {
                            is_it = false
                            if(a.allow != p.allow) {
                                if(a.deny != p.deny) {
                                    if(newchannel.guild.roles.cache.get(p.id)) {
                                        a_1 = {id: `<@&${p.id}>`, allow: p.allow, deny: p.deny}
                                    }
                                    else if(newchannel.guild.members.cache.get(p.id)) {
                                        a_1 = {id: `<@${p.id}>`, allow: p.allow, deny: p.deny}
                                    }
                                    changement2.push(a_1)
                                    
                                }
                            }
                        }
                    })


                    if(is_it) {
                        if(newchannel.guild.roles.cache.get(p.id)) {
                            a_1 = {id: `<@&${p.id}>`, allow: p.allow, deny: p.deny}
                        }
                        else if(newchannel.guild.members.cache.get(p.id)) {
                            a_1 = {id: `<@${p.id}>`, allow: p.allow, deny: p.deny}
                        }
                        changement2.push(a_1)
                    }
                })
                console.log(changement, changement2)
                let string = ""
                if(changement2.length == 0) {
                    changement.forEach(ch => {
                        string += `${ch.id}\n\nAllow: ${bitfieldCalculator.permissions(Number(ch.allow)).join(", ")}\n\nDeny: ${bitfieldCalculator.permissions(Number(ch.deny)).join(", ")}`
                    })
                    let embed = new Discord.EmbedBuilder()
                    .setTitle(`${lang == 'fr' ? "Salon changé" : "Channel updated"}`)
                    .setDescription(`${lang == 'fr' ? `<@${author.id}> a modifié le channel <#${newchannel.id}>\n\nPermission changé: ${string || "Aucune"}`: `<@${author.id}> updated the channel <#${channel.id}>\nPermissions changed: ${string || "none"}`}`)
                    .setTimestamp()
                    .setColor(await util.color(client, newchannel, "logs")); 
        
                    newchannel.guild.channels.cache.get(db.get(`channellogs`))?.send({embeds: [embed]}); 
                }
                else {
                    changement2.forEach(ch => {
                        string += `${ch.id}\n\nAllow: ${bitfieldCalculator.permissions(Number(ch.allow)).join(", ")}\n\nDeny: ${bitfieldCalculator.permissions(Number(ch.deny)).join(", ")}`
                    })
                    let embed = new Discord.EmbedBuilder()
                    .setTitle(`${lang == 'fr' ? "Salon changé" : "Channel updated"}`)
                    .setDescription(`${lang == 'fr' ? `<@${author.id}> a modifié le channel <#${newchannel.id}>\n\nPermission enlevé: ${string || "Aucune"}`: `<@${author.id}> updated the channel <#${channel.id}>\nPermissions removed: ${string || "none"}`}`)
                    .setTimestamp()
                    .setColor(await util.color(client, newchannel, "logs")); 
        
                    newchannel.guild.channels.cache.get(db.get(`channellogs`))?.send({embeds: [embed]}); 
                
                }

                /*console.log(changement)
                if(oldchannel.permissionOverwrites) {}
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
                    .setTitle(`${lang == 'fr' ? "Salon changé" : "Channel updated"}`)
                    .setDescription(`${lang == 'fr' ? `<@${author.id}> a modifié le channel <#${newchannel.id}>\n\nPermission enlevé: \`${perm_enlever.join("\n") || "Aucune"}\`\nPermission ajouté: \`${perm_ajouter.join("\n") || "Aucune"}\``: `<@${author.id}> updated the channel <#${channel.id}>\nPermissions removed: \`${perm_enlever.join("\n") || "none"}\`\nPermissions add: \`${perm_ajouter.join("\n") || "none"}\``}`)
                    .setTimestamp()
                    .setColor(await util.color(client, newchannel, "logs")); 
        
                    newchannel.guild.channels.cache.get(db.get(`channellogs`))?.send({embeds: [embed]}); 

                }
                else if(changes[0].key == "name") {
                    let embed = new Discord.EmbedBuilder()
                    .setTitle(`${lang == 'fr' ? "Rôle changé" : "channel updated"}`)
                    .setDescription(`${lang == 'fr' ? `<@${author.id}> a modifié le channel <@&${newchannel.id}>\n\nAncien nom: \`${changes[0].old}\`\nNouveau nom: \`${changes[0].new}\``: `<@${author.id}> updated the channel <@&${channel.id}>\nOld name: \`${changes[0].old}\`\nNew name: \`${changes[0].new}}\``}`)
                    .setTimestamp()
                    .setColor(await util.color(client, newchannel, "logs")); 
        
                    newchannel.guild.channels.cache.get(db.get(`channellogs`))?.send({embeds: [embed]}); 

                }
                else {
                    let embed = new Discord.EmbedBuilder()
                    .setTitle(`${lang == 'fr' ? "Rôle changé" : "channel updated"}`)
                    .setDescription(`${lang == 'fr' ? `<@${author.id}> a modifié le channel <@&${newchannel.id}>\n\nModification: \`${changes[0].key}\`\nAncien: \`${changes[0].old}\`\nNouveau: \`${changes[0].new}\``: `<@${author.id}> updated the channel <@&${channel.id}>\nChanges: \`${changes[0].key}\`\nOld: \`${changes[0].old}\`\nNew: \`${changes[0].new}}\``}`)
                    .setTimestamp()
                    .setColor(await util.color(client, newchannel, "logs")); 
        
                    newchannel.guild.channels.cache.get(db.get(`channellogs`))?.send({embeds: [embed]}); 

                }*/
            }
        }
        }
        else {
            await client.database.Logs.create({
                guild_id: `${newchannel.guild.id}_${client.user.id}`
            })
            client.database.Logs.sync()
        }
    }
}