const Discord = require('discord.js')
const {bot} = require('../../structure/client'); 
const util = require('../../util/index')
module.exports = {
  name: 'joinleave',
  description: 'Permet de changer le salon et le message de bienvenue / au-revoir',
  usage: '-joinleave',
  default_perm: "owner",
  aliases: ["welcome", "bienvenue", "bye", "leave"],
  /**
   * 
   * @param {bot} client 
   * @param {Discord.Message} message 
   * @param {String[]} args 
   * @param {*} lang 
   * @param {string} commandName 
   */
  run: async(client, message, args, lang, commandName) => {
    if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

    const row = new Discord.ActionRowBuilder()
        .addComponents(
            new Discord.ButtonBuilder()
            .setCustomId("msgbvn")
            .setLabel("Message de bienvenue")
            .setStyle(Discord.ButtonStyle.Primary), 
            new Discord.ButtonBuilder()
            .setCustomId("chbvn")
            .setLabel("Salon de bienvenue")
            .setStyle(Discord.ButtonStyle.Danger), 
            new Discord.ButtonBuilder()
            .setCustomId("enablebvn")
            .setLabel("Activer bienvenue")
            .setStyle(Discord.ButtonStyle.Success)
        ); 

        const row2 = new Discord.ActionRowBuilder()
        .addComponents(
            new Discord.ButtonBuilder()
            .setCustomId("msgleave")
            .setLabel("Message de leave")
            .setStyle(Discord.ButtonStyle.Primary), 
            new Discord.ButtonBuilder()
            .setCustomId("chleave")
            .setLabel("Salon de leave")
            .setStyle(Discord.ButtonStyle.Danger), 
            new Discord.ButtonBuilder()
            .setCustomId("enableleave")
            .setLabel("Activer leave")
            .setStyle(Discord.ButtonStyle.Success)
        ); 

        const row3 = new Discord.ActionRowBuilder()
        .addComponents(
            new Discord.ButtonBuilder()
            .setCustomId("disablebvn")
            .setLabel("Désactiver bienvenue")
            .setStyle(Discord.ButtonStyle.Secondary), 
            new Discord.ButtonBuilder()
            .setCustomId("disableleave")
            .setLabel("Désactiver leave")
            .setStyle(Discord.ButtonStyle.Secondary)
        );
        let db = await client.database.Invites.findOne({where: {id_guild: `${message.guild.id}_${client.user.id}`}})
        if(!db) {
            client.database.Invites.create({
                id_guild: message.guild.id,
            })
            await client.database.Invites.sync()
            db = await client.database.Invites.findOne({where: {id_guild: `${message.guild.id}_${client.user.id}`}})
        }
        let msgjoin = db.get(`joinmsg`); 

        let chjoin = db.get(`joinch`);
        
        let join = db.get(`join`);
        
        let msgleave = db.get(`leavemsg`); 

        let chleave = db.get(`leavech`); 

        let leave = db.get(`leave`);

        let embed = new Discord.EmbedBuilder()
        .setTitle("JoinLeave")
        .setFields(
            {name: `Message de bienvenue`, value: `${msgjoin || "Aucun message"}`, inline: true},
            {name: `Salon de bienvenue`, value: `${chjoin == "0" ? "Aucun salon" : `<#${chjoin}>`}`, inline: true},
            {name: `Statut de bienvenue`, value: `${join == "0" ? "Désactivé" : "Activé"}`, inline: true}, 
            {name: `Message de leave`, value: `${msgleave || "Aucun message"}`, inline: true}, 
            {name: `Salon de leave`, value: `${chleave == "0" ? "Aucun salon" : `<#${chleave}>`}`, inline: true}, 
            {name: `Statut de leave`, value: `${leave == "0" ? "Désactivé" : "Activé"}`, inline: true}
        )
        .setColor(await util.color(client, message, module.exports.name))
        .setTimestamp()

        message.channel.send({embeds: [embed], components: [row, row2, row3]}).then((msgembed) => {
            const collector = message.channel.createMessageComponentCollector({componentType: Discord.ComponentType.Button, filter: m => m.member.user.id === message.author.id, time: 0}); 
            
            collector.on("collect", async(c) => {
                const value = c.customId;

                if(value === "msgbvn"){
                    c.reply("Donnez moi le message de bienvenue (`-variables`)"); 
                    message.channel.awaitMessages({filter: m=> m.author.id === message.author.id, max:1, time:60000, errors:["time"]}).then((msg) => {
                        console.log(msg)
                        c.deleteReply();
                        msg.first().delete();

                        client.database.Invites.update({joinmsg: msg.first().content}, {where: {id_guild: `${message.guild.id}_${client.user.id}`}});
                        msgjoin = msg.first().content
                        embed.setFields(
                            {name: `Message de bienvenue`, value: `${msgjoin || "Aucun message"}`, inline: true},
                            {name: `Salon de bienvenue`, value: `${chjoin == "0" ? "Aucun salon" : `<#${chjoin}>`}`, inline: true},
                            {name: `Statut de bienvenue`, value: `${join == "0" ? "Désactivé" : "Activé"}`, inline: true}, 
                            {name: `Message de leave`, value: `${msgleave || "Aucun message"}`, inline: true}, 
                            {name: `Salon de leave`, value: `${chleave == "0" ? "Aucun salon" : `<#${chleave}>`}`, inline: true}, 
                            {name: `Statut de leave`, value: `${leave == "0" ? "Désactivé" : "Activé"}`, inline: true}
                        ); 
                        msgembed.edit({embeds: [embed]});
                    })
                }
                if(value === "chbvn"){
                    c.reply("Donnez moi le salon de bienvenue"); 
                    message.channel.awaitMessages({filter: m=>m.author.id===message.author.id,max:1,time:60000,errors:["time"]}).then((msg) => {
                        c.deleteReply();
                        msg.first().delete();

                        let channel = msg.first().mentions.channels.first() || msg.guild.channels.cache.get(msg.first().content); 
                        if(!channel) return message.channel.send(`Salon invalide`);

                        client.database.Invites.update({joinch: channel.id}, {where: {id_guild: `${message.guild.id}_${client.user.id}`}});
                        chjoin = channel.id
                        embed.setFields(
                            {name: `Message de bienvenue`, value: `${msgjoin || "Aucun message"}`, inline: true},
                            {name: `Salon de bienvenue`, value: `${chjoin == "0" ? "Aucun salon" : `<#${chjoin}>`}`, inline: true},
                            {name: `Statut de bienvenue`, value: `${join == "0" ? "Désactivé" : "Activé"}`, inline: true}, 
                            {name: `Message de leave`, value: `${msgleave || "Aucun message"}`, inline: true}, 
                            {name: `Salon de leave`, value: `${chleave == "0" ? "Aucun salon" : `<#${chleave}>`}`, inline: true}, 
                            {name: `Statut de leave`, value: `${leave == "0" ? "Désactivé" : "Activé"}`, inline: true}
                        ); 
                        msgembed.edit({embeds: [embed]});
                    });
                }
                if(value === "enablebvn"){
                        let db_1 = await client.database.Invites.findOne({where: {id_guild: `${message.guild.id}_${client.user.id}`}})
                        if(db_1.get(`join`) === "1") return;

                        client.database.Invites.update({join: "1"}, {where: {id_guild: `${message.guild.id}_${client.user.id}`}});

                        join = "1"
                        embed.setFields(
                            {name: `Message de bienvenue`, value: `${msgjoin || "Aucun message"}`, inline: true},
                            {name: `Salon de bienvenue`, value: `${chjoin == "0" ? "Aucun salon" : `<#${chjoin}>`}`, inline: true},
                            {name: `Statut de bienvenue`, value: `${join == "0" ? "Désactivé" : "Activé"}`, inline: true}, 
                            {name: `Message de leave`, value: `${msgleave || "Aucun message"}`, inline: true}, 
                            {name: `Salon de leave`, value: `${chleave == "0" ? "Aucun salon" : `<#${chleave}>`}`, inline: true}, 
                            {name: `Statut de leave`, value: `${leave == "0" ? "Désactivé" : "Activé"}`, inline: true}
                        ); 
                        c.update({embeds: [embed]}).catch(err => {throw err});
                }
                if(value === "msgleave"){
                    c.reply("Donnez moi le message de leave (`-variables`)"); 
                    message.channel.awaitMessages({filter: m=>m.author.id===message.author.id,max:1,time:60000,errors:["time"]}).then((msg) => {
                        c.deleteReply();
                        msg.first().delete();

                        client.database.Invites.update({leavemsg: msg.first().content}, {where: {id_guild: `${message.guild.id}_${client.user.id}`}});

                        msgleave = msg.first().content
                        embed.setFields(
                            {name: `Message de bienvenue`, value: `${msgjoin || "Aucun message"}`, inline: true},
                            {name: `Salon de bienvenue`, value: `${chjoin == "0" ? "Aucun salon" : `<#${chjoin}>`}`, inline: true},
                            {name: `Statut de bienvenue`, value: `${join == "0" ? "Désactivé" : "Activé"}`, inline: true}, 
                            {name: `Message de leave`, value: `${msgleave || "Aucun message"}`, inline: true}, 
                            {name: `Salon de leave`, value: `${chleave == "0" ? "Aucun salon" : `<#${chleave}>`}`, inline: true}, 
                            {name: `Statut de leave`, value: `${leave == "0" ? "Désactivé" : "Activé"}`, inline: true}
                        ); 
                        msgembed.edit({embeds: [embed]}).catch(err => {throw err});
                    })
                }
                if(value === "chleave"){
                    c.reply("Donnez moi le salon de leave"); 
                    message.channel.awaitMessages({filter: m=>m.author.id===message.author.id,max:1,time:60000,errors:["time"]}).then((msg) => {
                        c.deleteReply();
                        msg.first().delete();

                        let channel = msg.first().mentions.channels.first() || message.guild.channels.cache.get(msg.first().content); 
                        if(!channel) return message.channel.send(`Salon invalide`);

                        client.database.Invites.update({leavech: channel.id}, {where: {id_guild: `${message.guild.id}_${client.user.id}`}});
                        chleave = channel.id
                        embed.setFields(
                            {name: `Message de bienvenue`, value: `${msgjoin || "Aucun message"}`, inline: true},
                            {name: `Salon de bienvenue`, value: `${chjoin == "0" ? "Aucun salon" : `<#${chjoin}>`}`, inline: true},
                            {name: `Statut de bienvenue`, value: `${join == "0" ? "Désactivé" : "Activé"}`, inline: true}, 
                            {name: `Message de leave`, value: `${msgleave || "Aucun message"}`, inline: true}, 
                            {name: `Salon de leave`, value: `${chleave == "0" ? "Aucun salon" : `<#${chleave}>`}`, inline: true}, 
                            {name: `Statut de leave`, value: `${leave == "0" ? "Désactivé" : "Activé"}`, inline: true}
                        ); 
                        msgembed.edit({embeds: [embed]}).catch(err => {throw err});
                    });
                }
                if(value === "enableleave"){
                    let db_1 = await client.database.Invites.findOne({where: {id_guild: `${message.guild.id}_${client.user.id}`}})

                    if(db_1.get(`leave`) === "1") return;

                        client.database.Invites.update({leave: "1"}, {where: {id_guild: `${message.guild.id}_${client.user.id}`}});
                        leave = "1"
                        embed.setFields(
                            {name: `Message de bienvenue`, value: `${msgjoin || "Aucun message"}`, inline: true},
                            {name: `Salon de bienvenue`, value: `${chjoin == "0" ? "Aucun salon" : `<#${chjoin}>`}`, inline: true},
                            {name: `Statut de bienvenue`, value: `${join == "0" ? "Désactivé" : "Activé"}`, inline: true}, 
                            {name: `Message de leave`, value: `${msgleave || "Aucun message"}`, inline: true}, 
                            {name: `Salon de leave`, value: `${chleave == "0" ? "Aucun salon" : `<#${chleave}>`}`, inline: true}, 
                            {name: `Statut de leave`, value: `${leave == "0" ? "Désactivé" : "Activé"}`, inline: true}
                        );  
                        c.update({embeds: [embed]}).catch(err => {throw err});
                }
                if(value === "disablebvn"){
                    let db_1 = await client.database.Invites.findOne({where: {id_guild: `${message.guild.id}_${client.user.id}`}})

                    if(db_1.get(`join`) === null || db_1.get(`join`) === "0") return;

                        client.database.Invites.update({join: "0"}, {where: {id_guild:message.guild.id}});
                        join = "0"
                        embed.setFields(
                            {name: `Message de bienvenue`, value: `${msgjoin || "Aucun message"}`, inline: true},
                            {name: `Salon de bienvenue`, value: `${chjoin == "0" ? "Aucun salon" : `<#${chjoin}>`}`, inline: true},
                            {name: `Statut de bienvenue`, value: `${join == "0" ? "Désactivé" : "Activé"}`, inline: true}, 
                            {name: `Message de leave`, value: `${msgleave || "Aucun message"}`, inline: true}, 
                            {name: `Salon de leave`, value: `${chleave == "0" ? "Aucun salon" : `<#${chleave}>`}`, inline: true}, 
                            {name: `Statut de leave`, value: `${leave == "0" ? "Désactivé" : "Activé"}`, inline: true}
                        ); 
                        c.update({embeds: [embed]}).catch(err => {throw err});
                }
                if(value === "disableleave"){
                    let db_1 = await client.database.Invites.findOne({where: {id_guild: `${message.guild.id}_${client.user.id}`}})
                    console.log(db_1.get("leave"))
                    if(db_1.get(`leave`) === null || db.get(`leave`) === "0") return;

                        client.database.Invites.update({leave: "0"}, {where: {id_guild: `${message.guild.id}_${client.user.id}`}});
                        leave = "0"
                        embed.setFields(
                            {name: `Message de bienvenue`, value: `${msgjoin || "Aucun message"}`, inline: true},
                            {name: `Salon de bienvenue`, value: `${chjoin == "0" ? "Aucun salon" : `<#${chjoin}>`}`, inline: true},
                            {name: `Statut de bienvenue`, value: `${join == "0" ? "Désactivé" : "Activé"}`, inline: true}, 
                            {name: `Message de leave`, value: `${msgleave || "Aucun message"}`, inline: true}, 
                            {name: `Salon de leave`, value: `${chleave == "0" ? "Aucun salon" : `<#${chleave}>`}`, inline: true}, 
                            {name: `Statut de leave`, value: `${leave == "0" ? "Désactivé" : "Activé"}`, inline: true}
                        ); 
                        c.update({embeds: [embed]}).catch(err => {throw err});
                }
            })
        })
  }
}