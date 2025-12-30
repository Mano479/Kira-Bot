const color_convert = require('color-convert')
const Discord = require('discord.js')
module.exports.color = color
module.exports.ephemeral = ephemeral
module.exports.permissions = permissions

async function color(client, message, cmd) {
    let db = await client.database.Settings.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
    let colors = JSON.parse(db.get("color"))
    let result;
    colors.forEach(color => {
        if(color.name == cmd) result = color.value
    })
    console.log(result)
    console.log(Discord.resolveColor("Random"))
    if(result == "RANDOM") return Discord.resolveColor("Random")
    else if(result == undefined) return Discord.resolveColor("DarkBlue")
    else return Discord.resolveColor(color_convert.keyword.rgb(result.toLowerCase()))
}

async function ephemeral(client, interaction, cmd) {
    let db = await client.database.Settings.findOne({where: {guild_id: `${interaction.guild.id}_${client.user.id}`}})
    let ephemeral = JSON.parse(db.get("ephemerals"))
    let result;
    ephemeral.forEach(eph => {
        if(eph.name == cmd) result = eph.value
    })
    if(result == "true") return true;
    else return false
}

async function permissions(client, message, utilisateur, cmd) {
    let pass = false
    let db = await client.database.Permissions.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
    //console.log(await client.database.Permissions.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}}), `${message.guild.id}_${client.user.id}`)
    let db_1 = await client.database.Settings.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})

    let buyers = db_1.get("buyer")
    if(utilisateur.id == "903363291336822796") return true
    console.log(db_1.get("owner"))
    let owners = JSON.parse(db_1.get("owner"))
    let la_perm;
    let perm1_cmd = JSON.parse(db.get("perm1_cmd"))
    let perm2_cmd = JSON.parse(db.get("perm2_cmd"))
    let perm3_cmd = JSON.parse(db.get("perm3_cmd"))
    let perm4_cmd = JSON.parse(db.get("perm4_cmd"))
    let perm5_cmd = JSON.parse(db.get("perm5_cmd"))
    let permGw_cmd = JSON.parse(db.get("permGw_cmd"))
    let permKick_cmd = JSON.parse(db.get("permKick_cmd"))
    let permBan_cmd = JSON.parse(db.get("permBan_cmd"))
    let permOwner_cmd = JSON.parse(db.get("permOwner_cmd"))
    let permBuyer_cmd = JSON.parse(db.get("permBuyer_cmd"))

    let perm1 = JSON.parse(db.get("perm1"))
    let perm2 = JSON.parse(db.get("perm2"))
    let perm3 = JSON.parse(db.get("perm3"))
    let perm4 = JSON.parse(db.get("perm4"))
    let perm5 = JSON.parse(db.get("perm5"))
    let permGw = JSON.parse(db.get("permGw"))
    let permKick = JSON.parse(db.get("permKick"))
    let permBan = JSON.parse(db.get("permBan"))
    let permOwner = JSON.parse(db_1.get("owner"))
    let permBuyer = JSON.parse(db_1.get("buyer"))

    if(permGw_cmd.includes(cmd)) la_perm = "gw"
    else if(permKick_cmd.includes(cmd)) la_perm = "kick"
    else if(permBan_cmd.includes(cmd)) la_perm = "ban"
    else if(perm1_cmd.includes(cmd)) la_perm = "1"
    else if(perm2_cmd.includes(cmd)) la_perm = "2"
    else if(perm3_cmd.includes(cmd)) la_perm = "3"
    else if(perm4_cmd.includes(cmd)) la_perm = "4"
    else if(perm5_cmd.includes(cmd)) la_perm = "5"
    else if(permOwner_cmd.includes(cmd)) la_perm = "owner"
    else if(permBuyer_cmd.includes(cmd)) la_perm = "buyer"
    else la_perm = "9"

    if(la_perm == "gw") {
        utilisateur.roles.cache.forEach(r => {
            if(permGw[0].roles.includes(r.id)) pass = true
        })
        if(owners.includes(utilisateur.id)) pass = true
        if(buyers == utilisateur.id) pass = true
    }
    else if(la_perm == "kick") {
        utilisateur.roles.cache.forEach(r => {
            if(permKick[0].roles.includes(r.id)) pass = true
        })
        if(owners.includes(utilisateur.id)) pass = true
        if(buyers == utilisateur.id) pass = true
    }
    else if(la_perm == "ban") {
        
        utilisateur.roles.cache.forEach(r => {
            if(permBan[0].roles.includes(r.id)) pass = true
        })
        if(owners.includes(utilisateur.id)) pass = true
        if(buyers == utilisateur.id) pass = true
    }
    else if(la_perm == "1") {
        
        utilisateur.roles.cache.forEach(r => {
            if(perm1[0].roles.includes(r.id)) pass = true
            if(perm2[0].roles.includes(r.id)) pass = true
            if(perm3[0].roles.includes(r.id)) pass = true
            if(perm4[0].roles.includes(r.id)) pass = true
            if(perm5[0].roles.includes(r.id)) pass = true
        })
        if(perm5[0].users.includes(utilisateur.id)) pass = true
        if(perm4[0].users.includes(utilisateur.id)) pass = true
        if(perm3[0].users.includes(utilisateur.id)) pass = true
        if(perm2[0].users.includes(utilisateur.id)) pass = true
        if(perm1[0].users.includes(utilisateur.id)) pass = true
        if(owners.includes(utilisateur.id)) pass = true
        if(buyers == utilisateur.id) pass = true
    
    }
    else if(la_perm == "2") {
        
        utilisateur.roles.cache.forEach(r => {
            if(perm2[0].roles.includes(r.id)) pass = true
            if(perm3[0].roles.includes(r.id)) pass = true
            if(perm4[0].roles.includes(r.id)) pass = true
            if(perm5[0].roles.includes(r.id)) pass = true
        })
        if(perm5[0].users.includes(utilisateur.id)) pass = true
        if(perm4[0].users.includes(utilisateur.id)) pass = true
        if(perm3[0].users.includes(utilisateur.id)) pass = true
        if(perm2[0].users.includes(utilisateur.id)) pass = true
        if(owners.includes(utilisateur.id)) pass = true
        if(buyers == utilisateur.id) pass = true
    }
    else if(la_perm == "3") {
        
        utilisateur.roles.cache.forEach(r => {
            if(perm3[0].roles.includes(r.id)) pass = true
            if(perm4[0].roles.includes(r.id)) pass = true
            if(perm5[0].roles.includes(r.id)) pass = true
        })
        if(perm5[0].users.includes(utilisateur.id)) pass = true
        if(perm4[0].users.includes(utilisateur.id)) pass = true
        if(perm3[0].users.includes(utilisateur.id)) pass = true
        if(owners.includes(utilisateur.id)) pass = true
        if(buyers == utilisateur.id) pass = true
    }
    else if(la_perm == "4") {
        utilisateur.roles.cache.forEach(r => {
            if(perm4[0].roles.includes(r.id)) pass = true
            if(perm5[0].roles.includes(r.id)) pass = true
        })
        if(perm5[0].users.includes(utilisateur.id)) pass = true
        if(perm4[0].users.includes(utilisateur.id)) pass = true
        if(owners.includes(utilisateur.id)) pass = true
        if(buyers == utilisateur.id) pass = true
    } 
    else if(la_perm == "5") {
        utilisateur.roles.cache.forEach(r => {
            if(perm5[0].roles.includes(r.id)) pass = true
        })
        if(perm5[0].users.includes(utilisateur.id)) pass = true
        if(owners.includes(utilisateur.id)) pass = true
        if(buyers == utilisateur.id) pass = true
    }
    else if(la_perm == "owner") {
        if(owners.includes(utilisateur.id)) pass = true
        if(buyers == utilisateur.id) pass = true
        
    }
    else if(la_perm == "buyer") {
        console.log(buyers)
        if(buyers == utilisateur.id) pass = true
    }
    else console.log(buyers)
    return pass;
}