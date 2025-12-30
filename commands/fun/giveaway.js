const Discord = require('discord.js')
const util = require('../../util/index')
const ms = require('ms')
const { truncate } = require('fs')
const { values } = require('lodash')
const {parseEmoji} = require('discord.js')
module.exports = {
    name: "giveaway",
    description: "Permet de créer un giveaway",
    usage: "-giveaway",
    default_perm: "gw",
    aliases: ["gw"],
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let settings = {
            prize: "Nitro",
            time: "1h",
            hostedBy_user: message.member.user.username + "#" + message.member.user.discriminator,
            hostedBy: message.member.user.id,
            role_required: "0",
            status_required: "0",
            winnersCount: "1",
            winner: "0",
            voc_required: "0",
            message_id: "",
            channel: message.channel.id,
            emoji: "🎁",
            blacklist_role: "0",
            user_blacklist: "0",
            server: "0",
            invitation_required: "0"
        }

        let panel = new Discord.EmbedBuilder()
        .setTitle(`Giveaway`)
        .setTimestamp()
        .setColor(await util.color(client, message, module.exports.name))
        .setFields(
            {
                name: `${lang == 'fr' ? "Prix": "Prize"}`,
                value: `${settings.prize}`,
                inline: true
            },
            {
                name: `${lang == 'fr' ? "Temps": "Time"}`,
                value: `${settings.time}`,
                inline: true
            },{
                name: `${lang == 'fr' ? "Salon": "Channel"}`,
                value: `${`<#${settings.channel}>`}`,
                inline: true
            },
            {
                name: `${lang == 'fr' ? 'Rôle requis' : "Required role"}`,
                value: `${settings.role_required == "0" ? `${lang == 'fr' ? "aucun" : "none"}` : `<@&${settings.role_required}>`}`,
                inline: true
            },
            {
                name: `${lang == 'fr' ? 'Status requis' : "Required status"}`,
                value: `${settings.status_required == "0" ? `${lang == 'fr' ? "aucun" : "none"}` : `${settings.status_required}`}`,
                inline: true
            },
            {
                name: `${lang == 'fr' ? 'Vocal requis' : "Required vocal"}`,
                value: `${settings.voc_required == "0" ? `${lang == 'fr' ? "non" : "none"}` : `${lang == 'fr' ? "oui": "yes"}`}`,
                inline: true
            },
            {
                name: `${lang == 'fr' ? 'Nombre de gagnant' : "Winners count"}`,
                value: `${settings.winnersCount}`,
                inline: true
            },
            {
                name: `${lang == 'fr' ? 'Gagnant prédéfini' : "Preset winner"}`,
                value: `${settings.winner == "0" ? `${lang == 'fr' ? "aucun" : "none"}` : `<@${settings.winner}>`}`,
                inline: true
            },
            {
                name: `${lang == 'fr' ? 'Émoji' : "Emoji"}`,
                value: `${settings.emoji}`,
                inline: true
            },
            {
                name: `${lang == 'fr' ? 'Rôle blacklist' : "Blacklist role"}`,
                value: `${settings.blacklist_role == "0" ? `${lang == 'fr' ? "aucun" : "none"}` : `<@&${settings.blacklist_role}>`}`,
                inline: true
            },
            {
                name: `${lang == 'fr' ? 'Utilisateur blacklist' : "Blacklist user"}`,
                value: `${settings.user_blacklist == "0" ? `${lang == 'fr' ? "aucun" : "none"}` : `<@${settings.user_blacklist}>`}`,
                inline: true
            },
            {
                name: `${lang == 'fr' ? 'Serveur requis' : "Required server"}`,
                value: `${settings.server == "0" ? `${lang == 'fr' ? "aucun" : "none"}` : `${client.guilds.resolve(settings.server) ? client.guilds.resolve(settings.server).name : "Serveur invalide"}`}`,
                inline: true
            },
            {
                name: `${lang == 'fr' ? 'Invitations requises' : "Required invites"}`,
                value: `${settings.invitation_required == "0" ? `${lang == 'fr' ? "0" : "0"}` : `${settings.invitation_required}`}`,
                inline: true
            }
        )

        const row2 = new Discord.ActionRowBuilder()
        .addComponents(
            new Discord.ButtonBuilder()
            .setCustomId("valide")
            .setLabel("Lancer")
            .setEmoji("✅")
            .setStyle(Discord.ButtonStyle.Success),
            new Discord.ButtonBuilder()
            .setCustomId("cancel")
            .setLabel(`${lang == 'fr' ? "Annulé": "Cancel"}`)
            .setEmoji("❌")
            .setStyle(Discord.ButtonStyle.Danger)
        )
        const row = new Discord.ActionRowBuilder()
			.addComponents(
				new Discord.SelectMenuBuilder()
					.setCustomId('select')
					.setPlaceholder(`${lang == "fr" ? "Choisissez une option" : "Choose an option"}`)
					.addOptions(
						{
							label: `${lang == "fr" ? "Prix" : "Prize"}`,
							description: `${lang == "fr" ? "Changer le prix du giveaway" : "Change the prize of the giveway"}`,
							value: 'prize',
						},
						{
							label: `${lang == "fr"? "Temps" : "Time"}`,
							description: `${lang == "fr" ? "Changer le temps du giveaway" : "Change the time of the giveaway"}`,
							value: 'time',
						},
						{
							label: `${lang == "fr"? "Salon" : "Channel"}`,
							description: `${lang == "fr" ? "Changer le salon du giveaway" : "Change the channel of the giveaway"}`,
							value: 'channel',
						},
                        {
                            label: `${lang == "fr" ? "Rôle" : "Role"}`,
                            description: `${lang == "fr" ? "Changer le rôle requis du giveaway" : "Change the required role of the giveaway"}`,
                            value: "role"
                        },
						{
							label: `${lang == "fr"? "Status" : "Status"}`,
							description: `${lang == "fr" ? "Changer le status requis du giveaway" : "Change the required status of the giveaway"}`,
							value: 'status',
						},
						{
							label: `${lang == "fr"? "Vocal" : "Voice"}`,
							description: `${lang == "fr" ? "Changer le status vocal requis du giveaway" : "Change the required voice status of the giveaway"}`,
							value: 'vocal',
						},
						{
							label: `${lang == "fr"? "Nombre de gagnant" : "Winners count"}`,
							description: `${lang == "fr" ? "Changer le nombre de gagnant(s) du giveaway" : "Change the number of winner(s) of the giveaway"}`,
							value: 'winnerCount',
						},
						{
							label: `${lang == "fr"? "Gagnant" : "Winner"}`,
							description: `${lang == "fr" ? "Changer le gagnant prédéfini du giveaway" : "Change the preset winner of the giveaway"}`,
							value: 'winner',
						},
                        {
							label: `${lang == "fr"? "Émoji" : "Emoji"}`,
							description: `${lang == "fr" ? "Changer l'émoji du giveaway" : "Change the emoji of the giveaway"}`,
							value: 'emoji',
						},
                        {
                            label: `${lang == "fr" ? "Rôle blacklist" : "Blaclist role"}`,
                            description: `${lang == "fr" ? "Changer le rôle blacklist du giveaway" : "Change the blacklist role of the giveaway"}`,
                            value: "bl_role"
                        },
                        {
                            label: `${lang == "fr" ? "Utilisateur blacklist" : "Blaclist user"}`,
                            description: `${lang == "fr" ? "Changer l'utilisateur blacklist du giveaway" : "Change the blacklist user of the giveaway"}`,
                            value: "bl_user"
                        },
                        {
                            label: `${lang == "fr" ? "Serveur requis" : "Required server"}`,
                            description: `${lang == "fr" ? "Changer le serveur requis du giveaway" : "Change the required server of the giveaway"}`,
                            value: "server"
                        },
                        {
                            label: `${lang == "fr" ? "Invitations requises" : "Required invites"}`,
                            description: `${lang == "fr" ? "Changer le nombre d'invitations requises du giveaway" : "Change the required invites of the giveaway"}`,
                            value: "invites"
                        }
					),
			);
        let msg_gw = await message.reply({embeds: [panel], components: [row, row2]})

        const collector10 = msg_gw.createMessageComponentCollector({ componentType: Discord.ComponentType.Button, time: 0 });

        collector10.on('collect', async i => {
            if(i.user.id != message.member.user.id) return i.reply({content: `${lang == "fr" ? "Tu ne peux pas faire ça !" : "You can't do this !"}`, ephemeral: true})
            if(i.customId == "cancel") {
                msg_gw.edit({components: []})
            }
            else if(i.customId == "valide") {
                let channel = i.guild.channels.cache.get(settings.channel)
                if(!channel) return i.reply({content: `${lang == 'fr' ? "Salon invalide" : "Invalid channel"}`, ephemeral: true})
                let role = i.guild.roles.cache.get(settings.role_required)?.id || "0"
                let winner = i.guild.members.cache.get(settings.winner)?.id || "0"
                
                let embed = new Discord.EmbedBuilder()
                .setTitle(`Giveaway`)
                .setColor(await util.color(client, message, module.exports.name))
                .setTimestamp()
                .setDescription(`Prix: ${settings.prize}\nTemps: <t:${Math.round(Number(Date.now() + ms(settings.time)) / 1000)}>\nRole requis: ${settings.role_required == "0" ? "aucun" : `<@&${settings.role_required}>`}\nStatus requis: ${settings.status_required == "0" ? "aucun" : `${settings.status_required}`}\nVocal requis: ${settings.voc_required == "0" ? "non" : "oui"}\nGagnant(s): ${settings.winnersCount}`)
                .setFooter({text: `Giveaway créé par: ${settings.hostedBy_user}`})
                const row2 = new Discord.ActionRowBuilder()
                .addComponents(
                    new Discord.ButtonBuilder()
                    .setCustomId("enter")
                    .setEmoji(settings.emoji || "🎁")
                    .setLabel("0")
                    .setStyle(Discord.ButtonStyle.Success), 
                    new Discord.ButtonBuilder()
                    .setCustomId("end")
                    .setEmoji("⛔")
                    .setLabel("end")
                    .setStyle(Discord.ButtonStyle.Secondary), 
                ); 
                
                let msg = await channel.send({embeds: [embed], components: [row2]})
                await client.database.Giveaways.create({
                    channel_id: channel.id,
                    time: Math.round(Number(Date.now() + ms(settings.time)) / 1000),
                    role: role,
                    voc: settings.voc_required,
                    status: settings.status_required,
                    winnerCount: settings.winnersCount,
                    winner: winner,
                    hostedBy: settings.hostedBy,
                    guild_id: `${message.guild.id}_${client.user.id}`,
                    message_id: `${msg.id}_${client.user.id}`,
                    prize: settings.prize,
                    ended: "0",
                    emoji: settings.emoji || "🎁",
                    role_blacklist: settings.blacklist_role,
                    user_blacklist: settings.user_blacklist,
                    server: settings.server,
                    invitation_required: settings.invitation_required
                })
                await client.database.Giveaways.sync()
                console.log(await client.database.Giveaways.find({where: {message_id: msg.id}}))
                msg_gw.edit({components: []})
                i.reply({content: `${lang == 'fr' ? "Giveaway lancé dans <#" + channel.id + ">" : "Giveaway started in <#" + channel.id + ">"}`, ephemeral: true})
            }
        })
        
        const collector = msg_gw.createMessageComponentCollector({ componentType: Discord.ComponentType.SelectMenu, time: 0 });

        collector.on('collect', async i => {
            if(i.user.id != message.member.user.id) return i.reply({content: `${lang == "fr" ? "Tu ne peux pas changer le menu de sélection" : "You can't change the selection menu"}`, ephemeral: true})
            if(i.values == "prize") {
                let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer le prix pour le giveaway " : "Please send a the prize of the giveaway"}`, ephemeral: true})
                const collector1 = msg_gw.channel.createMessageCollector({ time: 0, max: 0 });

                collector1.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != message.member.user.id) return;
                    collector1.stop()
                    settings.prize = m.content
                    m.delete()
                    await edited(msg_gw)
                })
            }
            else if(i.values == "time") {
                let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer le temps pour le giveaway " : "Please send a the time of the giveaway"}`, ephemeral: true})
                const collector1 = msg_gw.channel.createMessageCollector({ time: 0, max: 0 });

                collector1.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != message.member.user.id) return;
                    collector1.stop()
                    if(!ms(m.content)) return m.reply({content: `${lang == 'fr' ? "Temps invalide" : "Invalid time"}`, ephemeral: true})
                    settings.time = m.content
                    m.delete()
                    await edited(msg_gw)
                })
            }
            else if(i.values == "channel") {
                let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer le salon pour le giveaway " : "Please send a the channel of the giveaway"}`, ephemeral: true})
                const collector1 = msg_gw.channel.createMessageCollector({ time: 0, max: 0 });

                collector1.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != message.member.user.id) return;
                    collector1.stop()
                    let ch = m.mentions.channels.first() || m.guild.channels.cache.get(m.content)
                    if(!ch) return m.reply({content: `${lang == 'fr' ? "Salon invalide" : "Invalid channel"}`, ephemeral: true})
                    settings.channel = ch.id
                    m.delete()
                    await edited(msg_gw)
                })
            }
            else if(i.values == "role") {
                let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer le rôle requis pour le giveaway ou **cancel** pour le désactiver" : "Please send a the required role of the giveaway or **cancel** for desactivate it"}`, ephemeral: true})
                const collector1 = msg_gw.channel.createMessageCollector({ time: 0, max: 0 });

                collector1.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != message.member.user.id) return;
                    collector1.stop()
                    if(m.content.toLowerCase() == "cancel") {
                        settings.role_required = "0"
                        m.delete()
                        await edited(msg_gw)
                    }
                    else {
                        let ch = m.mentions.roles.first() || m.guild.roles.cache.get(m.content)
                        if(!ch) return m.reply({content: `${lang == 'fr' ? "Rôle invalide" : "Inavlid role"}`, ephemeral: true})
                        settings.role_required = ch.id
                        m.delete()
                        await edited(msg_gw)
                    }
                })
            }
            else if(i.values == "bl_role") {
                let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer le rôle blacklist pour le giveaway ou **cancel** pour le désactiver" : "Please send a the blacklist role of the giveaway or **cancel** for desactivate it"}`, ephemeral: true})
                const collector1 = msg_gw.channel.createMessageCollector({ time: 0, max: 0 });

                collector1.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != message.member.user.id) return;
                    collector1.stop()
                    if(m.content.toLowerCase() == "cancel") {
                        settings.blacklist_role = "0"
                        m.delete()
                        await edited(msg_gw)
                    }
                    else {
                        let ch = m.mentions.roles.first() || m.guild.roles.cache.get(m.content)
                        if(!ch) return m.reply({content: `${lang == 'fr' ? "Rôle invalide" : "Inavlid role"}`, ephemeral: true})
                        settings.blacklist_role = ch.id
                        m.delete()
                        await edited(msg_gw)
                    }
                })
            }
            else if(i.values == "bl_user") {
                let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer l'utilisateur blacklist pour le giveaway ou **cancel** pour le désactiver" : "Please send a the blacklist user of the giveaway or **cancel** for desactivate it"}`, ephemeral: true})
                const collector1 = msg_gw.channel.createMessageCollector({ time: 0, max: 0 });

                collector1.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != message.member.user.id) return;
                    collector1.stop()
                    if(m.content.toLowerCase() == "cancel") {
                        settings.user_blacklist = "0"
                        m.delete()
                        await edited(msg_gw)
                    }
                    else {
                        let ch = m.mentions.members.first() || m.guild.members.cache.get(m.content)
                        if(!ch) return m.reply({content: `${lang == 'fr' ? "Utilisateur invalide" : "Inavlid user"}`, ephemeral: true})
                        settings.user_blacklist = ch.id
                        m.delete()
                        await edited(msg_gw)
                    }
                })
            }
            else if(i.values == "status") {
                let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer le status requis pour le giveaway ou **cancel** pour le désactiver" : "Please send a the required status of the giveaway or **cancel** for desactivate it"}`, ephemeral: true})
                const collector1 = msg_gw.channel.createMessageCollector({ time: 0, max: 0 });

                collector1.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != message.member.user.id) return;
                    collector1.stop()
                    if(m.content == "0") return m.reply({content: `${lang == 'fr' ? "Status invalide" : "Invalid status"}`,ephemeral: truncate})
                    if(m.content.toLowerCase() == "cancel") {
                        settings.status_required = '0'
                        m.delete()
                        await edited(msg_gw)
                    }
                    else {
                        settings.status_required = m.content
                        m.delete()
                        await edited(msg_gw)
                    }
                })
            }
            else if(i.values == "vocal") {
                let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer **oui** pour activer l'obligation d'être en vocal pour le giveaway ou **non** pour le désactiver" : "Please send **oui** to activate the obligation to be in voice for the giveaway or **non** to deactivate it"}`, ephemeral: true})
                const collector1 = msg_gw.channel.createMessageCollector({ time: 0, max: 0 });

                collector1.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != message.member.user.id) return;
                    collector1.stop()
                    if(m.content.toLowerCase() == "oui") {
                        console.log("yes")
                        settings.voc_required = '1'
                        m.delete()
                        await edited(msg_gw)
                    }
                    else if(m.content.toLowerCase() == "non") {
                        console.log("no")
                        settings.voc_required = "0"
                        m.delete()
                        await edited(msg_gw)
                    }
                    else {
                        console.log("oups")
                        m.reply({content: `${lang == 'fr' ? "Réponse invalide" : "Invalid response"}`, ephemeral: true})
                        m.delete()
                        await edited(msg_gw)
                    }
                })
            }
            else if(i.values == "winnerCount") {
                let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer le nombre de gagnant pour le giveaway" : "Please send the number of winners for the giveaway"}`, ephemeral: true})
                const collector1 = msg_gw.channel.createMessageCollector({ time: 0, max: 0 });

                collector1.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != message.member.user.id) return;
                    collector1.stop()
                    if(Number(m.content)) {
                        settings.winnersCount = `${m.content}`
                        m.delete()
                        await edited(msg_gw)
                    }
                    else {
                        m.reply({content: `${lang == 'fr' ? "Nombre invalide" : "Invalid number"}`, ephemeral: true})
                        m.delete()
                        await edited(msg_gw)
                    }
                })
            }
            else if(i.values == "invites") {
                let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer le nombre d'invitations pour le giveaway" : "Please send the number of invites for the giveaway"}`, ephemeral: true})
                const collector1 = msg_gw.channel.createMessageCollector({ time: 0, max: 0 });

                collector1.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != message.member.user.id) return;
                    collector1.stop()
                    if(Number(m.content)) {
                        settings.invitation_required = `${m.content}`
                        m.delete()
                        await edited(msg_gw)
                    }
                    else {
                        m.reply({content: `${lang == 'fr' ? "Nombre invalide" : "Invalid number"}`, ephemeral: true})
                        m.delete()
                        await edited(msg_gw)
                    }
                })
            }
            else if(i.values == "emoji") {
                let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer l'émoji du giveaway" : "Please send the emoji of the giveaway"}`, ephemeral: true})
                const collector1 = msg_gw.channel.createMessageCollector({ time: 0, max: 0 });

                collector1.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != message.member.user.id) return;
                    collector1.stop()
                    if(parseEmoji(m.content)) {
                        console.log(parseEmoji(m.content))
                        settings.emoji = `${m.content}`
                        m.delete()
                        await edited(msg_gw)
                    }
                    else {
                        m.reply({content: `${lang == 'fr' ? "Émoji invalide" : "Invalid emoji"}`, ephemeral: true})
                        m.delete()
                        await edited(msg_gw)
                    }
                })
            }
            else if(i.values == "winner") {
                let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer le gagnant du giveaway ou **cancel** pour le désactiver" : "Please send the winner of the giveaway or **cancel** to deactivate it"}`, ephemeral: true})
                const collector1 = msg_gw.channel.createMessageCollector({ time: 0, max: 0 });

                collector1.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != message.member.user.id) return;
                    collector1.stop()
                    if(m.content.toLowerCase() == "cancel") {
                        settings.winner = "0"
                        m.delete()
                        await edited(msg_gw)
                    }
                    else {
                        let w = m.mentions.members.first() || m.guild.members.cache.get(m.content)
                        if(w) {
                            settings.winner = w.id
                            m.delete()
                            await edited(msg_gw)
                        }
                        else {
                            m.reply({content: `${lang == 'fr' ? "Utilisateur invalide" : "Invalid user"}`, ephemeral: true})
                            m.delete()
                            await edited(msg_gw)
                        }
                    }  
                })
            }
            else if(i.values == "server") {
                let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer l'id du serveur ou **cancel** pour le désactiver" : "Please send the id of the server or **cancel** to deactivate it"}`, ephemeral: true})
                const collector1 = msg_gw.channel.createMessageCollector({ time: 0, max: 0 });

                collector1.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != message.member.user.id) return;
                    collector1.stop()
                    if(m.content.toLowerCase() == "cancel") {
                        settings.server = "0"
                        m.delete()
                        await edited(msg_gw)
                    }
                    else {
                        let w = client.guilds.resolve(m.content)
                        if(w) {
                            settings.server = w.id
                            m.delete()
                            await edited(msg_gw)
                        }
                        else {
                            m.reply({content: `${lang == 'fr' ? "Serveur invalide" : "Invalid server"}`, ephemeral: true})
                            m.delete()
                            await edited(msg_gw)
                        }
                    }  
                })
            }
            /*
            else if(i.values == "annuler") {
                msg_gw.edit({components: []})
            }
            else if(i.values == "valide") {
                let channel = i.guild.channels.cache.get(settings.channel)
                if(!channel) return i.reply({content: `${lang == 'fr' ? "Salon invalide" : "Invalid channel"}`, ephemeral: true})
                let role = i.guild.roles.cache.get(settings.role_required)?.id || "0"
                let winner = i.guild.members.cache.get(settings.winner)?.id || "0"
                
                let embed = new Discord.EmbedBuilder()
                .setTitle(`Giveaway`)
                .setColor(await util.color(client, message, module.exports.name))
                .setTimestamp()
                .setDescription(`Prix: ${settings.prize}\nTemps: <t:${Math.round(Number(Date.now() + ms(settings.time)) / 1000)}>\nRole requis: ${settings.role_required == "0" ? "aucun" : `<@&${settings.role_required}>`}\nStatus requis: ${settings.status_required == "0" ? "aucun" : `${settings.status_required}`}\nVocal requis: ${settings.voc_required == "0" ? "non" : "oui"}\nGagnant(s): ${settings.winnersCount}`)
                .setFooter({text: `Giveaway créé par: ${settings.hostedBy_user}`})
                const row2 = new Discord.ActionRowBuilder()
                .addComponents(
                    new Discord.ButtonBuilder()
                    .setCustomId("enter")
                    .setEmoji(settings.emoji || "🎁")
                    .setLabel("0")
                    .setStyle(Discord.ButtonStyle.Success), 
                    new Discord.ButtonBuilder()
                    .setCustomId("end")
                    .setEmoji("⛔")
                    .setLabel("end")
                    .setStyle(Discord.ButtonStyle.Secondary), 
                ); 
                
                let msg = await channel.send({embeds: [embed], components: [row2]})
                client.database.Giveaways.create({
                    channel_id: channel.id,
                    time: Math.round(Number(Date.now() + ms(settings.time)) / 1000),
                    role: role,
                    voc: settings.voc_required,
                    status: settings.status_required,
                    winnerCount: settings.winnersCount,
                    winner: winner,
                    hostedBy: settings.hostedBy,
                    guild_id: message.guild.id,
                    message_id: msg.id,
                    prize: settings.prize,
                    ended: "0",
                    emoji: settings.emoji || "🎁",
                    role_blacklist: settings.blacklist_role,
                    user_blacklist: settings.user_blacklist,
                    server: settings.server
                })
                client.database.Giveaways.sync()
                msg_gw.edit({components: []})
                i.reply({content: `${lang == 'fr' ? "Giveaway lancé dans <#" + channel.id + ">" : "Giveaway started in <#" + channel.id + ">"}`, ephemeral: true})
            } */
        })

        async function edited(wesh) {
            let panel = new Discord.EmbedBuilder()
            .setTitle(`Giveaway`)
            .setTimestamp()
            .setColor(await util.color(client, message, module.exports.name))
            .setFields(
                {
                    name: `${lang == 'fr' ? "Prix": "Prize"}`,
                    value: `${settings.prize}`,
                    inline: true
                },
                {
                    name: `${lang == 'fr' ? "Temps": "Time"}`,
                    value: `${settings.time}`,
                    inline: true
                },{
                    name: `${lang == 'fr' ? "Salon": "Channel"}`,
                    value: `${`<#${settings.channel}>`}`,
                    inline: true
                },
                {
                    name: `${lang == 'fr' ? 'Rôle requis' : "Required role"}`,
                    value: `${settings.role_required == "0" ? `${lang == 'fr' ? "aucun" : "none"}` : `<@&${settings.role_required}>`}`,
                    inline: true
                },
                {
                    name: `${lang == 'fr' ? 'Status requis' : "Required status"}`,
                    value: `${settings.status_required == "0" ? `${lang == 'fr' ? "aucun" : "none"}` : `${settings.status_required}`}`,
                    inline: true
                },
                {
                    name: `${lang == 'fr' ? 'Vocal requis' : "Required vocal"}`,
                    value: `${settings.voc_required == "0" ? `${lang == 'fr' ? "non" : "none"}` : `${lang == 'fr' ? "oui": "yes"}`}`,
                    inline: true
                },
                {
                    name: `${lang == 'fr' ? 'Nombre de gagnant' : "Winners count"}`,
                    value: `${settings.winnersCount}`,
                    inline: true
                },
                {
                    name: `${lang == 'fr' ? 'Gagnant prédéfini' : "Preset winner"}`,
                    value: `${settings.winner == "0" ? `${lang == 'fr' ? "aucun" : "none"}` : `<@${settings.winner}>`}`,
                    inline: true
                },
                {
                    name: `${lang == 'fr' ? 'Émoji' : "Emoji"}`,
                    value: `${settings.emoji}`,
                    inline: true
                },
                {
                    name: `${lang == 'fr' ? 'Rôle blacklist' : "Blacklist role"}`,
                    value: `${settings.blacklist_role == "0" ? `${lang == 'fr' ? "aucun" : "none"}` : `<@&${settings.blacklist_role}>`}`,
                    inline: true
                },
                {
                    name: `${lang == 'fr' ? 'Utilisateir blacklist' : "Blacklist user"}`,
                    value: `${settings.user_blacklist == "0" ? `${lang == 'fr' ? "aucun" : "none"}` : `<@${settings.user_blacklist}>`}`,
                    inline: true
                },
                {
                    name: `${lang == 'fr' ? 'Serveur requis' : "Required server"}`,
                    value: `${settings.server == "0" ? `${lang == 'fr' ? "aucun" : "none"}` : `${client.guilds.resolve(settings.server) ? client.guilds.resolve(settings.server).name : "Serveur invalide"}`}`,
                    inline: true
                },
                {
                    name: `${lang == 'fr' ? 'Invitations requises' : "Required invites"}`,
                    value: `${settings.invitation_required == "0" ? `${lang == 'fr' ? "0" : "0"}` : `${settings.invitation_required}`}`,
                    inline: true
                }
            )
            wesh.edit({embeds: [panel]})
        }

        /**/
    }
}