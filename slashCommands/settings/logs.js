const Discord = require('discord.js');
const {bot} = require('../../structure/client');
const util = require('../../util/index')

module.exports = {
    name: "logs", 
    aliases: ["setup", "setlogs"],
    description: "Activer ou désactiver les différents logs du bot", 
    usage: "-logs",
    default_perm: "owner",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.interaction} interaction 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, interaction, lang, commandName) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let db = await client.database.Logs.findOne({where: {guild_id: interaction.guild.id}})
        let row = new Discord.ActionRowBuilder()
        .addComponents(
            new Discord.SelectMenuBuilder()
            .setCustomId("select")
            .setPlaceholder(`${lang == "fr" ? "Choisissez une option" : "Choose an option"}`)
            .addOptions(
                {
                    label: "Logs messages", 
                    description: `${lang == 'fr' ? "Clique ici pour changer les logs des messages": "Click here to change message logs"}`, 
                    value: "msglogs", 
                    emoji: "📨"
                },  
                {
                    label: "Logs moderation", 
                    description: `${lang == 'fr' ? "Clique ici pour changer les logs de modération" : "Click here to change moderation logs"}`, 
                    value: "modlogs", 
                    emoji: "👮"
                },
                {
                    label: `${lang == 'fr' ? "Logs vocal": "Logs voice"}`, 
                    description: `${lang == 'fr' ? "Clique ici pour changer les logs vocales": "Click here to change voice logs"}`, 
                    value: "voicelogs", 
                    emoji: "🔊"
                }, 
                {
                    label: "Logs roles", 
                    description: `${lang == 'fr' ? "Clique ici pour changer les logs des rôles" : "Click here to change role logs"}`, 
                    value: "rolelogs", 
                    emoji: "🎭"
                },
                {
                    label: "Logs channel", 
                    description: `${lang == 'fr' ? "Clique ici pour changer les logs des salons" : "Click here to change channel logs"}`, 
                    value: "channellogs", 
                    emoji: "🎭"
                },
                {
                    label: "Logs antiraid", 
                    description: `${lang == 'fr' ? "Clique ici pour changer les logs des antiraid": "Click here to change antiraid logs"}`, 
                    value: "raidlogs",
                    emoji: "🚨"
                }
            )
            
        );

        let modlogs = db.get(`modlogs`);
       
        if(modlogs === null || modlogs === "0") modlogs = `${lang == 'fr' ? "Désactivé" : "Disabled"}`;
        else modlogs = `${lang == 'fr' ? `Activé (<#${modlogs}>)` : `Activated (<#${modlogs}>)`}`; 
        let rolelogs = db.get(`rolelogs`);
        if(rolelogs === null || rolelogs === "0") rolelogs = `${lang == 'fr' ? "Désactivé" : "Disabled"}`;
        else rolelogs = `${lang == 'fr' ? `Activé (<#${rolelogs}>)` : `Activated (<#${rolelogs}>)`}`; 
        let channellogs = db.get(`channellogs`);
        if(channellogs === null || channellogs === "0") channellogs = `${lang == 'fr' ? "Désactivé" : "Disabled"}`;
        else channellogs = `${lang == 'fr' ? `Activé (<#${channellogs}>)` : `Activated (<#${channellogs}>)`}`; 
        let voicelogs = db.get(`voicelogs`); 
        if(voicelogs === null || voicelogs === "0") voicelogs = `${lang == 'fr' ? "Désactivé" : "Disabled"}`;
        else voicelogs = `${lang == 'fr' ? `Activé (<#${voicelogs}>)` : `Activated (<#${voicelogs}>)`}`; 
        let msglogs = db.get(`msglogs`); 
        if(msglogs === null || msglogs === "0") msglogs = `${lang == 'fr' ? "Désactivé" : "Disabled"}`;
        else msglogs = `${lang == 'fr' ? `Activé (<#${msglogs}>)` : `Activated (<#${msglogs}>)`}`; 
        let raidlogs = db.get(`raidlogs`); 
        if(raidlogs === null || raidlogs === "0") raidlogs = `${lang == 'fr' ? "Désactivé" : "Disabled"}`;
        else raidlogs = `${lang == 'fr' ? `Activé (<#${raidlogs}>)` : `Activated (<#${raidlogs}>)`}`; 

        let embed = new Discord.EmbedBuilder()
        .setTitle("Logs")
        .addFields(
            {name: `Message logs`, value: `${msglogs}`, inline: true},
            {name: `Moderation logs`, value: `${modlogs}`, inline: true},
            {name: `Voice logs`, value: `${voicelogs}`, inline: true},
            {name: `Role logs`, value: `${rolelogs}`, inline: true},
            {name: `Channel logs`, value: `${channellogs}`, inline: true},
            {name: `Raid logs`, value: `${raidlogs}`, inline: true}
        )
        .setColor(await util.color(client, interaction, module.exports.name)) 

        interaction.channel.send({embeds: [embed], components: [row]}).then(async(msg) => {
            interaction.reply({content: `${lang == 'fr' ? "Voici le panel pour configurer les logs": "Here's the panel for config the logs"}`, ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
            const collector = interaction.channel.createMessageComponentCollector({componentType: Discord.ComponentType.SelectMenu}); 

            collector.on("collect", async(c) => {
                const value = c.values[0]; 
                let db_1 = await client.database.Logs.findOne({where: {guild_id: interaction.guild.id}})

                if(value === "msglogs"){
                    console.log(db_1.get("msglogs"))
                    if(db_1.get(`msglogs`) === null || db_1.get(`msglogs`) === "0"){
                        c.reply("Veuillez envoyer le salon que vous voulez assigner aux logs des messages"); 
                        interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                            c.deleteReply();
                            co.first().delete();
                            let channel = co.first().mentions.channels.first() || interaction.guild.channels.cache.get(co.first().content); 
                            if(!channel) return interaction.channel.send("Salon invalide"); 

                            client.database.Logs.update({msglogs: channel.id}, {where: {guild_id: interaction.guild.id}});
                            msglogs = `${lang == 'fr' ? `Activé (<#${channel.id}>)` : `Activated (<#${channel.id}>)`}`
                            interaction.channel.send(`Saved`).then((ms) => {
                                ms.delete();
                            })
                            embed.setFields(
                                {
                                    name: `Message logs`, 
                                    value: `${msglogs}`, 
                                    inline: true
                                }, 
                                {
                                    name : `Moderation logs`, 
                                    value : `${modlogs}`, 
                                    inline: true,
                                }, 
                                {
                                    name: `Voice logs`, 
                                    value: `${voicelogs}`, 
                                    inline: true
                                }, 
                                {
                                    name: `Role logs`, 
                                    value: `${rolelogs}`, 
                                    inline: true
                                },
                                {
                                    name: `Channel logs`, 
                                    value: `${channellogs}`, 
                                    inline: true
                                },
                                {
                                    name: `Raid logs`,
                                    value: `${raidlogs}`,
                                    inline: true
                                }
                            );
                            msg.edit({embeds: [embed]}); 
                        })
                    } else {
                        c.reply("Êtes-vous sur de vouloir désactiver les logs des messages ? Répondez par `oui` ou par `non`");
                        interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                            c.deleteReply();
                            co.first().delete();

                            if(co.first().content.toLowerCase() === "oui"){
                                client.database.Logs.update({msglogs: false}, {where: {guild_id: interaction.guild.id}}); 
                                msglogs = `${lang == 'fr' ? "Désactivé" : "Disabled"}`
                                interaction.channel.send(`Désactivé`).then((ms) => {
                                    ms.delete();
                                })
                                embed.setFields(
                                    {
                                        name: `Message logs`, 
                                        value: `${msglogs}`, 
                                        inline: true
                                    }, 
                                    {
                                        name : `Moderation logs`, 
                                        value : `${modlogs}`, 
                                        inline: true,
                                    }, 
                                    {
                                        name: `Voice logs`, 
                                        value: `${voicelogs}`, 
                                        inline: true
                                    }, 
                                    {
                                        name: `Role logs`, 
                                        value: `${rolelogs}`, 
                                        inline: true
                                    },
                                    {
                                        name: `Channel logs`, 
                                        value: `${channellogs}`, 
                                        inline: true
                                    },
                                    {
                                        name: `Raid logs`,
                                        value: `${raidlogs}`,
                                        inline: true
                                    }
                                );
                                msg.edit({embeds: [embed]}); 
                            }
                            if(co.first().content === "non"){
                                interaction.channel.send("Annulé").then((ms) => {
                                    ms.delete();
                                })
                            }
                        })
                    }
                }
                if(value === "modlogs"){
                    if(db_1.get(`modlogs`) === null || db_1.get(`modlogs`) === "0"){
                        c.reply("Donnez moi le salon que vous voulez assigner aux logs des modérations"); 
                        interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                            c.deleteReply();
                            co.first().delete();
                            let channel = co.first().mentions.channels.first() || interaction.guild.channels.cache.get(co.first().content); 
                            if(!channel) return interaction.channel.send("Salon invalide"); 

                            client.database.Logs.update({modlogs: channel.id},{where: {guild_id: interaction.guild.id}});
                            modlogs = `${lang == 'fr' ? `Activé (<#${channel.id}>)` : `Activated (<#${channel.id}>)`}`
                            interaction.channel.send(`Saved`).then((ms) => {
                                ms.delete();
                            })
                            embed.setFields(
                                {
                                    name: `Message logs`, 
                                    value: `${msglogs}`, 
                                    inline: true
                                }, 
                                {
                                    name : `Moderation logs`, 
                                    value : `${modlogs}`, 
                                    inline: true,
                                }, 
                                {
                                    name: `Voice logs`, 
                                    value: `${voicelogs}`, 
                                    inline: true
                                }, 
                                {
                                    name: `Role logs`, 
                                    value: `${rolelogs}`, 
                                    inline: true
                                },
                                {
                                    name: `Channel logs`, 
                                    value: `${channellogs}`, 
                                    inline: true
                                },
                                {
                                    name: `Raid logs`,
                                    value: `${raidlogs}`,
                                    inline: true
                                }
                            );
                            msg.edit({embeds: [embed]}); 
                        })
                    } else {
                        c.reply("Êtes-vous sur de vouloir désactiver les logs des modérations ? Répondez par `oui` ou par `non`");
                        interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                            c.deleteReply();
                            co.first().delete();

                            if(co.first().content === "oui"){
                                client.database.Logs.update({modlogs: false}, {where: {guild_id: interaction.guild.id}}); 
                                modlogs = `${lang == 'fr' ? "Désactivé" : "Disabled"}`
                                interaction.channel.send(`Désactivé`).then((ms) => {
                                    ms.delete();
                                })
                                embed.setFields(
                                    {
                                        name: `Message logs`, 
                                        value: `${msglogs}`, 
                                        inline: true
                                    }, 
                                    {
                                        name : `Moderation logs`, 
                                        value : `${modlogs}`, 
                                        inline: true,
                                    }, 
                                    {
                                        name: `Voice logs`, 
                                        value: `${voicelogs}`, 
                                        inline: true
                                    }, 
                                    {
                                        name: `Role logs`, 
                                        value: `${rolelogs}`, 
                                        inline: true
                                    },
                                    {
                                        name: `Channel logs`, 
                                        value: `${channellogs}`, 
                                        inline: true
                                    },
                                    {
                                        name: `Raid logs`,
                                        value: `${raidlogs}`,
                                        inline: true
                                    }
                                );
                                msg.edit({embeds: [embed]}); 
                            }
                            if(co.first().content === "non"){
                                interaction.channel.send("Annulé").then((ms) => {
                                    ms.delete();
                                })
                            }
                        })
                    }
                }

                if(value === "voicelogs"){
                    if(db_1.get(`voicelogs`) === null || db_1.get(`voicelogs`) === "0"){
                        c.reply("Donnez moi le salon que vous voulez assigner aux logs vocales"); 
                        interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                            c.deleteReply();
                            co.first().delete();
                            let channel = co.first().mentions.channels.first() || interaction.guild.channels.cache.get(co.first().content); 
                            if(!channel) return interaction.channel.send("Salon invalide"); 

                            client.database.Logs.update({voicelogs: channel.id}, {where: {guild_id: interaction.guild.id}});
                            voicelogs = `${lang == 'fr' ? `Activé (<#${channel.id}>)` : `Activated (<#${channel.id}>)`}`
                            interaction.channel.send(`Saved`).then((ms) => {
                                ms.delete();
                            })
                            embed.setFields(
                                {
                                    name: `Message logs`, 
                                    value: `${msglogs}`, 
                                    inline: true
                                }, 
                                {
                                    name : `Moderation logs`, 
                                    value : `${modlogs}`, 
                                    inline: true,
                                }, 
                                {
                                    name: `Voice logs`, 
                                    value: `${voicelogs}`, 
                                    inline: true
                                }, 
                                {
                                    name: `Role logs`, 
                                    value: `${rolelogs}`, 
                                    inline: true
                                },
                                {
                                    name: `Channel logs`, 
                                    value: `${channellogs}`, 
                                    inline: true
                                },
                                {
                                    name: `Raid logs`,
                                    value: `${raidlogs}`,
                                    inline: true
                                }
                            );
                            msg.edit({embeds: [embed]}); 
                        })
                    } else {
                        c.reply("Êtes-vous sur de vouloir désactiver les logs vocales ? Répondez par `oui` ou par `non`");
                        interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                            c.deleteReply();
                            co.first().delete();

                            if(co.first().content === "oui"){
                                client.database.Logs.update({voicelogs: false}, {where: {guild_id: interaction.guild.id}}); 
                                voicelogs = `${lang == 'fr' ? "Désactivé" : "Disabled"}`
                                interaction.channel.send(`Désactivé`).then((ms) => {
                                    ms.delete();
                                })
                                embed.setFields(
                                    {
                                        name: `Message logs`, 
                                        value: `${msglogs}`, 
                                        inline: true
                                    }, 
                                    {
                                        name : `Moderation logs`, 
                                        value : `${modlogs}`, 
                                        inline: true,
                                    }, 
                                    {
                                        name: `Voice logs`, 
                                        value: `${voicelogs}`, 
                                        inline: true
                                    }, 
                                    {
                                        name: `Role logs`, 
                                        value: `${rolelogs}`, 
                                        inline: true
                                    },
                                    {
                                        name: `Channel logs`, 
                                        value: `${channellogs}`, 
                                        inline: true
                                    },
                                    {
                                        name: `Raid logs`,
                                        value: `${raidlogs}`,
                                        inline: true
                                    }
                                );
                                msg.edit({embeds: [embed]}); 
                            }
                            if(co.first().content === "non"){
                                interaction.channel.send("Annulé").then((ms) => {
                                    ms.delete();
                                })
                            }
                        })
                    }
                }
                if(value === "channellogs"){
                    if(db_1.get(`channellogs`) === null || db_1.get(`channellogs`) === "0"){
                        c.reply("Donnez moi le salon que vous voulez assigner aux logs des salons"); 
                        interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                            c.deleteReply();
                            co.first().delete();
                            let channel = co.first().mentions.channels.first() || interaction.guild.channels.cache.get(co.first().content); 
                            if(!channel) return interaction.channel.send("Salon invalide"); 

                            client.database.Logs.update({channellogs: channel.id}, {where: {guild_id: interaction.guild.id}});
                            channellogs = `${lang == 'fr' ? `Activé (<#${channel.id}>)` : `Activated (<#${channel.id}>)`}`
                            interaction.channel.send(`Saved`).then((ms) => {
                                ms.delete();
                            })
                            embed.setFields(
                                {
                                    name: `Message logs`, 
                                    value: `${msglogs}`, 
                                    inline: true
                                }, 
                                {
                                    name : `Moderation logs`, 
                                    value : `${modlogs}`, 
                                    inline: true,
                                }, 
                                {
                                    name: `Voice logs`, 
                                    value: `${voicelogs}`, 
                                    inline: true
                                }, 
                                {
                                    name: `Role logs`, 
                                    value: `${rolelogs}`, 
                                    inline: true
                                },
                                {
                                    name: `Channel logs`, 
                                    value: `${channellogs}`, 
                                    inline: true
                                },
                                {
                                    name: `Raid logs`,
                                    value: `${raidlogs}`,
                                    inline: true
                                }
                            );
                            msg.edit({embeds: [embed]}); 
                        })
                    } else {
                        c.reply("Êtes-vous sur de vouloir désactiver les logs des salons ? Répondez par `oui` ou par `non`");
                        interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                            c.deleteReply();
                            co.first().delete();

                            if(co.first().content === "oui"){
                                client.database.Logs.update({channellogs: false}, {where: {guild_id: interaction.guild.id}}); 
                                channellogs = `${lang == 'fr' ? "Désactivé" : "Disabled"}`
                                interaction.channel.send(`Désactivé`).then((ms) => {
                                    ms.delete();
                                })
                                embed.setFields(
                                    {
                                        name: `Message logs`, 
                                        value: `${msglogs}`, 
                                        inline: true
                                    }, 
                                    {
                                        name : `Moderation logs`, 
                                        value : `${modlogs}`, 
                                        inline: true,
                                    }, 
                                    {
                                        name: `Voice logs`, 
                                        value: `${voicelogs}`, 
                                        inline: true
                                    }, 
                                    {
                                        name: `Role logs`, 
                                        value: `${rolelogs}`, 
                                        inline: true
                                    },
                                    {
                                        name: `Channel logs`, 
                                        value: `${channellogs}`, 
                                        inline: true
                                    },
                                    {
                                        name: `Raid logs`,
                                        value: `${raidlogs}`,
                                        inline: true
                                    }
                                );
                                msg.edit({embeds: [embed]}); 
                            }
                            if(co.first().content === "non"){
                                interaction.channel.send("Annulé").then((ms) => {
                                    ms.delete();
                                })
                            }
                        })
                    }
                }

                if(value === "rolelogs"){
                    if(db_1.get(`rolelogs`) === null || db_1.get(`rolelogs`) === "0"){
                        c.reply("Donnez moi le salon que vous voulez assigner aux logs des roles"); 
                        interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                            c.deleteReply();
                            co.first().delete();
                            let channel = co.first().mentions.channels.first() || interaction.guild.channels.cache.get(co.first().content); 
                            if(!channel) return interaction.channel.send("Salon invalide"); 

                            client.database.Logs.update({rolelogs: channel.id}, {where: {guild_id: interaction.guild.id}});
                            rolelogs = `${lang == 'fr' ? `Activé (<#${channel.id}>)` : `Activated (<#${channel.id}>)`}`
                            interaction.channel.send(`Saved`).then((ms) => {
                                ms.delete();
                            })
                            embed.setFields(
                                {
                                    name: `Message logs`, 
                                    value: `${msglogs}`, 
                                    inline: true
                                }, 
                                {
                                    name : `Moderation logs`, 
                                    value : `${modlogs}`, 
                                    inline: true,
                                }, 
                                {
                                    name: `Voice logs`, 
                                    value: `${voicelogs}`, 
                                    inline: true
                                }, 
                                {
                                    name: `Role logs`, 
                                    value: `${rolelogs}`, 
                                    inline: true
                                },
                                {
                                    name: `Channel logs`, 
                                    value: `${channellogs}`, 
                                    inline: true
                                },
                                {
                                    name: `Raid logs`,
                                    value: `${raidlogs}`,
                                    inline: true
                                }
                            );
                            msg.edit({embeds: [embed]}); 
                        })
                    } else {
                        c.reply("Êtes-vous sur de vouloir désactiver les logs des roles ? Répondez par `oui` ou par `non`");
                        interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                            c.deleteReply();
                            co.first().delete();

                            if(co.first().content === "oui"){
                                client.database.Logs.update({rolelogs: false}, {where: {guild_id: interaction.guild.id}}); 
                                rolelogs = `${lang == 'fr' ? "Désactivé" : "Disabled"}`
                                interaction.channel.send(`Désactivé`).then((ms) => {
                                    ms.delete();
                                })
                                embed.setFields(
                                    {
                                        name: `Message logs`, 
                                        value: `${msglogs}`, 
                                        inline: true
                                    }, 
                                    {
                                        name : `Moderation logs`, 
                                        value : `${modlogs}`, 
                                        inline: true,
                                    }, 
                                    {
                                        name: `Voice logs`, 
                                        value: `${voicelogs}`, 
                                        inline: true
                                    }, 
                                    {
                                        name: `Role logs`, 
                                        value: `${rolelogs}`, 
                                        inline: true
                                    },
                                    {
                                        name: `Channel logs`, 
                                        value: `${channellogs}`, 
                                        inline: true
                                    },
                                    {
                                        name: `Raid logs`,
                                        value: `${raidlogs}`,
                                        inline: true
                                    }
                                );
                                msg.edit({embeds: [embed]}); 
                            }
                            if(co.first().content === "non"){
                                interaction.channel.send("Annulé").then((ms) => {
                                    ms.delete();
                                })
                            }
                        })
                    }
                }

                if(value === "raidlogs"){
                    if(db_1.get(`raidlogs`) === null || db_1.get(`raidlogs`) === "0"){
                        c.reply("Donnez moi le salon que vous voulez assigner aux logs raid"); 
                        interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                            c.deleteReply();
                            co.first().delete();
                            let channel = co.first().mentions.channels.first() || interaction.guild.channels.cache.get(co.first().content); 
                            if(!channel) return interaction.channel.send("Salon invalide"); 

                            client.database.Logs.update({raidlogs: channel.id}, {where: {guild_id: interaction.guild.id}});
                            raidlogs = `${lang == 'fr' ? `Activé (<#${channel.id}>)` : `Activated (<#${channel.id}>)`}`
                            interaction.channel.send(`Saved`).then((ms) => {
                                ms.delete();
                            })
                            embed.setFields(
                                {
                                    name: `Message logs`, 
                                    value: `${msglogs}`, 
                                    inline: true
                                }, 
                                {
                                    name : `Moderation logs`, 
                                    value : `${modlogs}`, 
                                    inline: true,
                                }, 
                                {
                                    name: `Voice logs`, 
                                    value: `${voicelogs}`, 
                                    inline: true
                                }, 
                                {
                                    name: `Role logs`, 
                                    value: `${rolelogs}`, 
                                    inline: true
                                },
                                {
                                    name: `Channel logs`, 
                                    value: `${channellogs}`, 
                                    inline: true
                                },
                                {
                                    name: `Raid logs`,
                                    value: `${raidlogs}`,
                                    inline: true
                                }
                            );
                            msg.edit({embeds: [embed]}); 
                        })
                    } else {
                        c.reply("Êtes-vous sur de vouloir désactiver les logs de raid ? Répondez par `oui` ou par `non`");
                        interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                            c.deleteReply();
                            co.first().delete();

                            if(co.first().content === "oui"){
                                client.database.Logs.update({raidlogs: false}, {where: {guild_id: interaction.guild.id}}); 
                                raidlogs = `${lang == 'fr' ? "Désactivé" : "Disabled"}`
                                interaction.channel.send(`Désactivé`).then((ms) => {
                                    ms.delete();
                                })
                                embed.setFields(
                                    {
                                        name: `Message logs`, 
                                        value: `${msglogs}`, 
                                        inline: true
                                    }, 
                                    {
                                        name : `Moderation logs`, 
                                        value : `${modlogs}`, 
                                        inline: true,
                                    }, 
                                    {
                                        name: `Voice logs`, 
                                        value: `${voicelogs}`, 
                                        inline: true
                                    }, 
                                    {
                                        name: `Role logs`, 
                                        value: `${rolelogs}`, 
                                        inline: true
                                    },
                                    {
                                        name: `Channel logs`, 
                                        value: `${channellogs}`, 
                                        inline: true
                                    },
                                    {
                                        name: `Raid logs`,
                                        value: `${raidlogs}`,
                                        inline: true
                                    }
                                );
                                msg.edit({embeds: [embed]}); 
                            }
                            if(co.first().content === "non"){
                                interaction.channel.send("Annulé").then((ms) => {
                                    ms.delete();
                                })
                            }
                        })
                    }
                }
            })
        })
    }
}