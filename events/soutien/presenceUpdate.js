const Discord = require('discord.js');
const {bot} = require('../../structure/client');

module.exports = {
    name: "presenceUpdate", 

    /**
     * 
     * @param {bot} client 
     * @param {Discord.Presence} oldPresence 
     * @param {Discord.Presence} newPresence 
     */
    run: async(client, oldPresence, newPresence) => {
        let db = await client.database.Soutien.findOne({where: {guild_id: `${newPresence.guild.id}_${client.user.id}`}})
        if(!db) return
        if(db.get(`soutien`) === "off") return;

        if(db.get(`soutien`) === "on"){
            let rolesoutien = db.get(`rolesoutien`); 
            if(rolesoutien === null || rolesoutien === undefined) return;
            let roles = newPresence.guild.roles.cache.get(rolesoutien);
            if(!roles) return;
            let msgsoutien = db.get(`msgsoutien`); 
            if(msgsoutien === null || msgsoutien === undefined) return;
            
            let status = newPresence.activities.map(a => a.state);
            let member = newPresence.guild.members.cache.get(newPresence.member.user.id); 
            if(!member) return;
            if(status[0] && status[0].includes(msgsoutien)){
                member.roles.add(rolesoutien, 'Soutien').catch(err => console.log(`[ERROR] - ${err}`));
            } else {
                if(member.roles.cache.some(r => r.id === rolesoutien)){
                    member.roles.remove(rolesoutien, 'Soutien').catch(err => console.log(`[ERROR] - ${err}`)); 
                }
            }
    }
}
}
