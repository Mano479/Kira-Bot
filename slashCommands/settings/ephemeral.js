const Discord = require('discord.js')
const util = require('../../util/index')

const yes = [
    "yes",
    "y",
    "oui",
    "o"
]

const reponses = [
    "yes",
    "no",
    "y",
    "n",
    "oui",
    "non",
    "o",
    "n"
]

module.exports = {
    name: "ephemeral",
    aliases: [],
    usage: "-ephemeral",
    description: "Permet de changer l'ephemeral des commandes",
    run: async(client, interaction, lang) => {
        let db = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

            let my_ephemerals = JSON.parse(db.get("ephemerals"))
            let description = ""
            my_ephemerals.forEach(clr => {
                description += `${clr.name} -> ${clr.value == "true" ? `${lang == "fr" ? "oui" : "yes"}` : `${lang == 'fr' ? "non" : "no"}`}\n`
            })
            let embed = new Discord.EmbedBuilder()
            .setTitle(`${lang == "fr" ? "Éphemeral" : "Ephemeral"}`)
            .setDescription(`${lang == "fr" ? "Voici toutes les des diférentes commandes avec leur ephemeral ou non:\n\n" + `${description}` : "Here are all the different commands with their ephemeral or not:\n\n" + `${description}`}`)
            .setColor(await util.color(client, interaction, "ephemeral"))
            const row = new Discord.ActionRowBuilder()
			.addComponents(
				new Discord.SelectMenuBuilder()
					.setCustomId('select')
					.setPlaceholder(`${lang == "fr" ? "Choisissez une option" : "Choose an option"}`)
					.addOptions(
						{
							label: `${lang == "fr" ? "Éphemeral global" : "Global ephemeral"}`,
							description: `${lang == "fr" ? "Activer / désactiver l'ephemeral global" : "Active or desactive global ephemeral"}`,
							value: 'all_ephemeral',
						},
						{
							label: `${lang == "fr"? "Éphemeral d'une commande" : "Ephemeral of a command"}`,
							description: `${lang == "fr" ? "Activer / désactiver l'ephemeral d'une commande" : "Activate / deactivate the ephemeral of a command"}`,
							value: 'ephemeral',
						}
					),
			);

            let msg = await interaction.channel.send({embeds: [embed], components: [row]})
            interaction.reply({content: `${lang == "fr" ? "Voici le panel pour changer l'éphemeral des commandes" : "Here is the panel to change the ephemeral of command"}`, ephemeral: await util.ephemeral(client, interaction, "ephemeral")})
            
            const collector = msg.createMessageComponentCollector({ componentType: Discord.ComponentType.SelectMenu, time: 0 });

            collector.on('collect', async i => {
                    if(i.user.id != interaction.member.user.id) return i.reply({content: `${lang == "fr" ? "Tu ne peux pas changer le menu de sélection" : "You can't change the selection menu"}`, ephemeral: await util.ephemeral(client, interaction, "ephemeral")})
                    if(i.values == "all_ephemeral") {
                        let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer \`oui\` pour activer l'éphemeral global ou \`non\` pour le désactiver" : "Please send \`yes\` to enable global ephemeral or \`no\` to disable it"}`, ephemeral: await util.ephemeral(client, interaction, "ephemeral")})
                        const collector = msg.channel.createMessageCollector({ time: 0, max: 0 });

                        collector.on('collect', async m => {
                            if(m.author.bot) return;
                            if(m.author.id != interaction.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: await util.ephemeral(client, interaction, "ephemeral")});
                            if(reponses.includes(m.content.toLowerCase())) {
                                let db_1 = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
                                let color = JSON.parse(db_1.get("ephemerals"))
                                let result = "["
                                let rep = false
                                if(yes.includes(m.content.toLowerCase())) rep = true
                                color.forEach(clr => {
                                    clr.value = m.content.toUpperCase()
                                    result += `{"name": "${clr.name}", "value": "${rep}"},`
                                })
                                result = result.slice(0, -1)
                                result += "]"
                                console.log(result)
                                await client.database.Settings.update({ephemerals: result}, {where: {guild_id: interaction.guild.id}})
                                interaction.channel.send({content: `${lang == "fr" ? `${rep == true ? "L'éphemeral a bien été activé globalement" : "L'éphemeral a bien été désactivé globalement"}` : `${rep == true ? "The ephemeral has been activated globally" : "The ephemeral has been deactivated globally"}`}`})
                                let db1 = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
                                let color1 = JSON.parse(db1.get("ephemerals"))
                                let description1 = ""
                                color1.forEach(clr => {
                                    description1 += `${clr.name} -> ${clr.value == "true" ? `${lang == "fr" ? "oui" : "yes"}` : `${lang == 'fr' ? "non" : "no"}`}\n`
                                })
                                let embed2 = new Discord.EmbedBuilder()
                                .setTitle(`${lang == "fr" ? "Éphemeral" : "Ephemeral"}`)
                                .setDescription(`${lang == "fr" ? "Voici toutes les des diférentes commandes avec leur ephemeral ou non:\n\n" + `${description1}` : "Here are all the different commands with their ephemeral or not:\n\n" + `${description1}`}`)
                                .setColor(await util.color(client, interaction, "ephemeral"))
                                msg.edit({embeds: [embed2], components: [row]})
                                collector.stop()
                            }
                            else {collector.stop() ;return interaction.channel.send({content: `${lang == "fr" ? "Couleur invalide..." : "Invalid color..."}`})}
                        });

                    }
                    if(i.values == "ephemeral") {
                        let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer le nom de la commande pour changer son éphemeral" : "Please send the name of the command to change its ephemeral"}`, ephemeral: await util.ephemeral(client, interaction, "ephemeral")})
                        const collector = msg.channel.createMessageCollector({ time: 0, max: 0 });

                        collector.on('collect', async m => {
                            if(m.author.bot) return;
                            if(m.author.id != interaction.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: await util.ephemeral(client, interaction, "ephemeral")});
                            if(client.commands.has(m.content)) {
                                collector.stop()
                                let msg2 = await interaction.channel.send({content: `${lang == "fr" ? "D'accord ! Veuillez maintenant envoyer \`oui\` pour activer l'éphemeral ou \`non\` pour désactiver l'ephemeral" : "OK ! Please now send \`yes\` to enable ephemeral or \`no\` to disable ephemeral"}`})
                                const collector2 = msg2.channel.createMessageCollector({ time: 0, max: 0 });

                                collector2.on('collect', async b => {
                                    if(reponses.includes(b.content.toLowerCase())) {
                                        let db_2 = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
                                        let color = JSON.parse(db_2.get("ephemerals"))
                                        let result2 = "["
                                        let rep = false
                                        if(yes.includes(b.content.toLowerCase())) rep = true
                                        color.forEach(clr => {
                                            console.log(clr.name)
                                            if(clr.name == m.content) clr.value = rep
                                            result2 += `{"name": "${clr.name}", "value": "${clr.value}"},`
                                        })
                                        result2 = result2.slice(0, -1)
                                        result2 += "]"
                                        console.log(result2)
                                        await client.database.Settings.update({ephemerals: result2}, {where: {guild_id: interaction.guild.id}})
                                        interaction.channel.send({content: `${lang == "fr" ? `${rep == true ? "L'éphemeral a bien été activé sur la comande " + m.content.toLowerCase() : "L'éphemeral a bien été désactivé sur la commande " + m.content.toLowerCase()}` : `${rep == true ? "The ephemeral has been activated on the command " + m.content.toLowerCase() : "The ephemeral has been deactivated on the order " + m.content.toLowerCase()}`}`})
                                        let db2 = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
                                        let color2 = JSON.parse(db2.get("ephemerals"))
                                        let description2 = ""
                                        color2.forEach(clr => {
                                            description2 += `${clr.name} -> ${clr.value == "true" ? `${lang == "fr" ? "oui" : "yes"}` : `${lang == 'fr' ? "non" : "no"}`}\n`
                                        })
                                        let embed2 = new Discord.EmbedBuilder()
                                        .setTitle(`${lang == "fr" ? "Éphemeral" : "Ephemeral"}`)
                                        .setDescription(`${lang == "fr" ? "Voici toutes les des diférentes commandes avec leur ephemeral ou non:\n\n" + `${description2}` : "Here are all the different commands with their ephemeral or not:\n\n" + `${description2}`}`)
                                        .setColor(await util.color(client, interaction, "ephemeral"))
                                        msg.edit({embeds: [embed2], components: [row]})
                                        collector2.stop()
                                    }
                                    else {collector2.stop();return interaction.channel.send({content: `${lang == "fr" ? "Réponse invalide..." : "Invalid response..."}`})}
                                })
                            }
                            else {collector.stop();return interaction.channel.send({content: `${lang == "fr" ? "Commande invalide" : "Invalid command"}`})}
                        });
                    }
                })
        }
}