const Discord = require("discord.js")
const util = require('../../util/index')

const liste = {
    "1": "embed1",
    "2": "embed2",
    "3": "embed3",
    "4": "embed4",
    "5": "embed5",
    "6": "embedGw",
    "7": "embedKick",
    "8": "embedBan",
    "9": "embedOwner",
}

module.exports = {
    name: "commandes",
    description: "Permet de voir toutes les commandes en fonctions des permissions",
    usage: "-commandes",
    aliases: ["commande", "cmd"],
    default_perm: "5",
    run: async(client, interaction, lang) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let db = await client.database.Permissions.findOne({where: {guild_id: interaction.guild.id}})
        let perm1 = JSON.parse(db.get("perm1_cmd"))
        let perm2 = JSON.parse(db.get("perm2_cmd"))
        let perm3 = JSON.parse(db.get("perm3_cmd"))
        let perm4 = JSON.parse(db.get("perm4_cmd"))
        let perm5 = JSON.parse(db.get("perm5_cmd"))
        let permGw = JSON.parse(db.get("permGw_cmd"))
        let permKick = JSON.parse(db.get("permKick_cmd"))
        let permBan = JSON.parse(db.get("permBan_cmd"))
        let permOwner = JSON.parse(db.get("permOwner_cmd"))
        let page = 1
        let perm_1 = ""
        let perm_2 = ""
        let perm_3 = ""
        let perm_4 = ""
        let perm_5 = ""
        let perm_Gw = ""
        let perm_Kick = ""
        let perm_Ban = ""
        let perm_Owner = ""
        perm1.forEach(p => perm_1 += `\`${p}\` `)
        perm2.forEach(p => perm_2 += `\`${p}\` `)
        perm3.forEach(p => perm_3 += `\`${p}\` `)
        perm4.forEach(p => perm_4 += `\`${p}\` `)
        perm5.forEach(p => perm_5 += `\`${p}\` `)
        permGw.forEach(p => perm_Gw += `\`${p}\` `)
        permKick.forEach(p => perm_Kick += `\`${p}\` `)
        permBan.forEach(p => perm_Ban += `\`${p}\` `)
        permOwner.forEach(p => perm_Owner += `\`${p}\` `)

        console.log(perm_1, perm_2, perm_3, perm_4, perm_5, perm_Owner)

        const embed1 = new Discord.EmbedBuilder()
        .setTitle("Permission 1")
        .setColor(await util.color(client, interaction, module.exports.name))
        .setTimestamp()
        .setDescription(`${perm_1}`)
        .setFooter({text: `Page 1/9`})

        const embed2 = new Discord.EmbedBuilder()
        .setTitle("Permission 2")
        .setColor(await util.color(client, interaction, module.exports.name))
        .setTimestamp()
        .setDescription(`${perm_2 || `${lang == 'fr' ? "Aucune commande dans cette permission" : "No command in this permission"}`}`)

        const embed3 = new Discord.EmbedBuilder()
        .setTitle("Permission 3")
        .setColor(await util.color(client, interaction, module.exports.name))
        .setTimestamp()
        .setDescription(`${perm_3 || `${lang == 'fr' ? "Aucune commande dans cette permission" : "No command in this permission"}`}`)

        const embed4 = new Discord.EmbedBuilder()
        .setTitle("Permission 4")
        .setColor(await util.color(client, interaction, module.exports.name))
        .setTimestamp()
        .setDescription(`${perm_4 || `${lang == 'fr' ? "Aucune commande dans cette permission" : "No command in this permission"}`}`)

        const embed5 = new Discord.EmbedBuilder()
        .setTitle("Permission 5")
        .setColor(await util.color(client, interaction, module.exports.name))
        .setTimestamp()
        .setDescription(`${perm_5 || `${lang == 'fr' ? "Aucune commande dans cette permission" : "No command in this permission"}`}`)

        const embedGw = new Discord.EmbedBuilder()
        .setTitle("Permission Giveaway")
        .setColor(await util.color(client, interaction, module.exports.name))
        .setTimestamp()
        .setDescription(`${perm_Gw || `${lang == 'fr' ? "Aucune commande dans cette permission" : "No command in this permission"}`}`)

        const embedKick = new Discord.EmbedBuilder()
        .setTitle("Permission Kick")
        .setColor(await util.color(client, interaction, module.exports.name))
        .setTimestamp()
        .setDescription(`${perm_Kick || `${lang == 'fr' ? "Aucune commande dans cette permission" : "No command in this permission"}`}`)

        const embedBan = new Discord.EmbedBuilder()
        .setTitle("Permission Ban")
        .setColor(await util.color(client, interaction, module.exports.name))
        .setTimestamp()
        .setDescription(`${perm_Ban || `${lang == 'fr' ? "Aucune commande dans cette permission" : "No command in this permission"}`}`)

        const embedOwner = new Discord.EmbedBuilder()
        .setTitle("Permission Owner")
        .setColor(await util.color(client, interaction, module.exports.name))
        .setTimestamp()
        .setDescription(`${perm_Owner || `${lang == 'fr' ? "Aucune commande dans cette permission" : "No command in this permission"}`}`)


        const row = new Discord.ActionRowBuilder()
			.addComponents(
				new Discord.ButtonBuilder()
					.setCustomId('gauche')
					.setLabel('⬅️')
					.setStyle(Discord.ButtonStyle.Primary),
                new Discord.ButtonBuilder()
                    .setCustomId('close')
                    .setLabel('❌')
                    .setStyle(Discord.ButtonStyle.Primary),
                new Discord.ButtonBuilder()
                    .setCustomId('droite')
                    .setLabel('➡️')
                    .setStyle(Discord.ButtonStyle.Primary),
                
			);
        let msg = await interaction.channel.send({embeds: [embed1], components: [row]})
        interaction.reply({content: `${lang == 'fr' ? "Voici le panel des commandes" : "Here is the command panel"}`})
        
        const data_res = msg.createMessageComponentCollector({ componentType: Discord.ComponentType.Button, time: 0 });

        data_res.on("collect", async (i) => {
            if(i.user.id != interaction.member.id) return i.reply({content: `${lang == "fr" ? "Tu ne pas faire cette action !" : "You can't do this !"}`, ephemeral: true})
            if (i.customId === "gauche") {
                if(page == 0) return;
                page -= 1
                let le_embed = liste[String(page)]
                if(!le_embed) return;
                if(le_embed == "embed1") {embed1.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embed1], components: [row]})}
                else if(le_embed == "embed2") {embed2.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embed2], components: [row]})}
                else if(le_embed == "embed3") {embed3.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embed3], components: [row]})}
                else if(le_embed == "embed4") {embed4.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embed4], components: [row]})}
                else if(le_embed == "embed5") {embed5.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embed5], components: [row]})}
                else if(le_embed == "embedGw") {embedGw.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embedGw], components: [row]})}
                else if(le_embed == "embedKick") {embedKick.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embedKick], components: [row]})}
                else if(le_embed == "embedBan") {embedBan.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embedBan], components: [row]})}
                else if(le_embed == "embedOwner") {embedOwner.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embedOwner], components: [row]})}

            }
            else if (i.customId === "droite") {
                if(page == 9) return;
                page += 1
                let le_embed = liste[String(page)]
                console.log(le_embed)
                if(!le_embed) return;
                if(le_embed == "embed1") {embed1.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embed1], components: [row]})}
                else if(le_embed == "embed2") {embed2.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embed2], components: [row]})}
                else if(le_embed == "embed3") {embed3.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embed3], components: [row]})}
                else if(le_embed == "embed4") {embed4.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embed4], components: [row]})}
                else if(le_embed == "embed5") {embed5.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embed5], components: [row]})}
                else if(le_embed == "embedGw") {embedGw.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embedGw], components: [row]})}
                else if(le_embed == "embedKick") {embedKick.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embedKick], components: [row]})}
                else if(le_embed == "embedBan") {embedBan.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embedBan], components: [row]})}
                else if(le_embed == "embedOwner") {embedOwner.setFooter({text:`Page ${page} / 9`});return msg.edit({embeds: [embedOwner], components: [row]})}

            }
            else if(i.customId == "close") {
                data_res.stop()
                let le_embed = liste[String(page)]
                if(!le_embed) return;
                if(le_embed == "embed1") {return msg.edit({embeds: [embed1], components: []})}
                else if(le_embed == "embed2") {return msg.edit({embeds: [embed2], components: []})}
                else if(le_embed == "embed3") {return msg.edit({embeds: [embed3], components: []})}
                else if(le_embed == "embed4") {return msg.edit({embeds: [embed4], components: []})}
                else if(le_embed == "embed5") {return msg.edit({embeds: [embed5], components: []})}
                else if(le_embed == "embedGw") {return msg.edit({embeds: [embedGw], components: []})}
                else if(le_embed == "embedKick") {return msg.edit({embeds: [embedKick], components: []})}
                else if(le_embed == "embedBan") {return msg.edit({embeds: [embedBan], components: []})}
                else if(le_embed == "embedOwner") {return msg.edit({embeds: [embedOwner], components: []})}
            }
        })
    }
}