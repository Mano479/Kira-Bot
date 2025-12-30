module.exports = {
    name: "inviteDelete",

    /**
     * 
     * @param {bot} client 
     * @param {Discord.Invite} invite 
     */
    run: async(client, invite) => {
        let db = await client.database.Invites.findOne({where: {id_guild: `${invite.guild.id}_${client.user.id}`}})
        if(!db) {
            console.log("c")
            client.database.Invites.create({
                id_guild: `${invite.guild.id}_${client.user.id}`,
            })
            await client.database.Invites.sync()
            db = await client.database.Invites.findOne({where: {id_guild: `${invite.guild.id}_${client.user.id}`}})
            console.log(db)
            let arr = JSON.parse(db.get("invite")) || []
            let result = "["
            arr.forEach(clr => {
                if(clr == invite.code) {}
                else result += `"${clr}",`
            })
            if(result.charAt(result.length - 1) == ",") result = result.slice(0, -1)
            result += "]"
            client.database.Invites.update({invite: result}, {where: {id_guild: `${invite.guild.id}_${client.user.id}`}});
            await client.database.Invites.findOne({where: {id_guild: `${invite.guild.id}_${client.user.id}`}})
        
        }
        else {
            console.log(db.get("invite"))
            let arr = JSON.parse(db.get("invite")) || []
            let result = "["
            arr.forEach(clr => {
                if(clr == `${invite.code}`) {}
                else result += `"${clr}",`
            })
            if(result.charAt(result.length - 1) == ",") result = result.slice(0, -1)
            result += "]"
            client.database.Invites.update({invite: result}, {where: {id_guild: `${invite.guild.id}_${client.user.id}`}});
            await client.database.Invites.findOne({where: {id_guild: `${invite.guild.id}_${client.user.id}`}})
        
        }
    }
}