const util = require('../../util/index')
const Discord = require('discord.js')

module.exports = {
    name: "permissions",
    aliases: ["perms", "perm"],
    usage: '-permissions',
    description: "Permet de voir les permissions du serveur",
    default_perm: "5",
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let db = await client.database.Permissions.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
        let db1 = await client.database.Settings.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
        let description = "**Perm 1**"
        let perm1 = JSON.parse(db.get("perm1"))
        await perm(perm1, "Perm 2")
        let perm2 = JSON.parse(db.get("perm2"))
        await perm(perm2, "Perm 3")
        let perm3 = JSON.parse(db.get("perm3"))
        await perm(perm3, "Perm 4")
        let perm4 = JSON.parse(db.get("perm4"))
        await perm(perm4, "Perm 5")
        let perm5 = JSON.parse(db.get("perm5"))
        await perm(perm5, "Perm Giveaway")
        let perm6 = JSON.parse(db.get("permGw"))
        await perm(perm6, "Perm Kick")
        let perm7 = JSON.parse(db.get("permKick"))
        await perm(perm7, "Perm Ban")
        let perm8 = JSON.parse(db.get("permBan"))
        await perm(perm8, "Perm Owner")
        let perm9 = JSON.parse(db.get("permOwner"))
        await perm(perm9, "Buyer")
        let perm10 = db1.get("buyer")
        description += `\n<@${perm10}>`
        /*let wl = JSON.parse(db.get("wl"))
        perm(wl, "owners")
        let owners = JSON.parse((await client.database.Settings.findOne({where: {guild_id: message.guild.id}})).get("owner"))
        console.log(owners)
        owners.forEach(owner => {console.log(owner);description += `\n<@${owner}>`})*/
        const embed = new Discord.EmbedBuilder()
        .setTitle("Permissions")
        .setColor(await util.color(client, message, "permissions"))
        .setDescription(`${description}`)
        
        message.reply({embeds: [embed]})
        async function perm(la_perm, next) { 
            console.log(la_perm[0].roles)       
            la_perm[0].roles.forEach(role => description += `\n${message.guild.roles.cache.get(role)}`)
            la_perm[0].users.forEach(user => description += `\n${message.guild.members.cache.get(user)}`)
            if(next == "aucun") {}
            else description += "\n\n**" + next + "**"
        } 
    }
}