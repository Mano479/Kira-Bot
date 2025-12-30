const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
    name: "soutien",
    aliases: ["soutien-role"],
    description: "Permet de configurer le soutien-rôle",
    usage: "-soutien",
    default_perm: "owner",
    run: async(client, interaction, lang) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let db = await client.database.Soutien.findOne({where: {guild_id: interaction.guild.id}})
        const row = new Discord.ActionRowBuilder()
        .addComponents(
            new Discord.SelectMenuBuilder()
            .setPlaceholder("Clique ici")
            .setCustomId("soutienrow")
            .addOptions([
                {
                    label: "Changer le message", 
                    description: "Clique ici pour changer le message de soutien", 
                    value: "messagesoutien", 
                    emoji: "💬"
                }, 
                {
                    label: "Changer le role", 
                    description: "Clique ici pour changer le role soutien", 
                    value: "rolesoutien", 
                    emoji: "🎭"
                }, 
                {
                    label: "Activer / Désactivé", 
                    description: "Clique ici pour activer / désactiver le soutien", 
                    value:"onsoutien", 
                    emoji: "✅"
                }
            ])
        ); 

        let msgsoutien = db.get(`msgsoutien`); 
        if(msgsoutien === null || msgsoutien === "off" || msgsoutien === undefined) msgsoutien = undefined; 
        let rolesoutien = db.get(`rolesoutien`);
        if(rolesoutien === null || rolesoutien === "off" || rolesoutien === undefined) rolesoutien = undefined
        let status = db.get(`soutien`);
        if(status === "on") status = "Activé";
        if(status === "off" || status === null || status === undefined) status = undefined;

        let embed = new Discord.EmbedBuilder()
        .setTitle("Soutien")
        .addFields({name:`Message de soutien`, value:`${msgsoutien || "Aucun"}`, inline: true},
        {name:`Role soutien`, value:`${rolesoutien ? `<@&${rolesoutien}>`: "Aucun"}`, inline: true},
        {name:`Statut`, value:`${status || "Aucun"}`, inline: true})
        .setColor(await util.color(client, interaction, module.exports.name)); 
        
        interaction.channel.send({embeds: [embed], components: [row]}).then(async(msg) => {
            interaction.reply({content: `${lang == 'fr' ? "Voici le panel pour configurer le soutien-rôle": "Here's the panel for config the support-role"}`, ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
            const collector = interaction.channel.createMessageComponentCollector({componentType: Discord.ComponentType.SelectMenu, time: 0}); 

            collector.on("collect", async(int) => {
                if(int.user.id !== interaction.member.user.id) return;
                const value = int.values[0];
                if(value === "messagesoutien"){
                    int.reply(`${lang == 'fr' ? "Veuillez envoyer le message de soutien": "Please send the message of support"}`); 
                    interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {

                        int.deleteReply();
                        collected.first().delete();
                        client.database.Soutien.update({msgsoutien: collected.first().content}, {where: {guild_id: interaction.guild.id}})
                        msgsoutien = collected.first().content
                        interaction.channel.send(`Saved ✅`).then((m) => {
                            m.delete();
                        })
                        embed.setFields(
                            {
                                name: `Message de soutien`, 
                                value: `${msgsoutien || "Aucun"}`, 
                                inline: true
                            }, 
                            {
                                name: "Role soutien", 
                                value: `${rolesoutien ? `<@&${rolesoutien}>` : "Aucun"}`, 
                                inline: true,
                            },
                            {
                                name: "Statut", 
                                value: `${status || "Désactivé"}`, 
                                inline: true,
                            }
                        );

                        msg.edit({embeds: [embed], components: [row]}); 
                    })
                }
                if(value === "rolesoutien"){
                    int.reply(`${lang == 'fr' ? "Veuillez envoyer le rôle" : "Please send the role"}`); 
                    interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((coll) => {
                        int.deleteReply();
                        coll.first().delete();
                        let role = coll.first().mentions.roles.first() || interaction.guild.roles.cache.get(coll.first().content); 
                        if(!role) {
                            interaction.channel.send(`${lang == "fr" ? "Rôle invalide" : "Invalid role"}`).then((msgreply) => {
                                msgreply.delete(); 
                            })
                        }
                        else {
                            client.database.Soutien.update({rolesoutien: role.id}, {where: {guild_id: interaction.guild.id}})
                            rolesoutien = role.id
                            interaction.channel.send(`Saved ✅`).then((msgreply) => {
                                msgreply.delete();
                            })
                            embed.setFields(
                                {
                                    name: "Message de soutien", 
                                    value: `${msgsoutien || "Aucun"}`, 
                                    inline: true,
                                },
                                {
                                    name: "Role soutien", 
                                    value: `${rolesoutien ? `<@&${rolesoutien}>`: "Aucun"}`, 
                                    inline: true,
                                }, 
                                {
                                    name: "Statut", 
                                    value: `${status ||"Désactivé"}`, 
                                    inline: true,
                                }
                            );

                            msg.edit({embeds: [embed], components: [row]});
                        } 
                    })
                }
                if(value === "onsoutien"){
                    int.reply(`${lang == "fr" ? "Veuillez envoyer \`oui\` pour activer le soutien-rôle ou \`non\` pour le désactiver" : "Please send \`oui\` to enable role support or \`non\` to disable it"}`);
                    interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((c) => {
                        int.deleteReply();
                        c.first().delete();
                        if(c.first().content.toLowerCase() === "oui"){
                            client.database.Soutien.update({soutien: "on"}, {where: {guild_id: interaction.guild.id}});
                            status = "Activé"
                            interaction.channel.send(`Saved ✅`).then((msgreply) => {
                                msgreply.delete();
                            })
                            embed.setFields(
                                {
                                    name: "Message de soutien", 
                                    value: `${msgsoutien || "Aucun"}`, 
                                    inline: true,
                                },
                                {
                                    name: "Role soutien", 
                                    value: `${rolesoutien ? `<@&${rolesoutien}>` : "Aucun"}`, 
                                    inline: true,
                                }, 
                                {
                                    name: "Statut", 
                                    value: `${status || "Désactivé"}`, 
                                    inline: true,
                                }
                            )
                            msg.edit({embeds: [embed]});
                        }
                        if(c.first().content.toLowerCase() === "non"){
                            interaction.channel.send(`Désactivé`).then((msgreply) => {
                                msgreply.delete();
                            })
                            client.database.Soutien.update({soutien: "off"}, {where: {guild_id: interaction.guild.id}});
                            status = "Désactivé"
                            embed.setFields(
                                {
                                    name: "Message de soutien", 
                                    value: `${msgsoutien || "Aucun"}`, 
                                    inline: true,
                                },
                                {
                                    name: "Role soutien", 
                                    value: `${rolesoutien ? `<@&${rolesoutien}>` : "Aucun"}`, 
                                    inline: true,
                                }, 
                                {
                                    name: "Statut", 
                                    value: `${status || "Désactivé"}`, 
                                    inline: true,
                                }
                            )
                            msg.edit({embeds: [embed]});
                        }
                    })
                }
            })

            collector.on("end", async(c) => {
                c.delete();
            })

        }).catch(err => console.log(`[ERROR] - ${err}`)); 
    }
}