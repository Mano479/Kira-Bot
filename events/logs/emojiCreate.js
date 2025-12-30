const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
    name: "emojiCreate",
    run: async(client, emoji) => {
        console.log(emoji)
        let db = await client.database.Logs.findOne({where: {guild_id: `${emoji.guild.id}_${client.user.id}`}})
        let db1 = await client.database.Settings.findOne({where: {guild_id: `${emoji.guild.id}_${client.user.id}`}})
        let lang = 'fr'
        if(db1) {lang = db1.get("lang")}
        if(db) {
            let channel_db = db.get("modlogs")
            if(channel_db== null || channel_db == "0") {}
            else {
                const action = emoji.guild.fetchAuditLogs({
                    limit: 1, 
                    type: Discord.AuditLogEvent.EmojiCreate
                }).then((audit) => audit.entries.first()); 
    
                let author = (await action)?.executor

    
                let embed = new Discord.EmbedBuilder()
                .setTitle(`${lang == 'fr' ? "Nouvel émoji" : "New emoji"}`)
                .setDescription(`${lang == 'fr' ? `${emoji} a été créé par <@${author.id}>\nNom: ${emoji.name}\nId: ${emoji.id}\nAnimé: ${emoji.animated == true ? "oui": "non"}`: `${emoji} was created by <@${author.id}>\nName: ${emoji.name}\nId: ${emoji.id}\nAnimated: ${emoji.animated == true ? "yes" : "no"}`}`)
                .setTimestamp()
                .setImage(`https://cdn.discordapp.com/emojis/${emoji.id}.webp`)
                .setColor(await util.color(client, emoji, "logs")); 
                emoji.guild.channels.cache.get(db.get(`modlogs`))?.send({embeds: [embed]}); 
            }
        }
        else {
            await client.database.Logs.create({
                guild_id: `${emoji.guild.id}_${client.user.id}`
            })
            client.database.Logs.sync()
        }
    }
}