const Discord = require('discord.js')
const giveawaysManager = require('../../util/giveaway')
const util = require('../../util/index')

module.exports = {
    name: "interactionCreate",
    run: async(client, i) => {
        let database = await client.database.Settings.findOne({where: {guild_id: `${i.guild.id}_${client.user.id}`}})
        let lang = database?.get("lang") || "fr"
        if(i.customId == "enter") {
            console.log("a")
            let db = await client.database.Giveaways.findOne({where: {message_id: `${i.message.id}_${client.user.id}`}})
            console.log(db)
            if(!db) return;
            if(db.get("users")?.includes(i.member.user.id)) return i.reply({content: `${lang == 'fr' ? "Tu es déjà dans le giveaway" : "You're already in the giveaway"}`, ephemeral: true})
            if(db.get("voc") == (false || undefined || "0" || null)) {}
            else if(!i.member.voice.channel) return i.reply({content: `${lang == 'fr' ? "Tu dois être en vocal pour participer à ce giveaway" : "You must be on voice to participate in this giveaway"}`, ephemeral: true})
            if(db.get("role") == (false || undefined || "0" || null)) {}
            else {
                let role = i.guild.roles.cache.get(db.get("role"))
                if(role) {
                    if(i.member.roles.cache.some(role2 => role2.id == role.id)) {

                    }
                    else {
                        return i.reply({content: `${lang == 'fr' ? `Tu dois avoir le rôle ${role.name} pour participer à ce giveaway` : `You must have the role ${role.name} to participate in this giveaway`}`, ephemeral: true})
                    }
                }
            }
            if(db.get("status") == (false || undefined || "0" || null)) {}
            else {
                let status = i.member.presence.activities.map(a => a.state);
                if(status[0] && status[0].includes(db.get("status"))) {

                }
                else return i.reply({content: `${lang == 'fr' ? `Tu dois avoir le status ${db.get("status")} pour participer à ce giveaway` : `You must have the status ${db.get("status")} to participate in this giveaway`}`, ephemeral: true})
            }
            if(db.get("user_blacklist") == (false || undefined || "0" || null)) {}
            else {
                if(i.member.user.id == db.get("user_blacklist")) return i.reply({content: `${lang == 'fr' ? "Tu ne peux pas entrer à ce giveaway !" : "You can't enter to this giveaway !"}`,ephemeral: true})
            }
            if(db.get("role_blacklist") == (false || undefined || "0" || null)) {}
            else {
                let role = i.guild.roles.cache.get(db.get("role_blacklist"))
                if(role) {
                    if(i.member.roles.cache.some(role2 => role2.id == role.id)) {
                        return i.reply({content: `${lang == 'fr' ? "Tu ne peux pas entrer à ce giveaway !" : "You can't enter to this giveaway !"}`, ephemeral: true})
                    }
                    else {
                        
                    }
                }
            }
            if(db.get("server") == (false || undefined || "0" || null)) {}
            else {
                let guild = client.guilds.resolve(db.get("server"))
                if(guild) {
                    let memb = guild.members.cache.get(i.member.user.id)
                    if(memb) {}
                    else return i.reply({content: `${lang == 'fr' ? "Tu ne peux pas entrer à ce giveaway !" : "You can't enter to this giveaway !"}`, ephemeral: true})
                }
            }
            if(db.get("invitation_required") == (false || undefined || "0" || null)) {}
            else {
                let db_invites = await client.database.Invites.findOne({where: {id_guild: `${i.guild.id}_${client.user.id}`}})
                if(!db_invites) {
                    client.database.Invites.create({
                        id_guild: i.guild.id
                    })
                    await client.database.Invites.sync()
                    db_invites = await client.database.Invites.findOne({where: {id_guild: `${i.guild.id}_${client.user.id}`}})
                }
                let total_nbr = "0"
                let total = JSON.parse(db_invites.get(`invites_total`)) || [];
                total.forEach(a => {
                    if(a.inviteur == i.member.user.id) total_nbr = a.invites
                })
                if(Number(total_nbr) >= Number(db.get("invitation_required"))) {}
                else {
                    return i.reply({content: `${lang == 'fr' ? "Tu ne peux pas entrer à ce giveaway !" : "You can't enter to this giveaway !"}`, ephemeral: true})
                }
            }
            let users1 = JSON.parse(db.get("users")) || []
            users1.push(i.member.user.id)
            let res = "["
            users1.forEach(a => {
                res += `"${a}",`
            })
            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
            res += "]"
            client.database.Giveaways.update({users: res}, {where: {message_id: `${i.message.id}_${client.user.id}`}})
            const row = new Discord.ActionRowBuilder()
            .addComponents(
                new Discord.ButtonBuilder()
                .setCustomId("enter")
                .setEmoji(db.get("emoji"))
                .setLabel(`${users1.length}`)
                .setStyle(Discord.ButtonStyle.Success), 
                new Discord.ButtonBuilder()
                .setCustomId("end")
                .setEmoji("⛔")
                .setLabel("end")
                .setStyle(Discord.ButtonStyle.Secondary), 
            ); 
            await i.update({components: [row]})
        }
        else if(i.customId == "end") {
            let db = await client.database.Giveaways.findOne({where: {message_id: `${i.message.id}_${client.user.id}`}})
            if(db.get("hostedBy") != i.member.user.id) return i.reply({content: `${lang == 'fr' ? "Tu ne peux pas terminer le giveaway" : "You can't complete the giveaway"}`, ephemeral: true})
            await client.database.Giveaways.update({time: Math.round(Date.now() / 1000)},{where: {message_id: `${i.message.id}_${client.user.id}`}})
            let gw = await client.database.Giveaways.findAll()
            gw.forEach(giv => {
                if(giv.dataValues.message_id == `${i.message.id}_${client.user.id}`) {console.log(giv.dataValues);giveawaysManager.end(client, true, {data: giv.dataValues})}
            })
            i.reply({content: `${lang == 'fr' ? "Giveaway terminé" : "Giveaway ended"}`})
        }
        else if(i.customId == "reroll") {
            let db = await client.database.Giveaways.findOne({where: {message_id: `${i.message.id}_${client.user.id}`}})
            if(db.get("hostedBy") != i.member.user.id) return i.reply({content: `${lang == 'fr' ? "Tu ne peux pas reroll le giveaway" : "You can't reroll the giveaway"}`, ephemeral: true})
            let guild = client.guilds.resolve(db.get("guild_id").split("_")[0])
            let ch = guild.channels.cache.get(db.get("channel_id"))
            let msg = ch.messages.cache.get(db.get("message_id").split("_")[0])
            let participants = JSON.parse(db.get("users")) || []
            let win = ""
            let alr = []
            for(k=0;k<db.get("winnerCount");k++){
                let rdm = participants[Math.floor(Math.random()*participants.length)]
                if(!alr.includes(rdm)) {win += `<@${rdm}>, `;alr.push(rdm)}
            }
            if(db.get("winner") == '0'){}
            else win = `<@${db.get("winner")}>, `
            let embed2 = new Discord.EmbedBuilder()
            .setTitle(`Giveaway ${lang == 'fr' ? "terminé": "ended"}`)
            .setColor(await util.color(client, msg, "giveaway"))
            .setDescription(`Prix: ${db.get("prize")}\nGagnant(s): ${win.slice(0, -2)}`)
            const row2 = new Discord.ActionRowBuilder()
            .addComponents( 
                new Discord.ButtonBuilder()
                .setCustomId("reroll")
                .setEmoji("🔁")
                .setLabel("reroll")
                .setStyle(Discord.ButtonStyle.Danger),
            );
            i.update({embeds: [embed2], components: [row2]})
            msg.channel.send({content: `${lang == 'fr' ? `Nouveau(x) gagnant(s) du giveaway \`${db.get("prize")}\`: ${win.slice(0, -2)}` : `Nouveau(x) gagnant(s) du giveaway \`${db.get("prize")}\`: ${win.slice(0, -2)}`}`})
            client.database.Giveaways.update({ended: "1"}, {where: {message_id: `${msg.id}_${client.user.id}`}})
            
        }
    }
}