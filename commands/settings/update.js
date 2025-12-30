const {bot} = require('../../structure/client/index')
const util = require('../../util/index')
const fs = require('fs')
var exec = require('child_process').exec;

module.exports ={
    name: "update",
    aliases: [],
    description: "Permet de mettre à jour votre bot",
    usage: "-update",
    default_perm: "buyer",
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let db1 = await client.database.Bot.findOne({where: {client: client.user.id}})
        let a = fs.readFileSync("/home/pi/Desktop/projets/A NE PAS MONTRER/bot discord/Kira/config.json", {encoding: "utf-8"})
        a = JSON.parse(a)
        if(Number(a[0].version) > Number(db1.get("version"))) {
            let msg = await message.reply({content: `${lang == 'fr' ? "Votre n'est pas à jour, il va être mis à jour et redémaré" : "Your is not up to date, it will be updated and restarted"}`})
            let db = await client.database.Settings.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            /*await client.database.Settings.update({restart: "1"},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            await client.database.Settings.update({restart_channel: message.channel.id},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            let o = JSON.parse(await db.get("owner"))
            let res = ""
            o.forEach(ow => res += `${ow} `)

            let token = client.token
            client.destroy()*/
            process.exit(0)
            /*exec(`cd "/home/pi/Desktop/projets/A NE PAS MONTRER/bot discord/Kira/" && node "/home/pi/Desktop/projets/A NE PAS MONTRER/bot discord/Kira/index" 1 ${client.user.id} ${client.token} ${res}`,
            function (error, stdout, stderr) {
                if(error) {console.log("ERROR - ");console.log(error)}
                console.log(stdout)
                console.log(stderr)
            })
            process.exit(0)*/
            //new bot({partials: [ 1 ], intents: 131071, client_id: client.user.id, token: token, owners: JSON.parse(db?.get("owner"))})
        }
        else return message.reply({content: `${lang == 'fr' ? `Votre bot déjà à jour ! (version ${db1.get("version")})`: `Your bot already up to date! (version ${db1.get("version")})`}`})
    }
}