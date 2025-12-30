const util = require('../../util/index')
const Discord = require('discord.js')
const radio = require('../../util/radio')
const liste = [
    "nrj",
    "skyrock",
    "rapfr",
    "radio64",
    "lofi"
]
module.exports = {
    name: "set-radio",
    aliases: ["s-radio"],
    description: "Permet de changer le salon vocal et la radio",
    usage: "-set-radio",
    default_perm: "owner",
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

        let db = await client.database.Settings.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})

        let settings = {
            channel: db.get("radio_ch"),
            radio: db.get("radio"),
            token: db.get("token_radio")
        }

        let embed = new Discord.EmbedBuilder()
        .setTitle("Radio")
        .setColor(await util.color(client, message, module.exports.name))
        .setTimestamp()
        .setFields(
            {
                name: `${lang == 'fr' ? "Salon" : "Channel"}`,
                value: `${settings.channel == "0" ? `${lang == 'fr' ? "aucun": "none"}`: `<#${settings.channel}>`}`
            },
            {
                name: "Radio",
                value: `${settings.radio == "0" ? `${lang == 'fr' ? "aucun": "none"}` : `${settings.radio}`}`
            },
            {
                name: "Bot",
                value: `${settings.token ? settings.token.slice(0, settings.token.indexOf(".", 1)) + "..." : `${lang = 'fr' ? "aucun": "none"}`}`
            }
        )
        let row = new Discord.ActionRowBuilder()
        .addComponents(
            new Discord.ButtonBuilder()
            .setCustomId("radio")
            .setLabel("Radio")
            .setStyle(Discord.ButtonStyle.Success),
            new Discord.ButtonBuilder()
            .setCustomId("radio-ch")
            .setLabel("Salon")
            .setStyle(Discord.ButtonStyle.Danger),
            new Discord.ButtonBuilder()
            .setCustomId("token")
            .setLabel("Bot")
            .setStyle(Discord.ButtonStyle.Primary),
        )
        let msg = await message.reply({embeds: [embed], components: [row]})
        const collector10 = msg.createMessageComponentCollector({ componentType: Discord.ComponentType.Button, time: 0 });

        collector10.on('collect', async i => {
            if(i.user.id != message.member.user.id) return i.reply({content: `${lang == "fr" ? "Tu ne peux pas changer le menu de sélection" : "You can't change the selection menu"}`, ephemeral: true})
            if(i.customId == "radio") {
                let msg_lancer = await i.reply({content: `${lang == 'fr' ? "Veuillez envoyer la radio qui sera joué" : "Please send the voice channel where the radio will be"}`, ephemeral: true})
                const collector1 = msg.channel.createMessageCollector({ time: 0, max: 0 });

                    collector1.on('collect', async m => {
                        if(m.author.bot) return;
                        if(m.author.id != message.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                        m.delete()
                        collector1.stop()
                        if(liste.includes(m.content)) {
                            settings.radio = `${m.content}`
                            await client.database.Settings.update({radio: `${m.content}`}, {where: {guild_id: m.guild.id}})
                            embed.setFields(
                                {
                                    name: `${lang == 'fr' ? "Salon" : "Channel"}`,
                                    value: `${settings.channel == "0" ? `${lang == 'fr' ? "aucun": "none"}`: `<#${settings.channel}>`}`
                                },
                                {
                                    name: "Radio",
                                    value: `${settings.radio == "0" ? `${lang == 'fr' ? "aucun": "none"}` : `${settings.radio}`}`
                                },
                                {
                                    name: "Bot",
                                    value: `${settings.token ? settings.token.slice(0, settings.token.indexOf(".", 1)) + "..." : `${lang = 'fr' ? "aucun": "none"}`}`
                                }
                            )
                            msg.edit({embeds: [embed]})
                            radio.radio(client, message.guild, settings.token)
                        }
                        else {
                            return msg.channel.send({content: `${lang == 'fr' ? "Invalide radio ! Radio disponible: \`nrj\` / \`skyrock\` / \`rapfr\` / \`lofi\` / \`radio64\`" : "Invalid radio! Radio available: \`nrj\` / \`skyrock\` / \`rapfr\` / \`lofi\` / \`radio64\`"}`})
                        }
                    })
            }
            else if(i.customId == "radio-ch") {
                let msg_lancer = await i.reply({content: `${lang == 'fr' ? "Veuillez envoyer le salon vocale où sera la radio" : "Please send the voice channel where the radio will be"}`, ephemeral: true})
                const collector1 = msg.channel.createMessageCollector({ time: 0, max: 0 });

                    collector1.on('collect', async m => {
                        if(m.author.bot) return;
                        if(m.author.id != message.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                        m.delete()
                        collector1.stop()
                        let channel = m.mentions.channels.first() || m.guild.channels.cache.get(m.content)
                        if(channel) {
                            if(channel.type == Discord.ChannelType.GuildVoice) {
                                settings.channel = channel.id
                                await client.database.Settings.update({radio_ch: `${channel.id}`}, {where: {guild_id: m.guild.id}})
                                embed.setFields(
                                    {
                                        name: `${lang == 'fr' ? "Salon" : "Channel"}`,
                                        value: `${settings.channel == "0" ? `${lang == 'fr' ? "aucun": "none"}`: `<#${settings.channel}>`}`
                                    },
                                    {
                                        name: "Radio",
                                        value: `${settings.radio == "0" ? `${lang == 'fr' ? "aucun": "none"}` : `${settings.radio}`}`
                                    },
                                    {
                                        name: "Bot",
                                        value: `${settings.token ? settings.token.slice(0, settings.token.indexOf(".", 1)) + "..." : `${lang = 'fr' ? "aucun": "none"}`}`
                                    }
                                )
                                msg.edit({embeds: [embed]})
                                radio.radio(client, message.guild, settings.token)

                            }
                            else {
                                return msg.channel.send({content: `${lang == 'fr' ? "Invalide salon !" : "Invalid channel !"}`})
                            }
                        }
                        else {
                            return msg.channel.send({content: `${lang == 'fr' ? "Invalide salon !" : "Invalid channel !"}`})
                        }
                    })
            }
            else if(i.customId == "token") {
                console.log(i)
                let msg_lancer = await i.reply({content: `${lang == 'fr' ? "Veuillez continuer l'opération en message privé !" : "Please continue the operation in direct message!"}`, ephemeral: true})
                let sended = await i.member.send({content: `${lang == 'fr' ? "Veuillez envoyer le token du bot qui jouera sur votre serveur" : "Please send the token of the bot that will play on your server"}`})
                const collector1 = sended.channel.createMessageCollector({ time: 0, max: 0 });

                    collector1.on('collect', async m => {
                        if(m.author.bot) return;
                        if(m.author.id != message.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                        collector1.stop()
                        let client2 = new Discord.Client({intents: [Discord.GatewayIntentBits.DirectMessageReactions, Discord.GatewayIntentBits.DirectMessageTyping, Discord.GatewayIntentBits.DirectMessages,Discord.GatewayIntentBits.MessageContent, Discord.GatewayIntentBits.Guilds, Discord.GatewayIntentBits.GuildBans, Discord.GatewayIntentBits.GuildEmojisAndStickers, Discord.GatewayIntentBits.GuildIntegrations, Discord.GatewayIntentBits.GuildInvites, Discord.GatewayIntentBits.GuildMembers, Discord.GatewayIntentBits.GuildMessages, Discord.GatewayIntentBits.GuildMessageReactions, Discord.GatewayIntentBits.GuildMessageTyping, Discord.GatewayIntentBits.GuildPresences, Discord.GatewayIntentBits.GuildScheduledEvents, Discord.GatewayIntentBits.GuildVoiceStates, Discord.GatewayIntentBits.GuildWebhooks], partials: [Discord.Partials.Channel]})
                        client2.on("ready", async () => {
                            let la_guild = client2.guilds.cache.get(message.guild.id)
                            if(la_guild) sended.channel.send({content: `Token valide !`})
                            else sended.channel.send({content: `Token valide mais le bot n'est pas sur le serveur ${message.guild.name} (${message.guild.id})`})
                            client2.destroy()
                            settings.token = m.content
                            embed.setFields(
                                {
                                    name: `${lang == 'fr' ? "Salon" : "Channel"}`,
                                    value: `${settings.channel == "0" ? `${lang == 'fr' ? "aucun": "none"}`: `<#${settings.channel}>`}`
                                },
                                {
                                    name: "Radio",
                                    value: `${settings.radio == "0" ? `${lang == 'fr' ? "aucun": "none"}` : `${settings.radio}`}`
                                },
                                {
                                    name: "Bot",
                                    value: `${settings.token ? settings.token.slice(0, settings.token.indexOf(".", 1)) + "..." : `${lang = 'fr' ? "aucun": "none"}`}`
                                }
                            )
                            msg.edit({embeds: [embed]})
                            radio.radio(client, message.guild, m.content)
                            client.database.Settings.update({token_radio: m.content}, {where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                        })
                        client2.login(m.content).catch(err => {
                            sended.channel.send({content: "Token invalide (vérifier les intents)"})
                        })
                    })
            }

        })
    }
}