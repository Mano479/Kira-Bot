const Discord = require('discord.js'); 
const {bot} = require('../../structure/client'); 
const {MessageEmbed, Message} = require('discord.js'); 
const util = require('../../util/index')
const color_convert = require('color-convert')

module.exports = {
    name: "embed", 
    aliases: ["embedbuilder"], 
    description: "faire un embed personnalisé soi-même", 
    usage: "+embed",
    default_perm: "4",
    /**
     * 
     * @param {Bot} client 
     * @param {Message} message 
     * @param {String[]} args 
     */
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

        const row = new Discord.ActionRowBuilder()
        .addComponents(
            new Discord.SelectMenuBuilder()
            .setCustomId("embedselect")
            .setPlaceholder("Clique ici pour modifier l'embed")
            .addOptions(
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
                },
                {
                    label: "Annuler", 
                    description: "Clique ici pour annuler l'embed", 
                    value: "cancel", 
                    emoji: "❌"
                }, 
                {
                    label: "Valider", 
                    description: "Clique ici pour valider et envoyer l'embed", 
                    value: "valider",
                    emoji: "✅" 
                }
            )
        ); 
        let embed = new Discord.EmbedBuilder()
        .setDescription("ㅤ")
        .setColor("BLACK")
        

        message.reply({content: "**Cliquez sur le menu déroulant pour modifier l'embed**", embeds: [embed], components: [row]}).then((msgembed) => {
        
        

        const collector = message.channel.createMessageComponentCollector({time: 0, componentType: Discord.ComponentType.SelectMenu}); 

        collector.on("collect", async(c) => {
            if(c.user.id !== message.author.id) return;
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
                        embed.setColor(Discord.resolveColor(color_convert.keyword.rgb("black")))
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "yellow"){
                        embed.setColor(Discord.resolveColor(color_convert.keyword.rgb("yellow")))
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "blue"){
                        embed.setColor(Discord.resolveColor(color_convert.keyword.rgb("blue")))
                        msgembed.edit({embeds: [embed]});
                    }
                    else if(collected.first().content === "purple"){
                        embed.setColor(Discord.resolveColor(color_convert.keyword.rgb("purple")))
                        msgembed.edi({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "blurple"){
                        embed.setColor(Discord.resolveColor(color_convert.keyword.rgb("blueviolet")))
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "grey"){
                        embed.setColor(Discord.resolveColor(color_convert.keyword.rgb("grey")))
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "orange"){
                        embed.setColor(Discord.resolveColor(color_convert.keyword.rgb("orange")))
                        msgembed.edit({embeds: [embed]});
                    }
                    else if(collected.first().content === "green"){
                        embed.setColor(Discord.resolveColor(color_convert.keyword.rgb("green")))
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "red"){
                        embed.setColor(Discord.resolveColor(color_convert.keyword.rgb("red")))
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "brown"){
                        embed.setColor(Discord.resolveColor(color_convert.keyword.rgb("brown")))
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "pink"){
                        embed.setColor(Discord.resolveColor(color_convert.keyword.rgb("pink")))
                        msgembed.edit({embeds: [embed]});
                    }
                    else if(collected.first().content === "beige"){
                        embed.setColor(Discord.resolveColor(color_convert.keyword.rgb("beige")))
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
                            embed.setFooter({text:`${collected.first().content}`})
                            msgembed.edit({embeds: [embed]}); 
                        } else {
                            let image = collected2.first().attachments.first()?.url; 
                            if(!image){
                                message.channel.send("Image ou lien invalide"); 
                                message.delete(); 
                            }
                            embed.setFooter({text: `${collected.first().content}`, iconURL: image})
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
                        collected2.delete()
                        collected2.first().delete();
                        if(collected2.first().content === "aucun"){
                            embed.setAuthor({text: `${collected.first().content}`})
                            msgembed.edit({embeds: [embed]}); 
                        } else {
                        let image = collected2.first().attachments.first()?.url; 
                        if(!image){
                            message.channel.send("Image invalide");
                            return
                        }
                        embed.setFooter({text: `${collected.first().content}`,iconURL: image})
                        msgembed.edit({embeds: [embed]}); 
                    }
                    }).catch(err => {console.log(err);message.channel.send("Vous avez pris trop de temps pour répondre")})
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
            if(value === "cancel"){
                c.reply("Êtes-vous sûr de vouloir supprimer l'embed ?")
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
                    c.deleteReply();
                    collected.first().delete(); 
                    if(collected.first().content === "oui"){
                        msgembed.delete();
                    }
                    else if(collected.first().content === "non"){
                        return;
                    }
                }).catch(err => message.channel.send("Vous avez pris trop de temps pour répondre"))
            }
            if(value === "valider"){
                c.reply("Veuillez m'indiquer un salon où je dois envoyer l'embed"); 
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((collected) => {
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
                            channel.send({embeds: [embed]}); 
                            message.channel.send(`L'embed a bien été envoyé dans <#${channel.id}>`); 
                        }
                    }
                }).catch(err => {
                    return message.channel.send("Vous avez pris trop de temps pour répondre"); 
                })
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
                    embed.addFields({name: `${collected.first().content}`, value: `${collect2.first().content}`})
                    msgembed.edit({embeds: [embed]}); 
                }).catch(err => {console.log(err);message.channel.send("Vous avez pris trop de temps pour répondre")})
                }).catch(err => message.channel.send("Vous avez pris trop de temps pour répondre"))
            }

            if(value === "delfields"){
                console.log(embed)
                if(embed.data.fields.length < 1) return message.channel.send("Il n'y a aucun field à retiré");
                c.reply(`Quel est le numéro du field que vous voulez retiré ?`); 
                message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((co) => {
                    co.first().delete();
                    c.deleteReply(); 

                    if(isNaN(co.first().content)) return message.channel.send("Veuillez me donner un nombre valide"); 
                    if(co.first().content > embed.data.fields.length) return message.channel.send("Il n'y a pas autant de fields dans cet embed"); 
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
                        embed.setTimestamp()
                        msgembed.edit({embeds: [embed]}); 
                    }
                    else if(collected.first().content === "non" && collected.first().content === "Non"){
                        return;
                    }
                })
            }
        })
        collector.on("end", async(c) => {
            msgembed.delete(); 
        })
    }); 
    }
}