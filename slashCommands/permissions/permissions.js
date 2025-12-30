const util = require('../../util/index')
const Discord = require('discord.js')

module.exports = {
    name: "permissions",
    aliases: ["perms", "perm"],
    usage: '-permissions',
    description: "Permet de voir les permissions du serveur",
    run: async(client, interaction, lang) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`, ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
        let db = await client.database.Permissions.findOne({where: {guild_id: interaction.guild.id}})
        console.log(db)
        let description = "**Perm 1**"
        let perm1 = JSON.parse(db.get("perm1"))
        perm(perm1, "Perm 2")
        let perm2 = JSON.parse(db.get("perm2"))
        perm(perm2, "Perm 3")
        let perm3 = JSON.parse(db.get("perm3"))
        perm(perm3, "Perm 4")
        let perm4 = JSON.parse(db.get("perm4"))
        perm(perm4, "Perm 5")
        let perm5 = JSON.parse(db.get("perm5"))
        perm(perm5, "Perm Giveaway")
        let perm6 = JSON.parse(db.get("permGw"))
        perm(perm6, "Perm Kick")
        let perm7 = JSON.parse(db.get("permKick"))
        perm(perm7, "Perm Ban")
        let perm8 = JSON.parse(db.get("permBan"))
        perm(perm8, "aucun")
        /*let wl = JSON.parse(db.get("wl"))
        perm(wl, "owners")
        let owners = JSON.parse((await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})).get("owner"))
        console.log(owners)
        owners.forEach(owner => {console.log(owner);description += `\n<@${owner}>`})*/
        const embed = new Discord.EmbedBuilder()
        .setTitle("Permissions")
        .setColor(await util.color(client, interaction, "permissions"))
        .setDescription(`${description}`)
        
        interaction.reply({embeds: [embed], ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
        async function perm(la_perm, next) { 
            console.log(la_perm[0].roles)       
            la_perm[0].roles.forEach(role => description += `\n${interaction.guild.roles.cache.get(role)}`)
            la_perm[0].users.forEach(user => description += `\n${interaction.guild.members.cache.get(user)}`)
            if(next == "aucun") {}
            else description += "\n\n**" + next + "**"
        } 
    }
}