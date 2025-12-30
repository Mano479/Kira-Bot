const Discord = require('discord.js')
const util = require('../../util/index')
const liste = {
    "1": "perm1",
    "2": "perm2",
    "3": "perm3",
    "4": "perm4",
    "5": "perm5",
    "gw": "permGw",
    "ban": "permBan",
    "kick": "permKick",
    "giveaway": "permGw"
}
module.exports = {
    name: 'setperm',
    aliases: ["setpermissions", "setpermission"],
    description: "Changer une permission",
    usage: "-setperm <add/remove> <permissions> <role/user>",
    default_perm: "owner",
    run: async(client, message, args, lang) => {
        let la_db_settings = await client.database.Settings.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
            let la_db_permissions = await client.database.Permissions.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            let user_role
            let perm
            let r
            const embed = new Discord.EmbedBuilder()
            .setTimestamp()
            .setColor(await util.color(client, message, module.exports.name))
            .setTitle(`${lang == 'fr' ? "Configurer les permissions" : "Config permissions"}`)
            .setDescription(`${lang == 'fr' ? "Vous pouvez ajouter / enelever un utilisateur / rôle d'une permission grâce au menu déroulant.\n\nUtilisateur / rôle: \`aucune\`\nPermission: \`aucune\`" : "You can add / remove an user / role from a permission using the drop-down menu.\n\nUser / role: \`no\`\nPermission: \`no\`"}`)
            
            const row = new Discord.ActionRowBuilder()
			.addComponents(
				new Discord.SelectMenuBuilder()
					.setCustomId('select')
					.setPlaceholder(`${lang == "fr" ? "Choisissez une option" : "Choose an option"}`)
					.addOptions(
						{
							label: `${lang == "fr" ? "Utilisateur / rôle" : "User / role"}`,
							description: `${lang == "fr" ? "Changer l'utilisateur / rôle" : "Change the user / role"}`,
							value: 'user',
						},
						{
							label: `${lang == "fr"? "Permission" : "Permission"}`,
							description: `${lang == "fr" ? "Changer la permission" : "Change the permission"}`,
							value: 'permission',
						},
                        {
                            label: `${lang == 'fr' ? "Ajouter" : "Add"}`,
                            description: `${lang == 'fr' ? "Ajouter l'utilisateur / rôle à la permission" : "Add user / role to permission"}`,
                            value: "ajouter"
                        },
                        {
                            label: `${lang == 'fr' ? `Enlever` : "Remove"}`,
                            description: `${lang == "fr" ? "Supprime l'utilisateur / rôle à la permission" : "Remove user / role to permission"}`,
                            value: "remove"
                        }
					),
			);
            
            let msg = await message.reply({embeds: [embed], components: [row]})

            const collector = msg.createMessageComponentCollector({ componentType: Discord.ComponentType.SelectMenu, time: 0 });

            collector.on('collect', async i => {
                if(i.user.id != message.member.user.id) return i.reply({content: `${lang == "fr" ? "Tu ne peux pas changer le menu de sélection" : "You can't change the selection menu"}`, ephemeral: true})
                if(i.values == "user") {
                    i.reply({content: `${lang == "fr" ? `Veuillez envoyer l'utilisateur / rôle`: `Please send the user / role`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                    const collector2 = msg.channel.createMessageCollector({ time: 0, max: 0 });

                    collector2.on('collect', async m => {
                        if(m.author.bot) return;
                        if(m.author.id != message.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                        collector2.stop()
                        i.deleteReply()
                        r = "role"
                        let user = m.mentions.members.first()?.id || m.guild.members.cache.get(m.content)?.id
                        if(!user) user = m.mentions.roles.first()?.id || m.guild.roles.cache.get(m.content)?.id
                        else r = "user"
                        if(!user) return m.reply({content: `${lang == "fr" ? "Utilisateur / rôle invalide" : "Invalid user / role"}`, ephemeral: await util.ephemeral(client, m, module.exports.name)})
                        user_role = user
                        m.delete()
                        embed.setDescription(`${lang == 'fr' ? `Vous pouvez ajouter / enelever un utilisateur / rôle d'une permission grâce au menu déroulant.\n\nUtilisateur / rôle: ${user_role ? r == "user" ? `<@${user_role}>` : `<@&${user_role}>` : `${lang == "fr" ? "aucune" : "no"}`}\nPermission: \`${perm || `${lang == "fr" ? "aucune" : "no"}`}\`` : `You can add / remove an user / role from a permission using the drop-down menu.\n\nUser / role: ${user_role ? r == "user" ? `<@${user_role}>` : `<@!${user_role}>` : `${lang == "fr" ? "aucune" : "no"}`}\nPermission: \`${perm || `${lang == "fr" ? "aucune" : "no"}`}\``}`)
                        msg.edit({embeds: [embed], components: [row]})
                    })
                }
                else if(i.values == "permission") {
                    i.reply({content: `${lang == "fr" ? `Veuillez envoyer la permission`: `Please send the permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                    const collector2 = msg.channel.createMessageCollector({ time: 0, max: 0 });

                    collector2.on('collect', async m => {
                        if(m.author.bot) return;
                        if(m.author.id != message.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                        collector2.stop()
                        i.deleteReply()
                        if(!liste[m.content.toLowerCase()]) return m.reply({content: `${lang == "fr" ? "Permission invalide" : "Invalid permission"}`, ephemeral: await util.ephemeral(client, m, module.exports.name)})
                        m.delete()
                        perm = m.content.toLowerCase()
                        embed.setDescription(`${lang == 'fr' ? `Vous pouvez ajouter / enelever un utilisateur / rôle d'une permission grâce au menu déroulant.\n\nUtilisateur / rôle: ${user_role ? r == "user" ? `<@${user_role}>` : `<@&${user_role}>` : `${lang == "fr" ? "aucune" : "no"}`}\nPermission: \`${perm || `${lang == "fr" ? "aucune" : "no"}`}\`` : `You can add / remove an user / role from a permission using the drop-down menu.\n\nUser / role: ${user_role ? r == "user" ? `<@${user_role}>` : `<@!${user_role}>` : `${lang == "fr" ? "aucune" : "no"}`}\nPermission: \`${perm || `${lang == "fr" ? "aucune" : "no"}`}\``}`)
                        msg.edit({embeds: [embed], components: [row]})
                    })
                }
                else if(i.values == "ajouter") {
                    if(!perm) return i.reply({content: `${lang == "fr" ? "Permission invalide" : "Invalid permission"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                    let user = message.guild.members.cache.get(user_role)
                    if(user) {
                        if(perm == "1") {
                            let perm_ok = JSON.parse(la_db_permissions.get("perm1"))
                            if(perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            res += `"${user.id}"]`
                            res += '}]'
                            console.log(res)
                            client.database.Permissions.update({perm1: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission 1` : `${user} successfully added to permission 1`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                        } else if(perm == "2") {
                            let perm_ok = JSON.parse(la_db_permissions.get("perm2"))
                            if(perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            res += `"${user.id}"]`
                            res += '}]'
                            console.log(res)
                            client.database.Permissions.update({perm2: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission 2` : `${user} successfully added to permission 2`}`})
                        } else if(perm == "3") {
                            let perm_ok = JSON.parse(la_db_permissions.get("perm3"))
                            if(perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            res += `"${user.id}"]`
                            res += '}]'
                            console.log(res)
                            client.database.Permissions.update({perm3: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission 3` : `${user} successfully added to permission 3`}`})
                        } else if(perm == "4") {
                            let perm_ok = JSON.parse(la_db_permissions.get("perm4"))
                            if(perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            res += `"${user.id}"]`
                            res += '}]'
                            console.log(res)
                            client.database.Permissions.update({perm4: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission 4` : `${user} successfully added to permission 4`}`})
                        }
                        else if(perm == '5') {
                            let perm_ok = JSON.parse(la_db_permissions.get("perm5"))
                            if(perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            res += `"${user.id}"]`
                            res += '}]'
                            console.log(res)
                            client.database.Permissions.update({perm5: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission 5` : `${user} successfully added to permission 5`}`})
                        }
                        else if(perm == "gw") {
                            let perm_ok = JSON.parse(la_db_permissions.get("permGw"))
                            if(perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            res += `"${user.id}"]`
                            res += '}]'
                            console.log(res)
                            client.database.Permissions.update({permGw: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission giveaway` : `${user} successfully added to permission giveaway`}`})
                        }
                        else if(perm == "kick") {
                            let perm_ok = JSON.parse(la_db_permissions.get("permKick"))
                            if(perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            res += `"${user.id}"]`
                            res += '}]'
                            console.log(res)
                            client.database.Permissions.update({permKick: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission kick` : `${user} successfully added to permission kick`}`})
                        }
                        else if(perm == 'ban') {
                            let perm_ok = JSON.parse(la_db_permissions.get("permBan"))
                            if(perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            res += `"${user.id}"]`
                            res += '}]'
                            console.log(res)
                            client.database.Permissions.update({permBan: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission ban` : `${user} successfully added to permission ban`}`})
                        }
                    }
                    else {
                        let role = message.guild.roles.cache.get(user_role)
                        if(!role) return i.reply({content: `${lang == "fr" ? "Utilisateur / rôle invalide" : "Invalid user / role"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                        if(perm == "1") {
                            let perm_ok = JSON.parse(la_db_permissions.get("perm1"))
                            if(perm_ok[0].roles.includes(role.id)) return i.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm_ok[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm1: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission 1` : `${role} successfully added to permission 1`}`})
                        }
                        else if(perm == "2") {
                            let perm_ok = JSON.parse(la_db_permissions.get("perm2"))
                            if(perm_ok[0].roles.includes(role.id)) return i.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm_ok[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm2: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission 2` : `${role} successfully added to permission 2`}`})
                        }
                        else if(perm == "3") {
                            let perm_ok = JSON.parse(la_db_permissions.get("perm3"))
                            if(perm_ok[0].roles.includes(role.id)) return i.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm_ok[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm3: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission 3` : `${role} successfully added to permission 3`}`})
                        }
                        else if(perm == "4") {
                            let perm_ok = JSON.parse(la_db_permissions.get("perm4"))
                            if(perm_ok[0].roles.includes(role.id)) return i.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm_ok[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm4: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission 4` : `${role} successfully added to permission 4`}`})
                        }
                        else if(perm == "5") {
                            let perm_ok = JSON.parse(la_db_permissions.get("perm5"))
                            if(perm_ok[0].roles.includes(role.id)) return i.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm_ok[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm5: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission 5` : `${role} successfully added to permission 5`}`})
                        }
                        else if(perm == "gw") {
                            let perm_ok = JSON.parse(la_db_permissions.get("permGw"))
                            if(perm_ok[0].roles.includes(role.id)) return i.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm_ok[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({permGw: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission giveaway` : `${role} successfully added to permission giveaway`}`})
                        }
                        else if(perm == "kick") {
                            let perm_ok = JSON.parse(la_db_permissions.get("permKick"))
                            if(perm_ok[0].roles.includes(role.id)) return i.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm_ok[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({permKick: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission kick` : `${role} successfully added to permission kick`}`})
                        }
                        else if(perm == "ban") {
                            let perm_ok = JSON.parse(la_db_permissions.get("permBan"))
                            if(perm_ok[0].roles.includes(role.id)) return i.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm_ok[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({permBan: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission ban` : `${role} successfully added to permission ban`}`})
                        }
                    }
                }
                else if(i.values == "remove") {
                    if(!perm) return i.reply({content: `${lang == "fr" ? "Permission invalide" : "Invalid permission"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                    let user = i.guild.members.cache.get(user_role)
                    if(user) {
                        if(perm == "1") {
                            let perm_ok = JSON.parse(la_db_permissions.get("perm1"))
                            if(!perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                if(element == user.id) {}
                                else res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm1: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été enlever à la permission 1` : `${user} successfully delete of permission 1`}`})
                        }
                        else if(perm == "2") {
                            let perm_ok = JSON.parse(la_db_permissions.get("perm2"))
                            if(!perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                if(element == user.id) {}
                                else res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm2: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été enlever à la permission 2` : `${user} successfully delete of permission 2`}`})
                        }
                        else if(perm == "3") {
                            let perm_ok = JSON.parse(la_db_permissions.get("perm3"))
                            if(!perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                if(element == user.id) {}
                                else res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm3: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été enlever à la permission 3` : `${user} successfully delete of permission 3`}`})
                        }
                        else if(perm == "4") {
                            let perm_ok = JSON.parse(la_db_permissions.get("perm4"))
                            if(!perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                if(element == user.id) {}
                                else res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm4: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été enlever à la permission 4` : `${user} successfully delete of to permission 4`}`})
                        }
                        else if(perm == "5") {
                            let perm_ok = JSON.parse(la_db_permissions.get("perm5"))
                            if(!perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                if(element == user.id) {}
                                else res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm5: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été enlever à la permission 5` : `${user} successfully delete of permission 5`}`})
                        }
                        else if(perm == "giveaway") {
                            let perm_ok = JSON.parse(la_db_permissions.get("permGw"))
                            if(!perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                if(element == user.id) {}
                                else res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({permGw: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été enlever à la permission giveaway` : `${user} successfully delete of permission giveaway`}`})
                        }
                        else if(perm == "gw") {
                            let perm_ok = JSON.parse(la_db_permissions.get("permGw"))
                            if(!perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                if(element == user.id) {}
                                else res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({permGw: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été enlever à la permission giveaway` : `${user} successfully delete of permission giveaway`}`})
                        }
                        else if(perm == "Kick") {
                            let perm_ok = JSON.parse(la_db_permissions.get("permKick"))
                            if(!perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                if(element == user.id) {}
                                else res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({permKick: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été enlever à la permission kick` : `${user} successfully delete of permission kick`}`})
                        }
                        else if(perm == "ban") {
                            let perm_ok = JSON.parse(la_db_permissions.get("permBan"))
                            if(!perm_ok[0].users.includes(user.id)) return i.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm_ok[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm_ok[0].users.forEach(element => {
                                if(element == user.id) {}
                                else res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({permBan: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            return i.reply({content: `${lang == "fr" ? `${user} a bien été enlever à la permission ban` : `${user} successfully delete of permission ban`}`})
                        }
                    }
                    else {
                        let role = message.guild.roles.cache.get(user_role)
                        if(!role) return i.reply({content: `${lang == "fr" ? "Utilisateur / rôle invalide" : "Invalid user / role"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                    }
                }
            })

            /*if(args[0] == "add") {
                if(liste[args[1]]) {
                    let role = message.mentions.roles.first() || message.guild.roles.cache.get(args[2])
                    if(!role) {
                        let user = message.mentions.members.first() || message.guild.members.cache.get(args[2])
                        if(!user) {
                            return message.reply({content: `${lang == "fr" ? "Mauvaise utilisation: " + la_db_settings.prefix + "setperm <add/remove> <1/2/3/4/5/giveaway/kick/ban> <role/user>" : "Bad use: " + la_db_settings.prefix + "setperm <1/2/3/4/5/giveaway/kick/ban> <role/user>"}`})
                        }
                        else {
                            if(args[1] == "1") {
                                let perm = JSON.parse(la_db_permissions.get("perm1"))
                                if(perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    res += `"${element}",`
                                })
                                res += `"${user.id}"]`
                                res += '}]'
                                console.log(res)
                                client.database.Permissions.update({perm1: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission 1` : `${user} successfully added to permission 1`}`})
                            } else if(args[1] == "2") {
                                let perm = JSON.parse(la_db_permissions.get("perm2"))
                                if(perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    res += `"${element}",`
                                })
                                res += `"${user.id}"]`
                                res += '}]'
                                console.log(res)
                                client.database.Permissions.update({perm2: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission 2` : `${user} successfully added to permission 2`}`})
                            } else if(args[1] == "3") {
                                let perm = JSON.parse(la_db_permissions.get("perm3"))
                                if(perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    res += `"${element}",`
                                })
                                res += `"${user.id}"]`
                                res += '}]'
                                console.log(res)
                                client.database.Permissions.update({perm3: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission 3` : `${user} successfully added to permission 3`}`})
                            } else if(args[1] == "4") {
                                let perm = JSON.parse(la_db_permissions.get("perm4"))
                                if(perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    res += `"${element}",`
                                })
                                res += `"${user.id}"]`
                                res += '}]'
                                console.log(res)
                                client.database.Permissions.update({perm4: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission 4` : `${user} successfully added to permission 4`}`})
                            }
                            else if(args[1] == '5') {
                                let perm = JSON.parse(la_db_permissions.get("perm5"))
                                if(perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    res += `"${element}",`
                                })
                                res += `"${user.id}"]`
                                res += '}]'
                                console.log(res)
                                client.database.Permissions.update({perm5: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission 5` : `${user} successfully added to permission 5`}`})
                            }
                            else if(args[1].toLowerCase() == "giveaway") {
                                let perm = JSON.parse(la_db_permissions.get("permGw"))
                                if(perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    res += `"${element}",`
                                })
                                res += `"${user.id}"]`
                                res += '}]'
                                console.log(res)
                                client.database.Permissions.update({permGw: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission giveaway` : `${user} successfully added to permission giveaway`}`})
                            }
                            else if(args[1].toLowerCase() == "gw") {
                                let perm = JSON.parse(la_db_permissions.get("permGw"))
                                if(perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    res += `"${element}",`
                                })
                                res += `"${user.id}"]`
                                res += '}]'
                                console.log(res)
                                client.database.Permissions.update({permGw: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission giveaway` : `${user} successfully added to permission giveaway`}`})
                            }
                            else if(args[1].toLowerCase() == "kick") {
                                let perm = JSON.parse(la_db_permissions.get("permKick"))
                                if(perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    res += `"${element}",`
                                })
                                res += `"${user.id}"]`
                                res += '}]'
                                console.log(res)
                                client.database.Permissions.update({permKick: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission kick` : `${user} successfully added to permission kick`}`})
                            }
                            else if(args[1].toLowerCase() == 'ban') {
                                let perm = JSON.parse(la_db_permissions.get("permBan"))
                                if(perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} a déjà cette permission` : `${user.user.username} already has this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    res += `"${element}",`
                                })
                                res += `"${user.id}"]`
                                res += '}]'
                                console.log(res)
                                client.database.Permissions.update({permBan: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission ban` : `${user} successfully added to permission ban`}`})
                            }
                        }
                    }
                    else {
                        if(args[1] == "1") {
                            let perm = JSON.parse(la_db_permissions.get("perm1"))
                            if(perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm1: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission 1` : `${role} successfully added to permission 1`}`})
                        }
                        else if(args[1] == "2") {
                            let perm = JSON.parse(la_db_permissions.get("perm2"))
                            if(perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm2: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission 2` : `${role} successfully added to permission 2`}`})
                        }
                        else if(args[1] == "3") {
                            let perm = JSON.parse(la_db_permissions.get("perm3"))
                            if(perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm3: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission 3` : `${role} successfully added to permission 3`}`})
                        }
                        else if(args[1] == "4") {
                            let perm = JSON.parse(la_db_permissions.get("perm4"))
                            if(perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm4: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission 4` : `${role} successfully added to permission 4`}`})
                        }
                        else if(args[1] == "5") {
                            let perm = JSON.parse(la_db_permissions.get("perm5"))
                            if(perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm5: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission 5` : `${role} successfully added to permission 5`}`})
                        }
                        else if(args[1].toLowerCase() == "giveaway") {
                            let perm = JSON.parse(la_db_permissions.get("permGw"))
                            if(perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({permGw: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission giveaway` : `${role} successfully added to permission giveaway`}`})
                        } else if(args[1].toLowerCase() == "gw") {
                            let perm = JSON.parse(la_db_permissions.get("permGw"))
                            if(perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({permGw: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission giveaway` : `${role} successfully added to permission giveaway`}`})
                        }
                        else if(args[1].toLowerCase() == "kick") {
                            let perm = JSON.parse(la_db_permissions.get("permKick"))
                            if(perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({permKick: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission kick` : `${role} successfully added to permission kick`}`})
                        }
                        else if(args[1].toLowerCase() == "ban") {
                            let perm = JSON.parse(la_db_permissions.get("permBan"))
                            if(perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} a déjà cette permission` : `${role.name} already has this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                res += `"${element}",`
                            });
                            res += `"${role.id}"`
                            res += "], \"users\": ["
                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({permBan: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission ban` : `${role} successfully added to permission ban`}`})
                        }
                    }
                }
                else return message.reply({content: `${lang == "fr" ? "Mauvaise utilisation: " + la_db_settings.prefix + "setperm <add/remove> <1/2/3/4/5/giveaway/kick/ban> <role/utilisateur>" : "Bad use: " + la_db_settings.prefix + "setperm <add/remove> <1/2/3/4/5/giveaway/kick/ban> <role/user>"}`})
            }
            else if(args[0] == "remove") {
                if(liste[args[1]]) {
                    let role = message.mentions.roles.first() || message.guild.roles.cache.get(args[2])
                    if(!role) {
                        let user = message.mentions.members.first() || message.guild.members.cache.get(args[2])
                        if(!user) {
                            return message.reply({content: `${lang == "fr" ? "Mauvaise utilisation: " + la_db_settings.prefix + "setperm <add/remove> <1/2/3/4/5/giveaway/kick/ban> <role/user>" : "Bad use: " + la_db_settings.prefix + "setperm <1/2/3/4/5/giveaway/kick/ban> <role/user>"}`})
                        }
                        else {
                            if(args[1] == "1") {
                                let perm = JSON.parse(la_db_permissions.get("perm1"))
                                if(!perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    if(element == user.id) {}
                                    else res += `"${element}",`
                                })
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += ']}]'
                                console.log(res)
                                client.database.Permissions.update({perm1: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission 1` : `${user} successfully added to permission 1`}`})
                            }
                            else if(args[1] == "2") {
                                let perm = JSON.parse(la_db_permissions.get("perm2"))
                                if(!perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    if(element == user.id) {}
                                    else res += `"${element}",`
                                })
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += ']}]'
                                console.log(res)
                                client.database.Permissions.update({perm2: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission 2` : `${user} successfully added to permission 2`}`})
                            }
                            else if(args[1] == "3") {
                                let perm = JSON.parse(la_db_permissions.get("perm3"))
                                if(!perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    if(element == user.id) {}
                                    else res += `"${element}",`
                                })
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += ']}]'
                                console.log(res)
                                client.database.Permissions.update({perm3: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission 3` : `${user} successfully added to permission 3`}`})
                            }
                            else if(args[1] == "4") {
                                let perm = JSON.parse(la_db_permissions.get("perm4"))
                                if(!perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    if(element == user.id) {}
                                    else res += `"${element}",`
                                })
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += ']}]'
                                console.log(res)
                                client.database.Permissions.update({perm4: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission 4` : `${user} successfully added to permission 4`}`})
                            }
                            else if(args[1] == "5") {
                                let perm = JSON.parse(la_db_permissions.get("perm5"))
                                if(!perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    if(element == user.id) {}
                                    else res += `"${element}",`
                                })
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += ']}]'
                                console.log(res)
                                client.database.Permissions.update({perm5: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission 5` : `${user} successfully added to permission 5`}`})
                            }
                            else if(args[1].toLowerCase() == "giveaway") {
                                let perm = JSON.parse(la_db_permissions.get("permGw"))
                                if(!perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    if(element == user.id) {}
                                    else res += `"${element}",`
                                })
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += ']}]'
                                console.log(res)
                                client.database.Permissions.update({permGw: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission giveaway` : `${user} successfully added to permission giveaway`}`})
                            }
                            else if(args[1].toLowerCase() == "gw") {
                                let perm = JSON.parse(la_db_permissions.get("permGw"))
                                if(!perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    if(element == user.id) {}
                                    else res += `"${element}",`
                                })
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += ']}]'
                                console.log(res)
                                client.database.Permissions.update({permGw: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission giveaway` : `${user} successfully added to permission giveaway`}`})
                            }
                            else if(args[1].toLowerCase() == "Kick") {
                                let perm = JSON.parse(la_db_permissions.get("permKick"))
                                if(!perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    if(element == user.id) {}
                                    else res += `"${element}",`
                                })
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += ']}]'
                                console.log(res)
                                client.database.Permissions.update({permKick: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission kick` : `${user} successfully added to permission kick`}`})
                            }
                            else if(args[1].toLowerCase() == "ban") {
                                let perm = JSON.parse(la_db_permissions.get("permBan"))
                                if(!perm[0].users.includes(user.id)) return message.reply({content: `${lang == "fr" ? `${user.user.username} n'a pas cette permission` : `${user.user.username} hasn't this permission`}`})
                                let res = "[{\"roles\": ["
                                perm[0].roles.forEach(element => {
                                    res += `"${element}",`
                                });
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += "], \"users\": ["

                                perm[0].users.forEach(element => {
                                    if(element == user.id) {}
                                    else res += `"${element}",`
                                })
                                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                                res += ']}]'
                                console.log(res)
                                client.database.Permissions.update({permBan: res},{where: {guild_id: message.guild.id}})
                                return message.reply({content: `${lang == "fr" ? `${user} a bien été ajouté à la permission ban` : `${user} successfully added to permission ban`}`})
                            }
                        }
                    }
                    else {
                        if(args[1] == "1") {
                            let perm = JSON.parse(la_db_permissions.get("perm1"))
                            if(!perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} n'a pas cette permission` : `${role.name} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                if(element == role.id) {}
                                else res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm1: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission 1` : `${role} successfully added to permission 1`}`})
                        }
                        else if(args[1] == "2") {
                            let perm = JSON.parse(la_db_permissions.get("perm2"))
                            if(!perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} n'a pas cette permission` : `${role.name} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                if(element == role.id) {}
                                else res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm2: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission 2` : `${role} successfully added to permission 2`}`})
                        }
                        else if(args[1] == "3") {
                            let perm = JSON.parse(la_db_permissions.get("perm3"))
                            if(!perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} n'a pas cette permission` : `${role.name} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                if(element == role.id) {}
                                else res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm3: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission 3` : `${role} successfully added to permission 3`}`})
                        }
                        else if(args[1] == "4") {
                            let perm = JSON.parse(la_db_permissions.get("perm4"))
                            if(!perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} n'a pas cette permission` : `${role.name} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                if(element == role.id) {}
                                else res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm4: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission 4` : `${role} successfully added to permission 4`}`})
                        }
                        else if(args[1] == "5") {
                            let perm = JSON.parse(la_db_permissions.get("perm5"))
                            if(!perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} n'a pas cette permission` : `${role.name} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                if(element == role.id) {}
                                else res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm5: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission 5` : `${role} successfully added to permission 5`}`})
                        }
                        else if(args[1].toLowerCase() == "gw") {
                            let perm = JSON.parse(la_db_permissions.get("permGw"))
                            if(!perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} n'a pas cette permission` : `${role.name} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                if(element == role.id) {}
                                else res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({permGw: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission giveaway` : `${role} successfully added to permission giveaway`}`})
                        }
                        else if(args[1].toLowerCase() == "giveaway") {
                            let perm = JSON.parse(la_db_permissions.get("permGw"))
                            if(!perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} n'a pas cette permission` : `${role.name} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                if(element == role.id) {}
                                else res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({permGw: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission giveaway` : `${role} successfully added to permission giveaway`}`})
                        }
                        else if(args[1].toLowerCase() == "kick") {
                            let perm = JSON.parse(la_db_permissions.get("permKick"))
                            if(!perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} n'a pas cette permission` : `${role.name} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                if(element == role.id) {}
                                else res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({perm1: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission kick` : `${role} successfully added to permission kick`}`})
                        }
                        else if(args[1].toLowerCase() == "ban") {
                            let perm = JSON.parse(la_db_permissions.get("permBan"))
                            if(!perm[0].roles.includes(role.id)) return message.reply({content: `${lang == "fr" ? `${role.name} n'a pas cette permission` : `${role.name} hasn't this permission`}`})
                            let res = "[{\"roles\": ["
                            perm[0].roles.forEach(element => {
                                if(element == role.id) {}
                                else res += `"${element}",`
                            });
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += "], \"users\": ["

                            perm[0].users.forEach(element => {
                                res += `"${element}",`
                            })
                            if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                            res += ']}]'
                            console.log(res)
                            client.database.Permissions.update({permBan: res},{where: {guild_id: message.guild.id}})
                            return message.reply({content: `${lang == "fr" ? `${role} a bien été ajouté à la permission ban` : `${role} successfully added to permission ban`}`})
                        }
                    }
                }
                else return message.reply({content: `${lang == "fr" ? "Mauvaise utilisation: " + la_db_settings.prefix + "setperm <add/remove> <1/2/3/4/5/giveaway/kick/ban> <role/utilisateur>" : "Bad use: " + la_db_settings.prefix + "setperm <add/remove> <1/2/3/4/5/giveaway/kick/ban> <role/user>"}`})
            }
            else return message.reply({content: `${lang == "fr" ? "Mauvaise utilisation: " + la_db_settings.prefix + "setperm <add/remove> <1/2/3/4/5/giveaway/kick/ban> <role/utilisateur>" : "Bad use: " + la_db_settings.prefix + "setperm <add/remove> <1/2/3/4/5/giveaway/kick/ban> <role/user>"}`})*/
    }   
}