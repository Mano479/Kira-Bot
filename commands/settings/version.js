const config = require('../../config.json')
const util = require('../../util/index')
const fs = require('fs')
module.exports = {
    name: "version",
    aliases: [],
    description: "Permet de voir la version actuelle du bot",
    usage: "-version",
    default_perm: "buyer",
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let a = fs.readFileSync("/home/kali/Desktop/projets/1/kira/config.json", {encoding: "utf-8"})
        a = JSON.parse(a)
        console.log(config)
        console.log(a)
        message.reply({content: `${lang == 'fr' ? `Version actuelle: ${config[0]["version"]}\nVersion la plus récente: ${a[0]["version"]}` : `Current version: ${config["version"]}\nLatest version: ${a}`}`})
    }
}