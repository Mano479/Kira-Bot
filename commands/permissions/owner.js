const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
    name: "owner",
    description: "Permet d'ajouter / enlever une personne des owners",
    usage: "-owner",
    default_perm: "buyer",
    aliases: [],
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        if(!args[0]) return message.reply({content: `${lang == 'fr' ? `Owner invalide` : `Invalid owner`}`})
        let member = message.mentions.members.first() || message.guild.members.cache.get(args[0])
        if(!member) return message.reply({content: `${lang == 'fr' ? `Owner invalide` : `Invalid owner`}`})
        let db = await client.database.Permissions.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
        let owners = JSON.parse(db.get("permOwner"))
        console.log(owners[0])
        if(!owners[0].users.includes(member.id)) {
            let res = "[{\"roles\": ["
            owners[0].roles.forEach(element => {
                res += `"${element}",`
            });
            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
            res += "], \"users\": ["

            owners[0].users.forEach(element => {
                res += `"${element}",`
            })
            res += `"${member.id}"]`
            res += '}]'
            let res1 = "["
            let db_1 = await client.database.Settings.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            let a = JSON.parse(db_1.get("owner"))
            a.forEach(b => {
                res1 += `"${b}",`
            })
            res1 += `"${member.id}"`
            res1 += "]"
            client.database.Permissions.update({permOwner: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            client.database.Settings.update({owner: res1}, {where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            message.reply({content: `${lang == 'fr' ? `${member} a bien été ajouté aux owners`: `${member} successfully added to owners`}`})
        }
        else {
            let res = "[{\"roles\": ["
            owners[0].roles.forEach(element => {
                res += `"${element}",`
            });
            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
            res += "], \"users\": ["

            owners[0].users.forEach(element => {
                if(res == member.id) {}
                else res += `"${element}",`
            })
            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
            res += '}]'
            let res1 = "["
            let db_1 = await client.database.Settings.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            let a = JSON.parse(db_1.get("owner"))
            a.forEach(b => {
                if(b == member.id) {}
                else res1 += `"${b}",`
            })
            if(res1.charAt(res.length - 1) == ",") res1 = res1.slice(0, -1)

            res1 += "]"
            client.database.Permissions.update({permOwner: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            client.database.Settings.update({owner: res1}, {where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            message.reply({content: `${lang == 'fr' ? `${member} a bien été enlevé aux owners`: `${member} successfully removed to owners`}`})
        }
    }
}