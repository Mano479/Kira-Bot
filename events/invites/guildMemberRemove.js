const Discord = require('discord.js');
const {bot} = require('../../structure/client');

module.exports = {
    name: "guildMemberRemove", 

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
        let inviter_arr = JSON.parse(db.get(`inviter`)) || [];
        let inviter_id = null
        inviter_arr.forEach(a => {
            if(a.user == member.user.id) inviter_id = a.inviteur
        })

        
        let all_leaves = JSON.parse(db.get(`invites_leave`)) || []
        let res_leave = "["
        let res_is = true
        all_leaves.forEach(l => {
            if(l.user == inviter_id) {res_is = false;res_leave += `{"user": "${l.user}", "invites": "${Number(l.invites) + 1}"},`}
            else res_leave += `{"user": "${l.user}", "invites": "${l.invites}"},`
        })
        if(res_is) res_leave +=  `{"user": "${inviter_id}", "invites": "1"}`
        if(res_leave.charAt(res_leave.length - 1) == ",") res_leave = res_leave.slice(0, -1)
        res_leave += "]"
        console.log(res_leave)
        client.database.Invites.update({invites_leave: res_leave}, {where: {id_guild: `${member.guild.id}_${client.user.id}`}})
        
        let all_total = JSON.parse(db.get(`invites_total`))
        let res_total = "["
        let invites_total = 0
        let res_to_is = true
        all_total.forEach(l => {
            if(l.user == inviter_id) {res_to_is = false;res_total += `{"user": "${l.user}", "invites": "${Number(l.invites) - 1}"},`; invites_total = Number(l.invites) - 1}
            else res_total += `{"user": "${l.user}", "invites": "${l.invites}"},`
        })
        if(res_to_is) res_total +=  `{"user": "${inviter_id}", "invites": "1"}`

        if(res_total.charAt(res_total.length - 1) == ",") res_total = res_total.slice(0, -1)
        res_total += "]"

        client.database.Invites.update({invites_total: res_total}, {where: {id_guild: `${member.guild.id}_${client.user.id}`}});

        let salon = member.guild.channels.cache.get(db.get(`leavech`))
        let actif = db.get(`leave`)
        let msg = db.get(`leavemsg`)

        let inviter = member.guild.members.cache.get(inviter_id)
        if(actif == "0") {}
        else {
            if(salon && msg){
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
                    ?.replace(`{inviter}`, `<@${inviter_id}>`)
                    ?.replace(`{inviterName}`, inviter?.user?.username)
                    ?.replace(`{inviterTag}`, inviter?.user?.tag)
                    ?.replace(`{inviterId}`, inviter_id)
                    ?.replace(`{inviterTotalCount}`, invites_total)
                    ?.replace(`{inviterCreatedAt}`, `<t:${parseInt(inviter?.user?.createdTimestamp / 1000)}:d>`)
                )
            }
        }
    }
}