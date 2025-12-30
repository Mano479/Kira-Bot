const Discord = require('discord.js')

module.exports = {
    name: "guildMemberAdd",

    /**
     * 
     * @param {bot} client 
     * @param {Discord.GuildMember} member 
     */
    run: async(client, member) => {
        let db = await client.database.Invites.findOne({where: {id_guild: `${member.guild.id}_${client.user.id}`}})
        if(!db) {
            client.database.Invites.create({
                id_guild: `${member.guild.id}_${client.user.id}`,
            })
            await client.database.Invites.sync()
            db = await client.database.Invites.findOne({where: {id_guild: `${member.guild.id}_${client.user.id}`}})
        }
        let invite = (await member.guild.invites.fetch())
        .find(i => JSON.parse(db.get(`invite`).includes(i.code)))
        if(!invite) return console.log('Invite introuvable'); 
        
        let res_inviter = "["

        let inviter_db = JSON.parse(db.get("inviter")) || []
        inviter_db.push({"user": `${member.user.id}`, "inviteur": `${invite.inviter.id}`})
        inviter_db.forEach(m => {
            res_inviter += `{"user": "${m.user}", "inviteur": "${invite.inviter.id}"},`
        })
        if(res_inviter.charAt(res_inviter.length - 1) == ",") res_inviter = res_inviter.slice(0, -1)
        res_inviter += "]"

        client.database.Invites.update({inviter: res_inviter}, {where: {id_guild: `${member.guild.id}_${client.user.id}`}});

        let salon = member.guild.channels.cache.get(db.get(`joinch`))
        let actif = db.get(`join`); 
        let msg = db.get(`joinmsg`);
        let msgdm = db.get(`msgbvndm`); 
        console.log(actif, msg, salon)
        if(invite.code === member.guild.vanityURLCode){
            if(actif == "1") {
                if(salon && msg){
                    salon.send(`${member.user.username} a rejoint **via l'url personnalisé du serveur**`)
                }
            }
        }
        let total_invites = 0
        if(invite?.inviter?.id === member.user.id){
            let f = JSON.parse(db.get("invites_fake")) || [];
            let t = JSON.parse(db.get(`invites_total`));
            let f_res = "["
            let t_res = "["
            let f_is = true
            let t_is = true
            f.forEach(f1 => {
                if(f1.inviteur == invite.inviter.id) {f_is = false; f_res += `{"inviteur": "${invite.inviter.id}", "invites": "${Number(f1.invites) + 1}"},`}
                else f_res += `{"inviteur": "${f1.inviteur}", "invites": "${f1.invites}"},`
            })
            if(f_is)  f_res += `{"inviteur": "${invite.inviter.id}", "invites": "1"},`
            if(f_res.charAt(f_res.length - 1) == ",") f_res = f_res.slice(0, -1)
            f_res += "]"

            t.forEach(t1 => {
                if(t1.inviteur == invite.inviter.id) {t_is = false; t_res += `{"inviteur": "${invite.inviter.id}", "invites": "${Number(t1.invites) + 1}"},`;total_invites = Number(t1.invites) + 1}
                else t_res += `{"inviteur": "${t1.inviteur}", "invites": "${t1.invites}"},`
            })
            if(t_is)  t_res += `{"inviteur": "${invite.inviter.id}", "invites": "1"},`
            if(t_res.charAt(t_res.length - 1) == ",") t_res = t_res.slice(0, -1)
            t_res += "]"

            client.database.Invites.update({invites_fake: f_res}, {where: {id_guild: `${member.guild.id}_${client.user.id}`}})
            client.database.Invites.update({invites_total: t_res}, {where: {id_guild: `${member.guild.id}_${client.user.id}`}})
        }
        else {
            let f = JSON.parse(db.get("invites_normal")) || [];
            let t = JSON.parse(db.get(`invites_total`));
            let f_res = "["
            let t_res = "["
            let f_is = true
            let t_is = true
            f.forEach(f1 => {
                if(f1.inviteur == invite.inviter.id) {f_is = false; f_res += `{"inviteur": "${invite.inviter.id}", "invites": "${Number(f1.invites) + 1}"},`}
                else f_res += `{"inviteur": "${f1.inviteur}", "invites": "${f1.invites}"},`
            })
            if(f_is)  f_res += `{"inviteur": "${invite.inviter.id}", "invites": "1"},`
            if(f_res.charAt(f_res.length - 1) == ",") f_res = f_res.slice(0, -1)
            f_res += "]"

            t.forEach(t1 => {
                if(t1.inviteur == invite.inviter.id) {t_is = false; t_res += `{"inviteur": "${invite.inviter.id}", "invites": "${Number(t1.invites) + 1}"},`;total_invites = Number(t1.invites) + 1}
                else t_res += `{"inviteur": "${t1.inviteur}", "invites": "${t1.invites}"},`
            })
            if(t_is)  t_res += `{"inviteur": "${invite.inviter.id}", "invites": "1"},`
            if(t_res.charAt(t_res.length - 1) == ",") t_res = t_res.slice(0, -1)
            t_res += "]"

            client.database.Invites.update({invites_normal: f_res}, {where: {id_guild: `${member.guild.id}_${client.user.id}`}})
            client.database.Invites.update({invites_total: t_res}, {where: {id_guild: `${member.guild.id}_${client.user.id}`}})
        
        }

        if(msgdm == "0"){}
        else {
            member.send(
                msgdm
                ?.replace(`{member}`, `<@${member.user.id}>`)
                        ?.replace(`{memberName}`, member.user.username)
                        ?.replace(`{memberTag}`, member.user.tag)
                        ?.replace(`{memberId}`, member.user.id)
                        ?.replace(`{memberCreatedAt}`, `<t:${parseInt(member.user.createdTimestamp / 1000)}:d>`)
                        ?.replace(`{memberCreatedAgo}`, `<t:${parseInt(member.user.createdTimestamp / 1000)}:R>`)
                        ?.replace(`{guild}`, member.guild.name)
                        ?.replace(`{membersCount}`, member.guild.memberCount)
                        ?.replace(`{membersOnlineCount}`, member.guild.members.cache.filter(m => m.presence?.status === "online").size)
                        ?.replace(`{membersOfflineCount}`, member.guild.members.cache.filter(m => m.presence?.status === "offline").size)
                        ?.replace(`{membersVoiceCount}`, member.guild.members.cache.filter(m => m.voice.channel).size)
                        ?.replace(`{inviter}`, `<@${invite?.inviter?.id}>`)
                        ?.replace(`{inviterName}`, invite?.inviter?.username)
                        ?.replace(`{inviterTag}`, invite?.inviter?.tag)
                        ?.replace(`{inviterId}`, invite?.inviter?.id)
                        ?.replace(`{inviterTotalCount}`, total_invites)
                        ?.replace(`{inviterCreatedAt}`, `<t:${parseInt(invite?.inviter?.createdTimestamp / 1000)}:d>`)
            )
        }
        if(actif == "0") {}
        else {
            console.log('a')
            if(salon && msg){
                console.log('b')
                salon.send(
                    msg
                    ?.replace(`{member}`, `<@${member.user.id}>`)
                    ?.replace(`{memberName}`, member.user.username)
                    ?.replace(`{memberTag}`, member.user.tag)
                    ?.replace(`{memberId}`, member.user.id)
                    ?.replace(`{memberCreatedAt}`, `<t:${parseInt(member.user.createdTimestamp / 1000)}:d>`)
                    ?.replace(`{memberCreatedAgo}`, `<t:${parseInt(member.user.createdTimestamp / 1000)}:R>`)
                    ?.replace(`{guild}`, member.guild.name)
                    ?.replace(`{membersCount}`, member.guild.memberCount)
                    ?.replace(`{membersOnlineCount}`, member.guild.members.cache.filter(m => m.presence?.status === "online").size)
                    ?.replace(`{membersOfflineCount}`, member.guild.members.cache.filter(m => m.presence?.status === "offline").size)
                    ?.replace(`{membersVoiceCount}`, member.guild.members.cache.filter(m => m.voice.channel).size)
                    ?.replace(`{inviter}`, `<@${invite?.inviter?.id}>`)
                    ?.replace(`{inviterName}`, invite?.inviter?.username)
                    ?.replace(`{inviterTag}`, invite?.inviter?.tag)
                    ?.replace(`{inviterId}`, invite?.inviter?.id)
                    ?.replace(`{inviterTotalCount}`, total_invites)
                    ?.replace(`{inviterCreatedAt}`, `<t:${parseInt(invite?.inviter?.createdTimestamp / 1000)}:d>`)
                )
            }
        }
    }
}