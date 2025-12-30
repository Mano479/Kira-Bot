const Discord = require("discord.js")
const util = require('./index')

async function Run(client) {
    let database = await client.database.Anniversaire.findOne({where: {guild_id: `aucun_${client.user.id}`}})
    if(!database) return
    let all_anniv = JSON.parse(database.get("all_aniv"))
    all_anniv.forEach(async aniv => {
        let date = new Date(`${(await past(aniv.date) == true) ? "2023" : "2022"}.${aniv.date.slice(3, 5)}.${aniv.date.slice(0, 2)}`)
        let year = date.getFullYear()
        let month = date.getMonth() + 1
        let day = date.getDate()
        let new_date = new Date()
        let new_year = new_date.getFullYear()
        let new_month = new_date.getMonth() + 1
        let new_day = new_date.getDate()
        let string1 = `${day}/${month}/${year}`
        let string2 = `${new_day}/${new_month}/${new_year}`
        if(string1 == string2) {
            let guild = client.guilds.resolve(aniv.guild)
            if(guild) {
                let db1 = await client.database.Settings.findOne({where: {guild_id: guild.id}})
                if(db1) {
                    let ch = guild.channels.cache.get(db1.get("anniv_channel"))
                    if(ch) {
                        let aniv_ch = await client.database.Anniversaire.findOne({where: {guild_id: `aucun_${client.user.id}`}})
                        let aniv_check = JSON.parse(aniv_ch.get("aniv_check"))

                        let is_aniv
                        aniv_check.forEach(b => {
                            if(b.user == aniv.user) {is_aniv = b.anniv}
                        })
                        if(is_aniv == `${new_day}/${new_month}/${new_year}`) {}
                        else {

                            let embed = new Discord.EmbedBuilder()
                            .setTitle("Anniversaire")
                            .setColor(await util.color(client, ch, "anniversaire"))
                            .setTimestamp()
                            .setDescription(`<@${aniv.user}> fête son anniversaire aujourd'hui !\nIl a maintenant ${Number(new_year) - Number(aniv.date.slice(6, 10))} ans !`)
                            ch.send({embeds: [embed]})
                        
                            let res = "["

                            aniv_check.push({"user": aniv.user, "anniv": `${new_day}/${new_month}/${new_year}`})
                            aniv_check.forEach(a => {
                                res += `{"user": "${a.user}", "anniv": "${a.anniv}"},`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)

                            res += "]"

                            client.database.Anniversaire.update({aniv_check: res}, {where:{guild_id: `aucun_${client.user.id}`}})
                        }
                    }
                }
            }
        }
    })
}

async function past(date) {
    let c = new Date()
    let a = new Date(`2022.${date.slice(3, 5)}.${date.slice(0, 2)}`)
    return a < c
}

module.exports.run = Run