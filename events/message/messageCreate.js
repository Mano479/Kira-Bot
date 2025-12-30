const { bot } = require('../../structure/client')
const {ChannelType} = require('discord.js')
const db = require('quick.db')
const fs = require('fs').promises
module.exports = {
    name: 'messageCreate',
    once: false,

    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     */
    run: async (client, message) => {
            if (!message) return;
            if (!message.author) return;
            /*if(message.content.toLowerCase() == ("hey" || "salut" || "bonjour" || "slt" || "bjr")) {
                message.reply({content: "Salut ca va ?"})
            }*/
            if(message.channel.type != ChannelType.DM) {
            let la_db_settings = await client.database.Settings.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            let la_db_permissions = await client.database.Permissions.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            let la_db_anniversaire = await client.database.Anniversaire.findOne({where: {guild_id: `aucun_${client.user.id}`}})
            let la_db_ticket = await client.database.Ticket.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            let la_db_logs = await client.database.Logs.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            let la_db_soutien = await client.database.Soutien.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            let la_db_client = await client.database.Bot.findOne({where: {client: client.user.id}})
            let la_db_autorole = await client.database.AutoRole.findOne({where: {id_guild: `${message.guild.id}_${client.user.id}`}})
            if(la_db_client == null) {
                await client.database.Bot.create({
                    client: client.user.id
                })
                await client.database.Bot.sync()
                la_db_client = await client.database.Bot.findOne({where: {client: client.user.id}})
            } if(la_db_soutien == null) {
                await client.database.Soutien.create({
                    guild_id: `${message.guild.id}_${client.user.id}`
                })
                await client.database.Soutien.sync()
                la_db_soutien = await client.database.Soutien.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            }
            if(la_db_settings == null) {
                await client.database.Settings.create({
                    guild_id: `${message.guild.id}_${client.user.id}`,
                    lang: "fr"
                })
                await client.database.Settings.sync()
                la_db_settings = await client.database.Settings.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            }
            if(la_db_logs == null) {
                await client.database.Logs.create({
                    guild_id: `${message.guild.id}_${client.user.id}`
                })
                await client.database.Logs.sync()
                la_db_logs = await client.database.Logs.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            }
            if(la_db_ticket == null) {
                await client.database.Ticket.create({
                    guild_id: `${message.guild.id}_${client.user.id}`
                })
                await client.database.Ticket.sync()
                la_db_ticket = await client.database.Ticket.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            }
            if(la_db_permissions == null) {
                await client.database.Permissions.create({
                    guild_id: `${message.guild.id}_${client.user.id}`
                })
                await client.database.Permissions.sync()
                la_db_permissions = await client.database.Permissions.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            }
            if(la_db_anniversaire == null) {
                await client.database.Anniversaire.create({
                    guild_id: `aucun_${client.user.id}`
                })
                await client.database.Anniversaire.sync()
                la_db_anniversaire = await client.database.Anniversaire.findOne({where: {guild_id: `aucun_${client.user.id}`}})
            }
            if(la_db_autorole == null) {
                await client.database.AutoRole.create({
                    id_guild: `${message.guild.id}_${client.user.id}`
                })
                await client.database.AutoRole.sync()
                la_db_autorole = await client.database.AutoRole.findOne({where: {guild_id:  `${message.guild.id}_${client.user.id}`}})
            }
            let res = "["

            let la_db_voice = await client.database.Voice.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            if(!la_db_voice) {
                await client.database.Voice.create({
                    guild_id: `${message.guild.id}_${client.user.id}`
                })
                await client.database.Voice.sync()
                la_db_voice = await client.database.Voice.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            }
            let cc = true
            let currentMoney = JSON.parse(la_db_voice.get("users"));
            currentMoney.forEach(a => {
                if(a.user == message.author.id) {cc = false;res += `{"user": "${a.user}", "value": "${a.value}", "value_msg": "${Number(a.value_msg) + 1}"},`}
                else res += `{"user": "${a.user}", "value": "${a.value}", "value_msg": "${a.value_msg}"},`
            })
            if(cc) res += `{"user": "${message.author.id}", "value": "0", "value_msg": "1"},`
            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)

            res += "]"
            client.database.Voice.update({users: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            
            /* BADWORD A FAIRE*
            
            if(JSON.parse(la_db_badword.get("badwords") || []).includes(message.content)) return message.delete()

            */

            if(message.author.bot) return;
            let prefix = la_db_settings.get('prefix')
            if (message.content === `<@${client.user.id}>` || message.content === `<@!${client.user.id}>`) return message.reply({content: `${la_db_settings.get("lang") == "fr" ? `Mon prefix est \`${prefix}\`` : `My prefix is \`${prefix}\``}`}).catch(e => { })
            if (!message.content.startsWith(prefix) || message.content === prefix || message.content.startsWith(prefix + ' ')) prefix = `<@${client.user.id}>`
            if (!message.content.startsWith(prefix) || message.content === prefix || message.content.startsWith(prefix + ' ')) prefix = `<@!${client.user.id}>`
            if (!message.content.startsWith(prefix) || message.content === prefix || message.content.startsWith(prefix + ' ')) return;
            const args = message.content.slice(prefix.length).trim().split(/ +/g)
            const commandName = args[0].toLowerCase().normalize()
            const cmd = client.commands.get(commandName) || client.aliases.get(commandName)
            if (!cmd) return
            let language;
            language = la_db_settings.get("lang")
            try {
            args.shift()
            cmd.run(client, message, args, language, commandName)
            } catch (err) {
             console.log(err)
            }
        }
        /*else {
            let prefix = client.config.bot.prefix
            if (message.content === `<@${client.user.id}>` || message.content === `<@!${client.user.id}>`) return message.reply(`Mon prefix est \`${prefix}\``).catch(e => { })
            if (!message.content.startsWith(prefix) || message.content === prefix || message.content.startsWith(prefix + ' ')) prefix = `<@${client.user.id}>`
            if (!message.content.startsWith(prefix) || message.content === prefix || message.content.startsWith(prefix + ' ')) prefix = `<@!${client.user.id}>`
            if (!message.content.startsWith(prefix) || message.content === prefix || message.content.startsWith(prefix + ' ')) return
            const args = message.content.slice(prefix.length).trim().split(/ +/g)
            const commandName = args[0].toLowerCase().normalize()
            const cmd = client.commands.get(commandName) || client.aliases.get(commandName)
            if (!cmd) return
            let language;
            language = 'fr'
            const lang = JSON.parse(await fs.readFile(`./languages/${language}.json`, err => {if(err) {console.log(err)}}))
            try {
            args.shift()
            cmd.run(client, message, args, lang, commandName)
            } catch (err) {
             console.log(err)
            }
        }*/
        
    }
}