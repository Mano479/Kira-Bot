const Discord = require('discord.js'); 
const {bot} = require('../../structure/client'); 
const util = require('../../util/index')

module.exports = {
    name: "ticket", 
    description: "Créer un ticket personnalisé", 
    usage: "-ticket", 
    default_perm: "5",
    aliases: [],
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     */
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let db = await client.database.Ticket.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
        const row = new Discord.ActionRowBuilder()
			.addComponents(
				new Discord.SelectMenuBuilder()
            .setCustomId("embedselect")
            .setPlaceholder("Clique ici pour modifier l'embed")
            .addOptions(
                {
                    label: "Catégorie", 
                    description: "Clique ici pour changer la catégorie où seront ouverts les tickets", 
                    value: "categ", 
                    emoji: "953028465794351105"
                },
                {
                    label: "Titre", 
                    description: "Clique ici pour changer le titre de l'embed", 
                    value: "title", 
                    emoji: "✏️"
                }, 
                {
                    label: "Description", 
                    description: "Clique ici pour changer la description de l'embed", 
                    value: "description", 
                    emoji: "💬"
                }, 
                {
                    label: "Ajouter un Field", 
                    description:"Clique ici pour ajouter un field à l'embed", 
                    value: "fields", 
                    emoji: "898396593735217152"
                }, 
                {
                    label: "Retirer un Field", 
                    description: "Clique ici pour retirer un field à l'embed", 
                    value: "delfields", 
                    emoji: "929399775659438151"
                },
                {
                    label: "Thumbnail", 
                    description: "Clique ici pour changer le thumbnail de l'embed", 
                    value: "thumbnail", 
                    emoji: "🏷️"
                }, 
                {
                    label: "Image", 
                    description: "Clique ici pour changer l'image de l'embed",
                    value: "image", 
                    emoji: "🖼️"
                }, 
                {
                    label: "Couleur", 
                    description: "Clique ici pour changer la couleur de l'embed",
                    value: "couleur", 
                    emoji: "🔴"
                }, 
                {
                    label: "Footer",
                    description: "Clique ici pour changer le footer de l'embed", 
                    value: "footer", 
                    emoji: "🔻"
                }, 
                {
                    label: "Auteur", 
                    description: "Clique ici pour changer l'auteur de l'embed", 
                    value: "auteur", 
                    emoji: "🔸"
                }, 
                {
                    label: "URL",
                    description: "Clique ici pour changer l'url du titre de l'embed", 
                    value: "url", 
                    emoji: "➡️"
                }, 
                {
                    label: "Timestamp", 
                    description: "Clique ici pour ajouter un timestamp à l'embed", 
                    value: "timestamp", 
                    emoji: "🕐"
                }
            )
        ); 
        const row2 = new Discord.ActionRowBuilder()
        .addComponents(
            new Discord.ButtonBuilder()
            .setCustomId("buttonenable")
            .setEmoji("✅")
            .setStyle(Discord.ButtonStyle.Success), 
            new Discord.ButtonBuilder()
            .setCustomId("buttondisable")
            .setEmoji("❌")
            .setStyle(Discord.ButtonStyle.Danger),
            new Discord.ButtonBuilder()
            .setCustomId("namebutton")
            .setLabel("Nom du bouton")
            .setStyle(Discord.ButtonStyle.Secondary), 
            new Discord.ButtonBuilder()
            .setCustomId("msgbvnticket")
            .setLabel("Message de bienvenue du ticket")
            .setStyle(Discord.ButtonStyle.Secondary)
        ); 

        const rowbutton = new Discord.ActionRowBuilder()
        .addComponents(
            new Discord.ButtonBuilder()
            .setCustomId("ticketbutton")
            .setLabel(`${db.get(`namebuttonticket`) || "Ticket"}`)
            .setStyle(Discord.ButtonStyle.Secondary)
        );
        let embed = new Discord.EmbedBuilder()
        .setDescription("ㅤ")
        .setColor(await util.color(client, message, module.exports.name)); 

        message.reply({embeds: [embed], components: [row, row2]}).then((msgembed) => {
        
        

        const collector = message.channel.createMessageComponentCollector({filter: m => m.member.user.id === message.author.id, time: 0, componentType: Discord.ComponentType.SelectMenu}); 

        collector.on("collect", async(c) => {
            if(c.user.id !== message.author.id) return;
            console.log(c.values)
            const value = c.values[0]; 

            if(value === "title"){
                c.reply("Quel **titre** voulez vous ajouter à votre embed ?"); 
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    collected.first().delete(); 
                    c.deleteReply(); 
                    embed.setTitle(collected.first().content)
                    msgembed.edit({embeds: [embed]});
                }).catch(err => message.channel.send("Vous avez pris trop de temps pour répondre"))
            }
            if(value === "description"){
                c.reply("Quelle **description** voulez-vous ajouter à votre embed ?"); 
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    collected.first().delete(); 
                    c.deleteReply(); 
                    embed.setDescription(`${collected.first().content}`)
                    msgembed.edit({embeds: [embed]});
                }).catch(err => {
                    c.reply("Vous avez pris trop de temps pour répondre"); 
                    c.deleteReply(); 
            }).catch(err => message.channel.send("Vous avez pris trop de temps pour répondre"))
            }
            if(value === "thumbnail"){
                c.reply("Quel **thumbnail** voulez-vous ajouter à votre embed ?");
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    let image = collected.first().attachments.first()?.url; 
                    if(!image){
                        c.deleteReply(); 
                        collected.first().delete();
                        return message.channel.send("Image ou lien invalide"); 
                    }
                    collected.first().delete(); 
                    c.deleteReply(); 
                    embed.setThumbnail(image)
                    msgembed.edit({embeds: [embed]}); 
                }).catch(err => message.channel.send("Vous avez pris trop de temps pour répondre"))
            }
            if(value === "image"){
                c.reply("Quelle **image** voulez-vous ajouter à votre embed ?"); 
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    let image = collected.first().attachments.first()?.url; 
                    if(!image) {
                        message.channel.send("Image ou lien invalide"); 
                        message.delete(); 
                    }
                    c.deleteReply(); 
                    collected.first().delete(); 
                    embed.setImage(image)
                    msgembed.edit({embeds: [embed]}); 
                }).catch(err => message.channel.send("Vous avez pris trop de temps pour répondre"))
            }
            if(value === "couleur"){
                c.reply("Quelle **couleur** voulez-vous ajouter à votre embed ?"); 
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    c.deleteReply(); 
                    collected.first().delete(); 
                    if(collected.first().content === "black"){
                        embed.setColor("BLACK")
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "yellow"){
                        embed.setColor("YELLOW")
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "blue"){
                        embed.setColor("BLUE")
                        msgembed.edit({embeds: [embed]});
                    }
                    else if(collected.first().content === "purple"){
                        embed.setColor("PURPLE")
                        msgembed.edi({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "blurple"){
                        embed.setColor("BLURPLE")
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "grey"){
                        embed.setColor("GREY")
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "orange"){
                        embed.setColor("ORANGE")
                        msgembed.edit({embeds: [embed]});
                    }
                    else if(collected.first().content === "green"){
                        embed.setColor("GREEN")
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "red"){
                        embed.setColor("RED")
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "brown"){
                        embed.setColor("#582900")
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "pink"){
                        embed.setColor("DARK_VIVID_PINK")
                        msgembed.edit({embeds: [embed]});
                    }
                    else if(collected.first().content === "beige"){
                        embed.setColor("#c8ad7f")
                        msgembed.edit({embeds: [embed]}); 
                    } else {
                        message.channel.send("Couleur invalide"); 
                        message.delete(); 
                    }
                }).catch(err => message.channel.send("Vous avez pris trop de temps pour répondre"))
            }
            if(value === "footer"){
                c.reply("Quel **footer** voulez-vous ajouter à votre embed ?"); 
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    c.deleteReply(); 
                    collected.first().delete(); 
                    message.channel.send("Maintenant voulez-vous ajouter une **image de footer** à votre embed ? si vous ne voulez pas envoyez `aucun`")
                    message.channel.awaitMessages({filter: m => m.author.id === message.author.id, time: 60000, errors: ["time"], max: 1}).then((collected2) => {
                        message.delete();
                        collected2.first().delete(); 
                        if(collected2.first().content === "aucun"){
                            message.delete(); 
                            embed.setFooter(`${collected.first().content}`)
                            msgembed.edit({embeds: [embed]}); 
                        } else {
                            let image = collected2.first().attachments.first()?.url; 
                            if(!image){
                                message.channel.send("Image ou lien invalide"); 
                                message.delete(); 
                            }
                            embed.setFooter(`${collected.first().content}`, image)
                            msgembed.edit({embeds: [embed]}); 
                        }
                    }).catch(err => message.channel.send("Vous avez pris trop de temps pour répondre"))
                }).catch(err => message.channel.send("Vous avez pris trop de temps pour répondre"))
            }
            if(value === "auteur"){
                c.reply("Quel **auteur** voulez-vous ajouter à votre embed ?"); 
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    c.deleteReply(); 
                    collected.first().delete(); 
                    message.channel.send("Maintenant voulez-vous ajouter **une image d'auteur** à votre embed ? Si vous ne voulez pas envoyez `aucun`"); 
                    message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((collected2) => {
                        message.delete(); 
                        collected2.first().delete();
                        if(collected2.first().content === "aucun"){
                            embed.setAuthor(`${collected.first().content}`)
                            msgembed.edit({embeds: [embed]}); 
                        } else {
                        let image = collected2.first().attachments.first()?.url; 
                        if(!image){
                            message.channel.send("Image invalide"); 
                            message.delete(); 
                        }
                        embed.setFooter(`${collected.first().content}`, image)
                        msgembed.edit({embeds: [embed]}); 
                    }
                    }).catch(err => message.channel.send("Vous avez pris trop de temps pour répondre"))
                }).catch(err => message.channel.send("Vous avez pris trop de temps pour répondre"))
            }
            if(value === "url"){
                c.reply("Quel **url** voulez-vous ajouter à votre embed ?"); 
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    c.deleteReply(); 
                    collected.first().delete(); 
                    let image = collected.first().url
                    if(!image){
                        message.channel.send("Image invalide"); 
                        message.delete(); 
                    }
                    embed.setURL(image)
                    msgembed.edit({embeds: [embed]}); 
                }).catch(err => message.channel.send("Vous avez pris trop de temps pour répondre"))
            }
            if(value === "fields"){
                c.reply("Donnez moi **le titre** du field que vous voulez ajouter à l'embed"); 
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    if(collected.first().content.length > 28) return message.channel.send("Nom trop long"); 
                    c.deleteReply(); 
                    collected.first().delete(); 
                message.channel.send("Maintenant donnez moi **la description** du field que vous voulez ajouter à l'embed"); 
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((collect2) => {
                    message.delete();
                    collect2.first().delete();
                    embed.addField(`${collected.first().content}`, `${collect2.first().content}`)
                    msgembed.edit({embeds: [embed]}); 
                }).catch(err => message.channel.send("Vous avez pris trop de temps pour répondre"))
                }).catch(err => message.channel.send("Vous avez pris trop de temps pour répondre"))
            }

            if(value === "delfields"){
                if(embed.fields.length < 1) return message.channel.send("Il n'y a aucun field à retiré");
                c.reply(`Quel est le numéro du field que vous voulez retiré ?`); 
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                    co.first().delete();
                    c.deleteReply(); 

                    if(isNaN(co.first().content)) return message.channel.send("Veuillez me donner un nombre valide"); 
                    if(co.first().content > embed.fields.length) return message.channel.send("Il n'y a pas autant de fields dans cet embed"); 
                    var indexField = Number(co.first().content) - 1;
                    embed.spliceFields(indexField, 1);
                    msgembed.edit({embeds: [embed]});
                })
            }

            if(value === "timestamp"){
                c.reply("Êtes-vous sûr de vouloir ajouter un timestamp à votre embed ?")
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    c.deleteReply(); 
                    collected.first().delete(); 

                    if(collected.first().content === "oui" && collected.first().content === "Oui"){
                        embed.setTimestamp(new Date())
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "non" && collected.first().content === "Non"){
                        return;
                    }
                })
            }

            if(value === "categ"){
                c.reply("Donnez moi l'id de la catégorie où vous voulez que les tickets soient ouverts"); 
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                    co.first().delete();
                    c.deleteReply();

                    let category = message.guild.channels.cache.filter(ch => ch.type === "GUILD_CATEGORY").get(co.first().content); 
                    if(!category) return message.channel.send("Catégorie invalide"); 
                    client.database.Ticket.update({categticket: category}, {where: {guild_id: `${message.guild.id}_${client.user.id}`}});
                })
            }
        })
        collector.on("end", async(c) => {
            msgembed.delete(); 
        }); 

        const collector2 = message.channel.createMessageComponentCollector({componentType: Discord.ComponentType.Button,time: 0});
        collector2.on("collect", async(c) => {
            console.log(c)
            const value = c.customId;

            if(value === "buttonenable"){
                c.reply("Veuillez m'indiquer un salon où je dois envoyer l'embed"); 
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then(async(collected) => {
                    c.deleteReply(); 
                    collected.first().delete(); 
                    let channel = collected.first().mentions.channels.first() || collected.first().guild.channels.cache.get(collected.first().content); 
                    if(!channel) {
                        message.channel.send("Salon introuvable"); 
                        message.delete(); 
                    } else {
                        if(collected.first().content === "cancel"){
                            return;
                        } else {
                            let db1 = await client.database.Ticket.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                            if(db1.get(`namebuttonticket`) === null || db1.get(`namebuttonticket`) === undefined) return message.channel.send(`Vous n'avez pas défini de nom de bouton`);
                            channel.send({embeds: [embed], components: [rowbutton]}); 
                            message.channel.send(`L'embed a bien été envoyé dans <#${channel.id}>`); 
                        }
                    }
                }).catch(err => {
                    return message.channel.send("Vous avez pris trop de temps pour répondre"); 
                })
            }
            if(value === "buttondisable"){
                msgembed.delete();
            }

            if(value === "namebutton"){
                c.reply(`Donnez moi le nom du bouton`); 
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((msg) => {
                    c.deleteReply();
                    msg.first().delete();

                    client.database.Ticket.update({namebuttonticket: msg.first().content}, {where: {guild_id: `${message.guild.id}_${client.user.id}`}});
                })
            }

            if(value === "msgbvnticket"){
                c.reply(`Donnez moi le message de bienvenue du ticket\nLes variables sont :\n{memberMention} - Mentionner le membre\n{memberName} - Donner le pseudo du membre\n{memberTag} - Donner le tag du membre`); 
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((msg) => {
                    c.deleteReply();
                    msg.first().delete();

                    client.database.Ticket.update({msgbvnticket: msg.first().content},{where: {guild_id: `${message.guild.id}_${client.user.id}`}});
                })
            }
        })
        })
    }
}