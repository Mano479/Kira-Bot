const Discord = require('discord.js')
module.exports = {
    name: "guildMemberAdd",
    once: false,
    /**
     * 
     * @param {Discord.Client} client 
     * @param {Discord.GuildMember} member 
     */
    run: async function(client, member) {
        let  db = client.database.AutoRole.findOne({where: {id_guild: `${member.guild.id}_${client.user.id}`}})
        if(db) {
            let role = member.guild.roles.cache.get(db.get("autorole"))
            if(role) {
                member.roles.add(role, "Auto-rôle Kira").catch(console.error)
            }
        }
    }
}