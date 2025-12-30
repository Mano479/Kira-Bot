const Discord = require('discord.js')
const util = require('../../util/index')
const fs = require('fs')
const simplydjs = require('simply-djs')

module.exports = {
    name: "help",
    aliases: ["aide"],
    description: "Permet d'obtenir de l'aide sur les différentes commandes",
    usage: "-help",
    default_perm: "1",
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        const db = await client.database.Settings.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
        if(!args[0]) {
            let fun = ""
            let musique = ""
            let permissions = ""
            let settings = ""
            const subfolders = fs.readdirSync("./commands/")
            for (const category of subfolders) {
                const commandsFiles = fs.readdirSync(`./commands/${category}`).filter(file => file.endsWith('.js'))
                for (const commandFile of commandsFiles) {
                    const command = require(`../../commands/${category}/${commandFile}`)
                    console.log(category)
                    if(category == "fun") {
                        fun += `**${db.get("prefix")}${command.usage.slice(1, command.usage.length)}**\n*${command.description}*\n\n`
                    }
                    else if(category == "musique") {
                        musique += `**${db.get("prefix")}${command.usage.slice(1, command.usage.length)}**\n*${command.description}*\n\n`
                    }
                    else if(category == "settings") {
                        settings += `**${db.get("prefix")}${command.usage.slice(1, command.usage.length)}**\n*${command.description}*\n\n`
                    }
                    else if(category == "permissions") {
                        permissions += `**${db.get("prefix")}${command.usage.slice(1, command.usage.length)}**\n*${command.description}*\n\n`
                    }
                }
            }
            let embed_fun = new Discord.EmbedBuilder()
            .setTitle('Fun')
            .setColor(await util.color(client, message, module.exports.name))
            .setTimestamp()
            .setDescription(fun)
            .setFooter({text: `Page 1 / 4 || <> ${lang == 'fr' ? "obligatoire" : "required"} || [] ${lang == 'fr' ? "facultatif" : "optional"}`})


            let embed_musique = new Discord.EmbedBuilder()
            .setTitle('Musique')
            .setColor(await util.color(client, message, module.exports.name))
            .setTimestamp()
            .setDescription(musique)
            .setFooter({text: `Page 2 / 4 || <> ${lang == 'fr' ? "obligatoire" : "required"} || [] ${lang == 'fr' ? "facultatif" : "optional"}`})

            let embed_settings = new Discord.EmbedBuilder()
            .setTitle('Settings')
            .setColor(await util.color(client, message, module.exports.name))
            .setTimestamp()
            .setDescription(settings)
            .setFooter({text: `Page 3 / 4 || <> ${lang == 'fr' ? "obligatoire" : "required"} || [] ${lang == 'fr' ? "facultatif" : "optional"}`})


            let embed_permissions = new Discord.EmbedBuilder()
            .setTitle('Permissions')
            .setColor(await util.color(client, message, module.exports.name))
            .setTimestamp()
            .setDescription(permissions)
            .setFooter({text: `Page 4 / 4 || <> ${lang == 'fr' ? "obligatoire" : "required"} || [] ${lang == 'fr' ? "facultatif" : "optional"}`})


            let pages = [embed_fun, embed_musique, embed_settings, embed_permissions]

            simplydjs.embedPages(message, pages, {

            })
        }
        else {
            let cmd = client.commands.has(args[0]) || client.aliases.has(args[0])
            if(!cmd) return message.reply({content: `${lang == 'fr' ? "Commande invalide" : "Invalid command"}`})
            cmd = client.commands.get(args[0]) || client.aliases.get(args[0])
            let embed = new Discord.EmbedBuilder()
            .setTitle(`${cmd.name}`)
            .setTimestamp()
            .setFields(
                {
                    name: "Description",
                    value:`${cmd.description}`
                },
                {
                    name: `${lang == 'fr' ? "Alias" : "Aliases"}`,
                    value: `${cmd.aliases || `${lang == "fr" ? "Aucun alias" : "None aliases"}`}`
                },
                {
                    name: "Usage",
                    value: `${db.get("prefix")}${cmd.usage.slice(1, cmd.usage.length)}`
                },
                {
                    name: "Permission",
                    value: `${cmd.default_perm}`
                }
            )
            .setColor(await util.color(client, message, module.exports.name))
            message.reply({embeds: [embed]})
        }
    }
}