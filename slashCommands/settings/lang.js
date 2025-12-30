const util = require('../../util/index')
const Discord = require('discord.js')

module.exports = {
    name: "lang",
    description: "Permet de changer la langue du serveur ou du bot",
    usage: "-lang",
    default_perm: "owner",
    aliases: ["langue", "setlang"],
    run: async(client, interaction, lang) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let db = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
        let lang_db = db.get("lang")

        const embed = new Discord.EmbedBuilder()
        .setTitle(`${lang == 'fr' ? "Langue" : "Language"}`)
        .setColor(await util.color(client, interaction, module.exports.name))
        .setTimestamp()
        .setDescription(`${lang == 'fr' ? "Langue actuelle: " + lang_db : `Current language: ${lang_db}`}`)
        
        const row = new Discord.ActionRowBuilder()
			.addComponents(
				new Discord.SelectMenuBuilder()
					.setCustomId('select')
					.setPlaceholder(`${lang == "fr" ? "Choisissez une option" : "Choose an option"}`)
					.addOptions(
						{
							label: `${lang == "fr" ? "Bot" : "Bot"}`,
							description: `${lang == "fr" ? "Changer la langue de tous les serveurs" : "Change the language of all servers"}`,
							value: 'all_lang',
						},
						{
							label: `${lang == "fr"? "Serveur" : "Server"}`,
							description: `${lang == "fr" ? "Changer la langue du serveur" : "Change the language of this server"}`,
							value: 'lang',
						}
					),
			);

        let msg = await interaction.channel.send({embeds: [embed], components: [row]})
        interaction.reply({content: `${lang == 'fr' ? "Voici le panel pour configurer la langue du bot / serveur" : "Here is the panel to configure the language of the bot / server"}`, ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
        const collector = msg.createMessageComponentCollector({ componentType: Discord.ComponentType.SelectMenu, time: 0 });

        collector.on('collect', async i => {
            if(i.user.id != interaction.member.user.id) return i.reply({content: `${lang == "fr" ? "Tu ne peux pas changer le menu de sélection" : "You can't change the selection menu"}`, ephemeral: true})
            if(i.values == "lang") {
                i.reply({content: `${lang == "fr" ? `Veuillez envoyer \`fr\` pour changer la langue en français ou \`en\` pour changer la langue en anglais`: `Please send \`fr\` to change the language to French or \`en\` to change the language to English`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                const collector2 = msg.channel.createMessageCollector({ time: 0, max: 0 });

                collector2.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != interaction.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                    if(m.content.length >= 10) {collector2.stop();return m.reply({content: `${lang == "fr" ? "Tu ne pas avoir un préfix de 10 lettres ou plus !" : "You do not have a prefix of 10 or more letters !"}`, ephemeral: true})}
                    if(m.content.toLowerCase() != "fr") {
                        if(m.content.toLowerCase() != "en") return m.reply({content: `${lang == 'fr' ? "Langue invalide" : "Invalid language"}`, ephemeral: await util.ephemeral(client, m, module.exports.name)})
                    }
                    let la_db_last = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
                    if(la_db_last.get("lang") == m.content.toLowerCase()) {collector2.stop();return m.reply({content: `${lang == "fr" ? "La langue donné est le même que celle actuel !" : "The language given is the same as the current one !"}`, ephemeral: true})}
                    client.database.Settings.update({lang: m.content.toLowerCase()}, {where: {guild_id: interaction.guild.id}})
                    collector2.stop()
                    return m.reply({content: `${m.content.toLowerCase() == "fr" ? "La langue a bien été changé en \`" + m.content.toLowerCase() + "\` !" : "The language has been changed to \`" + m.content.toLowerCase() + "\` !" }`, ephemeral: true})
                })
            }
            else if(i.values == "all_lang") {
                i.reply({content: `${lang == "fr" ? `Veuillez envoyer \`fr\` pour changer la langue en français ou \`en\` pour changer la langue en anglais`: `Please send \`fr\` to change the language to French or \`en\` to change the language to English`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                const collector2 = msg.channel.createMessageCollector({ time: 0, max: 0 });

                collector2.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != interaction.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                    if(m.content.length >= 10) {collector2.stop();return m.reply({content: `${lang == "fr" ? "Tu ne pas avoir un préfix de 10 lettres ou plus !" : "You do not have a prefix of 10 or more letters !"}`, ephemeral: true})}
                    if(m.content.toLowerCase() != "fr") {
                        if(m.content.toLowerCase() != "en") return m.reply({content: `${lang == 'fr' ? "Langue invalide" : "Invalid language"}`, ephemeral: await util.ephemeral(client, m, module.exports.name)})
                    }
                    let all_data = await client.database.Settings.findAll()
                    let guild_ids = []
                    all_data.forEach(prf => {
                        guild_ids.push(prf.dataValues.guild_id)
                    })
                    guild_ids.forEach(async id => {
                        client.database.Settings.update({lang: m.content.toLowerCase()}, {where: {guild_id: id}})
                    })
                    collector2.stop()
                    return m.reply({content: `${m.content.toLowerCase() == "fr" ? "La langue a bien été changé en \`" + m.content.toLowerCase() + "\` sur tous les serveurs !" : "The language has been changed to \`" + m.content.toLowerCase() + "\` of all servers !" }`, ephemeral: true})
                })
            }
        })
    }
}