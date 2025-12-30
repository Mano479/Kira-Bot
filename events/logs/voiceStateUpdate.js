const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
    name: "voiceStateUpdate",
    run: async(client, oldMember, newMember) => {
        let db = await client.database.Logs.findOne({where: {guild_id: `${newMember.guild.id}_${client.user.id}`}})
        let db1 = await client.database.Settings.findOne({where: {guild_id: `${newMember.guild.id}_${client.user.id}`}})
        let lang = 'fr'
        if(db1) {lang = db1.get("lang")}
        if(db) {
            if(db.get("voicelogs") == null || db.get("voicelogs") == "0") {}
            else {
                if(oldMember.channelId == null) {
                    if(newMember.channelId != null) {
                        let embed = new Discord.EmbedBuilder()
                        .setTitle(`${lang == 'fr' ? `Nouveau join` : "New join"}`)
                        .setColor(await util.color(client, newMember, "logs"))
                        .setTimestamp()
                        .setDescription(`${lang == 'fr' ? `<@${newMember.id}> a rejoins le salon vocal <#${newMember.channelId}>\n\nMute micro: ${newMember.selfMute == true ? "oui": "non"}\nMute casque: ${newMember.selfDeaf == true ? "oui" : "non"}\nVidéo: ${newMember.selfVideo == true ? "oui": "non"}\nStreaming: ${newMember.streaming == true ? "oui": "non"}` : ``}`)
                        newMember.guild.channels.cache.get(db.get('voicelogs'))?.send({embeds: [embed]})
                    }
                }
                else {
                    if(newMember.channelId == null) {
                        let embed = new Discord.EmbedBuilder()
                        .setTitle(`${lang == 'fr' ? `Nouveau leave` : "New leave"}`)
                        .setColor(await util.color(client, newMember, "logs"))
                        .setTimestamp()
                        .setDescription(`${lang == 'fr' ? `<@${newMember.id}> a quitté le salon vocal <#${oldMember.channelId}>\nIl était:\n\nMute micro: ${oldMember.selfMute == true ? "oui": "non"}\nMute casque: ${oldMember.selfDeaf == true ? "oui" : "non"}\nVidéo: ${oldMember.selfVideo == true ? "oui": "non"}\nStreaming: ${oldMember.streaming == true ? "oui": "non"}` : ``}`)
                        newMember.guild.channels.cache.get(db.get('voicelogs'))?.send({embeds: [embed]})
                    }
                    else {
                        if(oldMember.channelId == newMember.channelId) {
                            let changes = ""
                            if(oldMember.selfDeaf != newMember.selfDeaf) changes = `Mute casque: ${newMember.selfDeaf == true ? "activé" : "désactivé"}`
                            if(oldMember.selfMute != newMember.selfMute) changes = `Mute micro: ${newMember.selfMute == true ? "activé" : "désactivé"}`
                            if(oldMember.selfVideo != newMember.selfVideo) changes = `Vidéo: ${newMember.selfVideo == true ? "activé" : "désactivé"}`
                            if(oldMember.streaming != newMember.streaming) changes = `Streaming: ${newMember.streaming == true ? "activé" : "désactivé"}`
                            let embed = new Discord.EmbedBuilder()
                            .setTitle(`${lang == 'fr' ? `Nouveau changement` : "New update"}`)
                            .setColor(await util.color(client, newMember, "logs"))
                            .setTimestamp()
                            .setDescription(`${lang == 'fr' ? `<@${newMember.id}> est dans le salon vocal <#${oldMember.channelId}>\n${changes}` : `<@${newMember.id}> is in the channel <#${oldMember.channelId}>`}\n${changes}`)
                            newMember.guild.channels.cache.get(db.get('voicelogs'))?.send({embeds: [embed]})
                        }
                        else {
                            let embed = new Discord.EmbedBuilder()
                            .setTitle(`${lang == 'fr' ? `Nouveau changement` : "New update"}`)
                            .setColor(await util.color(client, newMember, "logs"))
                            .setTimestamp()
                            .setDescription(`${lang == 'fr' ? `<@${newMember.id}> a changé de vocal\n\nAncien vocal: <#${oldMember.channelId}>\nNouveau vocal: <#${newMember.channelId}>` : `<@${newMember.id}> changed voice channel\n\nOld voice: <#${oldMember.channelId}>\nNew voice: <#${newMember.channelId}>`}`)
                            newMember.guild.channels.cache.get(db.get('voicelogs'))?.send({embeds: [embed]})
                        }
                    }
                }
            }
        } else {
            await client.database.Logs.create({
                guild_id: `${newMember.guild.id}_${client.user.id}`
            })
            client.database.Logs.sync()
        }
    }
}