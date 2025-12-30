const util = require("./index")
const Discord = require("discord.js")

async function End(client, force, data) {
    let giveaway = data.data
    let database = await client.database.Settings.findOne({where: {guild_id: `${giveaway.guild_id}_${client.user.id}`}})
    let lang = database?.get("lang") || "fr"
    if(giveaway.ended == "1") return;
    if(force) {
        console.log(giveaway.guild_id.split("_")[0])
        let guild = client.guilds.resolve(giveaway.guild_id.split("_")[0])
        if(!guild) return
        let ch = guild.channels.cache.get(giveaway.channel_id)
        if(ch) {
            let msg = ch.messages.cache.get(giveaway.message_id.split("_")[0])
            if(!msg) return;
            const row2 = new Discord.ActionRowBuilder()
                .addComponents( 
                    new Discord.ButtonBuilder()
                    .setCustomId("reroll")
                    .setEmoji("🔁")
                    .setLabel("reroll")
                    .setStyle(Discord.ButtonStyle.Danger),
                );
            let participants = JSON.parse(giveaway.users) || []
            if(participants.length < 1) {
                let embed1 = new Discord.EmbedBuilder()
                .setTitle(`Giveaway ${lang == 'fr' ? "terminé": "ended"}`)
                .setColor(await util.color(client, msg, "giveaway"))
                .setDescription(`Prix: ${giveaway.prize}\nGagnant(s): aucun participant pour le giveaway`)

                msg.edit({embeds: [embed1], components: []})
                ch.send({content: `Aucun participant pour le giveaway dommage :/`})
                client.database.Giveaways.destroy({
                    where: {message_id: `${msg.id}_${client.user.id}`}
                })
                client.database.Giveaways.sync()
            }
            else {
                let win = ""
                let alr = []
                for(k=0;k<Number(giveaway.winnerCount);k++){
                    async function random() {
                        let rdm = participants[Math.floor(Math.random()*participants.length)]
                        if(!alr.includes(rdm)) {win += `<@${rdm}>, `;alr.push(rdm)}
                        else random()
                    }
                    random()
                }
                if(giveaway.winner == '0'){}
                else win = `<@${giveaway.winner}>, `
                let embed2 = new Discord.EmbedBuilder()
                .setTitle(`Giveaway ${lang == 'fr' ? "terminé": "ended"}`)
                .setColor(await util.color(client, msg, "giveaway"))
                .setDescription(`Prix: ${giveaway.prize}\nGagnant(s): ${win.slice(0, -2)}`)

                msg.edit({embeds: [embed2], components: [row2]})
                msg.channel.send({content: `${lang == 'fr' ? `Gagnant(s) du giveaway \`${giveaway.prize}\`: ${win.slice(0, -2)}\n\nLien: https://discord.com/channels/${guild.id}/${ch.id}/${msg.id}` : `Gagnant(s) du giveaway \`${giveaway.prize}\`: ${win.slice(0, -2)}\n\nLien: https://discord.com/channels/${guild.id}/${ch.id}/${msg.id}`}`})
                client.database.Giveaways.update({ended: "1"}, {where: {message_id: `${msg.id}_${client.user.id}`}})
            }
        }
    }
    if(Math.round(Date.now() / 1000) >= Math.round(new Date(giveaway.time * 1000).getTime() / 1000)) {
        let guild = client.guilds.resolve(giveaway.guild_id)
        if(!guild) return
        let ch = guild.channels.cache.get(giveaway.channel_id)
        if(ch) {
            let msg = ch.messages.cache.get(giveaway.message_id)
            if(!msg) return;
            const row2 = new Discord.ActionRowBuilder()
                .addComponents( 
                    new Discord.ButtonBuilder()
                    .setCustomId("reroll")
                    .setEmoji("🔁")
                    .setLabel("reroll")
                    .setStyle(Discord.ButtonStyle.Danger),
                );
            let participants = JSON.parse(giveaway.users) || []
            if(participants.length < 1) {
                let embed1 = new Discord.EmbedBuilder()
                .setTitle(`Giveaway ${lang == 'fr' ? "terminé": "ended"}`)
                .setColor(await util.color(client, msg, "giveaway"))
                .setDescription(`Prix: ${giveaway.prize}\nGagnant(s): aucun participant pour le giveaway`)

                msg.edit({embeds: [embed1], components: []})
                ch.send({content: `Aucun participant pour le giveaway dommage :/`})
                client.database.Giveaways.destroy({
                    where: {message_id: `${msg.id}_${client.user.id}`}
                })
                client.database.Giveaways.sync()
            }
            else {
                let win = ""
                let alr = []
                for(k=0;k<Number(giveaway.winnerCount);k++){
                    async function random() {
                        let rdm = participants[Math.floor(Math.random()*participants.length)]
                        if(!alr.includes(rdm)) {win += `<@${rdm}>, `;alr.push(rdm)}
                        else random()
                    }
                    random()
                    
                }
                if(giveaway.winner == '0'){}
                else win = `<@${giveaway.winner}>, `
                let embed2 = new Discord.EmbedBuilder()
                .setTitle(`Giveaway ${lang == 'fr' ? "terminé": "ended"}`)
                .setColor(await util.color(client, msg, "giveaway"))
                .setDescription(`Prix: ${giveaway.prize}\nGagnant(s): ${win.slice(0, -2)}`)

                msg.edit({embeds: [embed2], components: [row2]})
                msg.channel.send({content: `${lang == 'fr' ? `Gagnant(s) du giveaway \`${giveaway.prize}\`: ${win.slice(0, -2)}\n\nLien: https://discord.com/channels/${guild.id}/${ch.id}/${msg.id}` : `Gagnant(s) du giveaway \`${giveaway.prize}\`: ${win.slice(0, -2)}\n\nLien: https://discord.com/channels/${guild.id}/${ch.id}/${msg.id}`}`})
                client.database.Giveaways.update({ended: "1"}, {where: {message_id: `${msg.id}_${client.user.id}`}})
            }
        }
        else {

        }
    }
    
}

module.exports.end = End