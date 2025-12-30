const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
    name: "emojiUpdate",
    run: async(client, oldemoji, newemoji) => {
        console.log(oldemoji, newemoji)
        let db = await client.database.Logs.findOne({where: {guild_id: `${newemoji.guild.id}_${client.user.id}`}})
        let db1 = await client.database.Settings.findOne({where: {guild_id: `${newemoji.guild.id}_${client.user.id}`}})
        let lang = 'fr'
        if(db1) {lang = db1.get("lang")}
        if(db) {
            let channel = db.get("modlogs")
            if(channel == null || channel == "0") {}
            else {
                const action = newemoji.guild.fetchAuditLogs({
                    limit: 1, 
                    type: Discord.AuditLogEvent.EmojiUpdate
                }).then((audit) => audit.entries.first()); 
    
                let author = (await action).executor; 
                let changes = (await action).changes
                console.log(changes)
                if(changes[0].key == "name") {
                    let embed = new Discord.EmbedBuilder()
                    .setTitle(`${lang == 'fr' ? "Émoji changé" : "Emoji updated"}`)
                    .setDescription(`${lang == 'fr' ? `<@${author.id}> a modifié l'émoji ${newemoji}\n\nAncien nom: \`${changes[0].old}\`\nNouveau nom: \`${changes[0].new}\``: `<@${author.id}> updated the emoji ${newemoji}\nOld name: \`${changes[0].old}\`\nNew name: \`${changes[0].new}}\``}`)
                    .setImage(`https://cdn.discordapp.com/emojis/${newemoji.id}.webp`)
                    .setTimestamp()
                    .setColor(await util.color(client, newemoji, "logs")); 
        
                    newemoji.guild.channels.cache.get(db.get(`modlogs`))?.send({embeds: [embed]}); 

                }
            }
        }
        else {
            await client.database.Logs.create({
                guild_id: `${newemoji.guild.id}_${client.user.id}`
            })
            client.database.Logs.sync()
        }
    }
}