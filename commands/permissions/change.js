const util = require('../../util/index')
const Discord = require('discord.js')

const all_perm = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "gw",
    "giveaway",
    "kick",
    "ban",
    "owner"
]

module.exports = {
    name: "change",
    aliases: ["change-permissions", "change-permission", "change-perm", "change-perms"],
    description: "Permet de changer la permission d'une commande en une autre",
    usage: "-change",
    default_perm: "buyer",
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let cmd
        let perm
        const embed = new Discord.EmbedBuilder()
        .setTitle(`${lang == "fr" ? "Changer les permissions" : "Change permissions"}`)
        .setColor(await util.color(client, message, module.exports.name))
        .setTimestamp()
        .setDescription(`${lang == 'fr' ? "Vous pouvez changer la permission d'une commande grâce au menu déroulant.\n\nCommande: \`aucune\`\nPermission: \`aucune\`" : "You can change the permission of a command using the drop-down menu.\n\nCommand: \`aucune\`\nPermission: \`aucune\`"}`)

        const row = new Discord.ActionRowBuilder()
			.addComponents(
				new Discord.SelectMenuBuilder()
					.setCustomId('select')
					.setPlaceholder(`${lang == "fr" ? "Choisissez une option" : "Choose an option"}`)
					.addOptions(
						{
							label: `${lang == "fr" ? "Commande" : "Command"}`,
							description: `${lang == "fr" ? "Changer la commande" : "Change the command"}`,
							value: 'commande',
						},
						{
							label: `${lang == "fr"? "Permission" : "Permission"}`,
							description: `${lang == "fr" ? "Changer la permission" : "Change the permission"}`,
							value: 'permission',
						},
                        {
                            label: `${lang == 'fr' ? "Valider" : "Valide"}`,
                            description: `${lang == 'fr' ? "Valider le changement de permission de la commande" : "Validate the command permission change"}`,
                            value: "valider"
                        }
					),
			);

        let msg = await message.reply({embeds: [embed], components: [row]})
        const collector = msg.createMessageComponentCollector({ componentType: Discord.ComponentType.SelectMenu, time: 0 });

        collector.on('collect', async i => {
            if(i.user.id != message.member.user.id) return i.reply({content: `${lang == "fr" ? "Tu ne peux pas changer le menu de sélection" : "You can't change the selection menu"}`, ephemeral: true})
            if(i.values == "commande") {
                i.reply({content: `${lang == "fr" ? `Veuillez envoyer le nom de la commande`: `Please send the name of the command`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                const collector2 = msg.channel.createMessageCollector({ time: 0, max: 0 });

                collector2.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != message.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                    collector2.stop()
                    i.deleteReply()
                    if(!client.commands.has(m.content)) return m.reply({content: `${lang == "fr" ? "Commande invalide" : "Invalid command"}`, ephemeral: await util.ephemeral(client, m, module.exports.name)})
                    cmd = m.content
                    m.delete()
                    embed.setDescription(`${lang == 'fr' ? `Vous pouvez changer la permission d'une commande grâce au menu déroulant.\n\nCommande: \`${cmd || `${lang == "fr" ? "aucune" : "no"}`}\`\nPermission: \`${perm || `${lang == "fr" ? "aucune" : "no"}`}\`` : `You can change the permission of a command using the drop-down menu.\n\nCommand: \`${cmd || `${lang == "fr" ? "aucune" : "no"}`}\`\nPermission: \`${perm || `${lang == "fr" ? "aucune" : "no"}`}\``}`)
                    msg.edit({embeds: [embed], components: [row]})
                })
            }
            else if(i.values == "permission") {
                i.reply({content: `${lang == "fr" ? `Veuillez envoyer la nouvelle permission (\`1\` / \`2\` / \`3\` / \`4\` / \`5\` / \`gw\` / \`kick\` / \`ban\` / \`owner\`)`: `Please send the name of the command`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                const collector2 = msg.channel.createMessageCollector({ time: 0, max: 0 });

                collector2.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != message.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                    collector2.stop()
                    i.deleteReply()
                    m.delete()
                    if(!all_perm.includes(m.content.toLowerCase())) return m.reply({content: `${lang == "fr" ? "Permission invalide" : "Invalid permission"}`, ephemeral: await util.ephemeral(client, m, module.exports.name)})
                    perm = m.content.toLowerCase()
                    embed.setDescription(`${lang == 'fr' ? `Vous pouvez changer la permission d'une commande grâce au menu déroulant.\n\nCommande: \`${cmd || `${lang == "fr" ? "aucune" : "no"}`}\`\nPermission: \`${perm || `${lang == "fr" ? "aucune" : "no"}`}\`` : `You can change the permission of a command using the drop-down menu.\n\nCommand: \`${cmd || `${lang == "fr" ? "aucune" : "no"}`}\`\nPermission: \`${perm || `${lang == "fr" ? "aucune" : "no"}`}\``}`)
                    msg.edit({embeds: [embed], components: [row]})
                })
            }
            else if(i.values == "valider") {
                let the_cmd = client.commands.has(cmd)
                if(!the_cmd) return i.reply({content: `${lang == 'fr' ? "Veuillez configurer la commande" : "Please configure the command"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                if(!all_perm.includes(perm)) return i.reply({content: `${lang == 'fr' ? "Veuillez configurer la permission" : "Please configure the permission"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                let db = await client.database.Permissions.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
                let perm1_cmd = JSON.parse(db.get("perm1_cmd"))
                let perm2_cmd = JSON.parse(db.get("perm2_cmd"))
                let perm3_cmd = JSON.parse(db.get("perm3_cmd"))
                let perm4_cmd = JSON.parse(db.get("perm4_cmd"))
                let perm5_cmd = JSON.parse(db.get("perm5_cmd"))
                let permGw_cmd = JSON.parse(db.get("permGw_cmd"))
                let permKick_cmd = JSON.parse(db.get("permKick_cmd"))
                let permBan_cmd = JSON.parse(db.get("permBan_cmd"))
                let permOwner_cmd = JSON.parse(db.get("permOwner_cmd"))
                let permBuyer_cmd = JSON.parse(db.get("permBuyer_cmd"))

                let la_perm;

                if(permGw_cmd.includes(cmd)) la_perm = "gw"
                else if(permKick_cmd.includes(cmd)) la_perm = "kick"
                else if(permBan_cmd.includes(cmd)) la_perm = "ban"
                else if(perm1_cmd.includes(cmd)) la_perm = "1"
                else if(perm2_cmd.includes(cmd)) la_perm = "2"
                else if(perm3_cmd.includes(cmd)) la_perm = "3"
                else if(perm4_cmd.includes(cmd)) la_perm = "4"
                else if(perm5_cmd.includes(cmd)) la_perm = "5"
                else if(permOwner_cmd.includes(cmd)) la_perm = "owner"
                else if(permBuyer_cmd.includes(cmd)) la_perm = "buyer"
                if(perm == la_perm) return i.reply({content: `${lang == 'fr' ? `La commande ${cmd} est déjà sur la permission ${perm} ! ` : `Command ${cmd} is already on permission ${perm} !`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})

                let res = "["
                if(la_perm == "1") {perm1_cmd.forEach(p => {if(p == cmd) {}else res += `"${p}",`})}
                else if(la_perm == "2") {perm2_cmd.forEach(p => {if(p == cmd) {}else res += `"${p}",`})}
                else if(la_perm == "3") {perm3_cmd.forEach(p => {if(p == cmd) {}else res += `"${p}",`})}
                else if(la_perm == "4") {perm4_cmd.forEach(p => {if(p == cmd) {}else res += `"${p}",`})}
                else if(la_perm == "5") {perm5_cmd.forEach(p => {if(p == cmd) {}else res += `"${p}",`})}
                else if(la_perm == "gw") {permGw_cmd.forEach(p => {if(p == cmd) {}else res += `"${p}",`})}
                else if(la_perm == "kick") {permKick_cmd.forEach(p => {if(p == cmd) {}else res += `"${p}",`})}
                else if(la_perm == "ban") {permBan_cmd.forEach(p => {if(p == cmd) {}else res += `"${p}",`})}
                else if(la_perm == "owner") {permOwner_cmd.forEach(p => {if(p == cmd) {}else res += `"${p}",`})}
                else if(la_perm == "buyer") {permBuyer_cmd.forEach(p => {if(p == cmd) {}else res += `"${p}",`})}

                if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)
                res += "]"
                client.database.Permissions.update({perm1_cmd: res}, {where: {guild_id: `${message.guild.id}_${client.user.id}`}})

                let res2 = "["
                if(perm == "1") {perm1_cmd.forEach(p => {res2 += `"${p}",`});res2 += `"${cmd}"`;res2 += "]";client.database.Permissions.update({perm1_cmd: res2}, {where: {guild_id: `${message.guild.id}_${client.user.id}`}})}
                else if(perm == "2") {perm2_cmd.forEach(p => {res2 += `"${p}",`});res2 += `"${cmd}"`;res2 += "]";client.database.Permissions.update({perm2_cmd: res2}, {where: {guild_id: `${message.guild.id}_${client.user.id}`}})}
                else if(perm == "3") {perm3_cmd.forEach(p => {res2 += `"${p}",`});res2 += `"${cmd}"`;res2 += "]";client.database.Permissions.update({perm3_cmd: res2}, {where: {guild_id: `${message.guild.id}_${client.user.id}`}})}
                else if(perm == "4") {perm4_cmd.forEach(p => {res2 += `"${p}",`});res2 += `"${cmd}"`;res2 += "]";client.database.Permissions.update({perm4_cmd: res2}, {where: {guild_id: `${message.guild.id}_${client.user.id}`}})}
                else if(perm == "5") {perm5_cmd.forEach(p => {res2 += `"${p}",`});res2 += `"${cmd}"`;res2 += "]";client.database.Permissions.update({perm5_cmd: res2}, {where: {guild_id: `${message.guild.id}_${client.user.id}`}})}
                else if(perm == "gw") {permGw_cmd.forEach(p => {res2 += `"${p}",`});res2 += `"${cmd}"`;res2 += "]";client.database.Permissions.update({permGw_cmd: res2}, {where: {guild_id: `${message.guild.id}_${client.user.id}`}})}
                else if(perm == "kick") {permKick_cmd.forEach(p => {res2 += `"${p}",`});res2 += `"${cmd}"`;res2 += "]";client.database.Permissions.update({permKick_cmd: res2}, {where: {guild_id: `${message.guild.id}_${client.user.id}`}})}
                else if(perm == "ban") {permBan_cmd.forEach(p => {res2 += `"${p}",`});res2 += `"${cmd}"`;res2 += "]";client.database.Permissions.update({permBan_cmd: res2}, {where: {guild_id: `${message.guild.id}_${client.user.id}`}})}
                else if(perm == "owner") {permOwner_cmd.forEach(p => {res2 += `"${p}",`});res2 += `"${cmd}"`;res2 += "]";client.database.Permissions.update({permOwner_cmd: res2}, {where: {guild_id: `${message.guild.id}_${client.user.id}`}})}
                else if(perm == "buyer") {permBuyer_cmd.forEach(p => {res2 += `"${p}",`});res2 += `"${cmd}"`;res2 += "]";client.database.Permissions.update({permBuyer_cmd: res2}, {where: {guild_id: `${message.guild.id}_${client.user.id}`}})}

                i.reply({content: `${lang == "fr" ? `La commande \`${cmd}\` a bien été changer sur la permission \`${perm}\`` : `The command \`${cmd}\` has been changed to the permission \`${perm}\``}`})
            }
        })
    }
}