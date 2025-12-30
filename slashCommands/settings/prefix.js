const util = require('../../util/index')
const Discord = require('discord.js')

module.exports = {
    name: "prefix",
    aliases: ["setprefix", "sprefix"],
    usage: "-prefix",
    description: "Permet de changer le préfix du bot / serveur",
    default_perm: "owner",
    run: async(client, interaction, lang) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let db = await client.database.Permissions.findOne({where: {guild_id: interaction.guild.id}})
        let db_1 = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
        let embed = new Discord.EmbedBuilder()
        .setTitle("Prefix")
        .setColor(await util.color(client, interaction, module.exports.name))
        .setDescription(`${lang == "fr" ? `Préfix actuel: **${db_1.get("prefix")}**` : `Current prefix: **${db_1.get("prefix")}**`}`)
        
        const row = new Discord.ActionRowBuilder()
			.addComponents(
				new Discord.SelectMenuBuilder()
					.setCustomId('select')
					.setPlaceholder(`${lang == "fr" ? "Choisissez une option" : "Choose an option"}`)
					.addOptions(
						{
							label: `${lang == "fr" ? "Bot" : "Color of all embed"}`,
							description: `${lang == "fr" ? "Changer le préfix de tous les serveurs" : "Change the prefix of all servers"}`,
							value: 'all_prefix',
						},
						{
							label: `${lang == "fr"? "Serveur" : "Server"}`,
							description: `${lang == "fr" ? "Changer le préfix du serveur" : "Change the prefix of this server"}`,
							value: 'prefix',
						}
					),
			);
        let msg = await interaction.channel.send({embeds: [embed], components: [row], ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
        interaction.reply({content: `${lang == "fr" ? "Voici le panel pour changer le préfix" : "Here is the panel to change the prefix"}`,ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
        const collector = msg.createMessageComponentCollector({ componentType: Discord.ComponentType.SelectMenu, time: 0 });

        collector.on('collect', async i => {
            if(i.user.id != interaction.member.user.id) return i.reply({content: `${lang == "fr" ? "Tu ne peux pas changer le menu de sélection" : "You can't change the selection menu"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
            if(i.values == "prefix") {
                i.reply({content: `${lang == "fr" ? `Veuillez envoyer le nouveau préfix`: `Please send the new prefix`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                const collector2 = msg.channel.createMessageCollector({ time: 0, max: 0 });

                collector2.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != interaction.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)});
                    if(m.content.length >= 10) {collector2.stop();return m.reply({content: `${lang == "fr" ? "Tu ne pas avoir un préfix de 10 lettres ou plus !" : "You do not have a prefix of 10 or more letters !"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})}
                    let prf = db_1.get("prefix")
                    if(prf == m.content) {collector2.stop();return m.reply({content: `${lang == "fr" ? "Le préfix donné est le même que celui actuel !" : "The prefix given is the same as the current one !"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})}
                    client.database.Settings.update({prefix: m.content}, {where: {guild_id: interaction.guild.id}})
                    collector2.stop()
                    return m.reply({content: `${lang == "fr" ? "Le préfix a bien été changé en \`" + m.content + "\` !" : "The prefix has been changed to \`" + m.content + "\` !" }`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                })
            }
            else if(i.values == "all_prefix") {
                i.reply({content: `${lang == "fr" ? `Veuillez envoyer le nouveau préfix`: `Please send the new prefix`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                const collector2 = msg.channel.createMessageCollector({ time: 0, max: 0 });

                collector2.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != interaction.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)});
                    if(m.content.length >= 10) {collector2.stop();return m.reply({content: `${lang == "fr" ? "Tu ne pas avoir un préfix de 10 lettres ou plus !" : "You do not have a prefix of 10 or more letters !"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})}
                    let prefix = await client.database.Settings.findAll()
                    let guild_ids = []
                    prefix.forEach(prf => {
                        guild_ids.push(prf.dataValues.guild_id)
                    })
                    guild_ids.forEach(async id => {
                        client.database.Settings.update({prefix: m.content}, {where: {guild_id: id}})
                    })
                    collector2.stop()
                    return m.reply({content: `${lang == "fr" ? "Le préfix a bien été changé en \`" + m.content + "\` sur tous les serveurs !" : "The prefix has been changed to \`" + m.content + "\` of all servers !" }`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                })
            }
        })

    }
}