module.exports = {
    name: "inviteCreate",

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
            arr.push(invite.code)
            let result = "["
            arr.forEach(clr => {
                result += `"${clr}",`
            })
            if(result.charAt(result.length - 1) == ",") result = result.slice(0, -1)
            result += "]"
            client.database.Invites.update({invite: result}, {where: {id_guild: `${invite.guild.id}_${client.user.id}`}});
            await client.database.Invites.findOne({where: {id_guild: `${invite.guild.id}_${client.user.id}`}})
        
        }
        else {
            console.log(db.get("invite"))
        let arr = JSON.parse(db.get("invite")) || []
        arr.push(invite.code)
        let result = "["
        arr.forEach(clr => {
            result += `"${clr}",`
        })
        if(result.charAt(result.length - 1) == ",") result = result.slice(0, -1)
        result += "]"
        client.database.Invites.update({invite: result}, {where: {id_guild: `${invite.guild.id}_${client.user.id}`}});
        await client.database.Invites.findOne({where: {id_guild: `${invite.guild.id}_${client.user.id}`}})
    
        }
    }
}