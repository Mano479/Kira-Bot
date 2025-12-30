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
    run: async(client, interaction, lang, commandName) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let db = await client.database.Ticket.findOne({where: {guild_id: interaction.guild.id}})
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
        .setColor(await util.color(client, interaction, module.exports.name)); 

        interaction.channel.send({embeds: [embed], components: [row, row2]}).then(async(msgembed) => {
        interaction.reply({content: `${lang == 'fr' ? "Voici le panel pour configurer le ticket": "Here's the panel for config the ticket"}`, ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
        

        const collector = interaction.channel.createMessageComponentCollector({filter: m => m.member.user.id === interaction.member.user.id, time: 0, componentType: Discord.ComponentType.SelectMenu}); 

        collector.on("collect", async(c) => {
            if(c.user.id !== interaction.member.user.id) return;
            console.log(c.values)
            const value = c.values[0]; 

            if(value === "title"){
                c.reply("Quel **titre** voulez vous ajouter à votre embed ?"); 
                interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    collected.first().delete(); 
                    c.deleteReply(); 
                    embed.setTitle(collected.first().content)
                    msgembed.edit({embeds: [embed]});
                }).catch(err => {console.log(err);interaction.channel.send("Vous avez pris trop de temps pour répondre")})
            }
            if(value === "description"){
                c.reply("Quelle **description** voulez-vous ajouter à votre embed ?"); 
                interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    collected.first().delete(); 
                    c.deleteReply(); 
                    embed.setDescription(`${collected.first().content}`)
                    msgembed.edit({embeds: [embed]});
                }).catch(err => {
                    c.reply("Vous avez pris trop de temps pour répondre"); 
                    c.deleteReply(); 
            }).catch(err => interaction.channel.send("Vous avez pris trop de temps pour répondre"))
            }
            if(value === "thumbnail"){
                c.reply("Quel **thumbnail** voulez-vous ajouter à votre embed ?");
                interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    let image = collected.first().attachments.first()?.url || collected.first().content; 
                    if(!image){
                        c.deleteReply(); 
                        collected.first().delete();
                        return interaction.channel.send("Image ou lien invalide"); 
                    }
                    const isValidUrl = urlString=> {
                        try { 
                            return Boolean(new URL(urlString)); 
                        }
                        catch(e){ 
                            return false; 
                        }
                    }
                    if(!isValidUrl(image)) {c.deleteReply(); collected.first().delete();return interaction.channel.send("Image ou lien invalide").then(i => i.delete())}; 
                    collected.first().delete(); 
                    c.deleteReply(); 
                    embed.setThumbnail(image)
                    msgembed.edit({embeds: [embed]}); 
                }).catch(err => interaction.channel.send("Vous avez pris trop de temps pour répondre"))
            }
            if(value === "image"){
                c.reply("Quelle **image** voulez-vous ajouter à votre embed ?"); 
                interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    let image = collected.first().attachments.first()?.url || collected.first().content; 
                    if(!image) {
                        interaction.channel.send("Image ou lien invalide").then(i => i.delete()); 
                    }
                    const isValidUrl = urlString=> {
                        try { 
                            return Boolean(new URL(urlString)); 
                        }
                        catch(e){ 
                            return false; 
                        }
                    }
                    if(!isValidUrl(image)) interaction.channel.send("Image ou lien invalide").then(i => i.delete()); 

                    c.deleteReply(); 
                    collected.first().delete(); 
                    embed.setImage(image)
                    msgembed.edit({embeds: [embed]}); 
                }).catch(err => {console.log(err);interaction.channel.send("Vous avez pris trop de temps pour répondre")})
            }
            if(value === "couleur"){
                c.reply("Quelle **couleur** voulez-vous ajouter à votre embed ?"); 
                interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    c.deleteReply(); 
                    collected.first().delete(); 
                    if(collected.first().content.toLowerCase() === "black"){
                        embed.setColor("#000000")
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content.toLowerCase() === "yellow"){
                        embed.setColor("#FFFF00")
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content.toLowerCase() === "blue"){
                        embed.setColor("#0000FF")
                        msgembed.edit({embeds: [embed]});
                    }
                    else if(collected.first().content.toLowerCase() === "purple"){
                        embed.setColor("#800080")
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content.toLowerCase() === "blurple"){
                        embed.setColor("#5440cd")
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content.toLowerCase() === "grey"){
                        embed.setColor("#808080")
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content.toLowerCase() === "orange"){
                        embed.setColor("#FFA500")
                        msgembed.edit({embeds: [embed]});
                    }
                    else if(collected.first().content.toLowerCase() === "green"){
                        embed.setColor("#32CD32")
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content.toLowerCase() === "red"){
                        embed.setColor("#DC143C")
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content.toLowerCase() === "brown"){
                        embed.setColor("#582900")
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content.toLowerCase() === "pink"){
                        embed.setColor("#FFC0CB")
                        msgembed.edit({embeds: [embed]});
                    }
                    else if(collected.first().content.toLowerCase() === "beige"){
                        embed.setColor("#c8ad7f")
                        msgembed.edit({embeds: [embed]}); 
                    } else {
                        interaction.channel.send("Couleur invalide").then(i => i.delete()); 
                    }
                }).catch(err => interaction.channel.send("Vous avez pris trop de temps pour répondre"))
            }
            if(value === "footer"){
                c.reply("Quel **footer** voulez-vous ajouter à votre embed ?"); 
                interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then(async(collected) => {
                    c.deleteReply(); 
                    collected.first().delete(); 
                    let a = await interaction.channel.send("Maintenant voulez-vous ajouter une **image de footer** à votre embed ? si vous ne voulez pas envoyez `aucun`")
                    interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, time: 60000, errors: ["time"], max: 1}).then((collected2) => {
                        a.delete();
                        collected2.first().delete(); 
                        if(collected2.first().content === "aucun"){
                            embed.setFooter({text: `${collected.first().content}`})
                            msgembed.edit({embeds: [embed]}); 
                        } else {
                            let image = collected2.first().attachments.first()?.url; 
                            if(!image){
                                interaction.channel.send("Image ou lien invalide").then(i => i.delete()); 
                            }
                            embed.setFooter({text: `${collected.first().content}`, iconURL: image})
                            msgembed.edit({embeds: [embed]}); 
                        }
                    }).catch(err => interaction.channel.send("Vous avez pris trop de temps pour répondre"))
                }).catch(err => interaction.channel.send("Vous avez pris trop de temps pour répondre"))
            }
            if(value === "auteur"){
                c.reply("Quel **auteur** voulez-vous ajouter à votre embed ?"); 
                interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then(async(collected) => {
                    c.deleteReply(); 
                    collected.first().delete(); 
                    let a = await interaction.channel.send("Maintenant voulez-vous ajouter **une image d'auteur** à votre embed ? Si vous ne voulez pas envoyez `aucun`"); 
                    interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((collected2) => {
                        a.delete(); 
                        collected2.first().delete();
                        if(collected2.first().content === "aucun"){
                            embed.setAuthor({name: `${collected.first().content}`})
                            msgembed.edit({embeds: [embed]}); 
                        } else {
                        let image = collected2.first().attachments.first()?.url; 
                        if(!image){
                            interaction.channel.send("Image invalide").then(i => i.delete());
                        }
                        embed.setAuthor({name: `${collected.first().content}`, iconURL: image})
                        msgembed.edit({embeds: [embed]}); 
                    }
                    }).catch(err => interaction.channel.send("Vous avez pris trop de temps pour répondre"))
                }).catch(err => interaction.channel.send("Vous avez pris trop de temps pour répondre"))
            }
            if(value === "url"){
                c.reply("Quel **url** voulez-vous ajouter à votre embed ?"); 
                interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    c.deleteReply(); 
                    collected.first().delete(); 
                    let image = collected.first().content
                    if(!image){
                        interaction.channel.send("Image invalide").then(i => i.delete()); 
                    }
                    const isValidUrl = urlString=> {
                        try { 
                            return Boolean(new URL(urlString)); 
                        }
                        catch(e){ 
                            return false; 
                        }
                    }
                    if(!isValidUrl(image)) interaction.channel.send("lien invalide").then(i => i.delete()); 

                    embed.setURL(image)
                    msgembed.edit({embeds: [embed]}); 
                }).catch(err => interaction.channel.send("Vous avez pris trop de temps pour répondre"))
            }
            if(value === "fields"){
                c.reply("Donnez moi **le titre** du field que vous voulez ajouter à l'embed"); 
                interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then(async(collected) => {
                    if(collected.first().content.length > 28) return interaction.channel.send("Nom trop long"); 
                    c.deleteReply(); 
                    collected.first().delete(); 
                let a = await interaction.channel.send("Maintenant donnez moi **la description** du field que vous voulez ajouter à l'embed"); 
                interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((collect2) => {
                    a.delete();
                    collect2.first().delete();
                    embed.addFields({name:`${collected.first().content}`, value:`${collect2.first().content}`})
                    msgembed.edit({embeds: [embed]}); 
                }).catch(err => {console.log(err);interaction.channel.send("Vous avez pris trop de temps pour répondre")})
                }).catch(err => interaction.channel.send("Vous avez pris trop de temps pour répondre"))
            }

            if(value === "delfields"){
                console.log(embed)
                if(embed.data.fields?.length < 1) return interaction.channel.send("Il n'y a aucun field à retiré");
                c.reply(`Quel est le numéro du field que vous voulez retiré ?`); 
                interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                    co.first().delete();
                    c.deleteReply(); 

                    if(isNaN(co.first().content)) return interaction.channel.send("Veuillez me donner un nombre valide"); 
                    if(co.first().content > embed.data.fields.length) return interaction.channel.send("Il n'y a pas autant de fields dans cet embed"); 
                    var indexField = Number(co.first().content) - 1;
                    embed.spliceFields(indexField, 1);
                    msgembed.edit({embeds: [embed]});
                })
            }

            if(value === "timestamp"){
                c.reply("Êtes-vous sûr de vouloir ajouter un timestamp à votre embed ?")
                interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    c.deleteReply(); 
                    collected.first().delete(); 

                    if(collected.first().content.toLowerCase() === "oui"){
                        console.log("ok")
                        embed.setTimestamp()
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content.toLowerCase() === "non"){
                        return;
                    }
                })
            }

            if(value === "categ"){
                c.reply("Donnez moi l'id de la catégorie où vous voulez que les tickets soient ouverts"); 
                interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                    co.first().delete();
                    c.deleteReply();

                    let category = interaction.guild.channels.cache.filter(ch => ch.type === Discord.ChannelType.GuildCategory).get(co.first().content); 
                    if(!category) return interaction.channel.send("Catégorie invalide"); 
                    client.database.Ticket.update({categticket: category.id}, {where: {guild_id: interaction.guild.id}});
                })
            }
        })
        collector.on("end", async(c) => {
            msgembed.delete(); 
        }); 

        const collector2 = interaction.channel.createMessageComponentCollector({componentType: Discord.ComponentType.Button,time: 0});
        collector2.on("collect", async(c) => {
            console.log(c)
            const value = c.customId;

            if(value === "buttonenable"){
                c.reply("Veuillez m'indiquer un salon où je dois envoyer l'embed"); 
                interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then(async(collected) => {
                    c.deleteReply(); 
                    collected.first().delete(); 
                    let channel = collected.first().mentions.channels.first() || collected.first().guild.channels.cache.get(collected.first().content); 
                    if(!channel) {
                        interaction.channel.send("Salon introuvable").then(i => i.delete()); 
                    } else {
                        if(collected.first().content === "cancel"){
                            return;
                        } else {
                            let db1 = await client.database.Ticket.findOne({where: {guild_id: interaction.guild.id}})
                            if(db1.get(`namebuttonticket`) === null || db1.get(`namebuttonticket`) === undefined) return interaction.channel.send(`Vous n'avez pas défini de nom de bouton`);
                            channel.send({embeds: [embed], components: [rowbutton]}); 
                            interaction.channel.send(`L'embed a bien été envoyé dans <#${channel.id}>`); 
                        }
                    }
                }).catch(err => {
                    return interaction.channel.send("Vous avez pris trop de temps pour répondre"); 
                })
            }
            if(value === "buttondisable"){
                msgembed.delete();
            }

            if(value === "namebutton"){
                c.reply(`Donnez moi le nom du bouton`); 
                interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((msg) => {
                    c.deleteReply();
                    msg.first().delete();

                    client.database.Ticket.update({namebuttonticket: msg.first().content}, {where: {guild_id: interaction.guild.id}});
                })
            }

            if(value === "msgbvnticket"){
                c.reply(`Donnez moi le message de bienvenue du ticket\nLes variables sont :\n{memberMention} - Mentionner le membre\n{memberName} - Donner le pseudo du membre\n{memberTag} - Donner le tag du membre`); 
                interaction.channel.awaitMessages({filter: m => m.author.id === interaction.member.user.id, max: 1, time: 60000, errors: ["time"]}).then((msg) => {
                    c.deleteReply();
                    msg.first().delete();

                    client.database.Ticket.update({msgbvnticket: msg.first().content},{where: {guild_id: interaction.guild.id}});
                })
            }
        })
        })
    }
}