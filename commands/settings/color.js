const Discord = require('discord.js')
const color_convert = require('color-convert')
const util = require('../../util')
const tt_les_couleurs = [
	"random",
    "aliceblue",
	"antiquewhite",
	"aqua",
	"aquamarine",
	"azure",
	"beige",
	"bisque",
	"black",
	"blanchedalmond",
	"blue",
	"blueviolet",
	"brown",
	"burlywood",
	"cadetblue",
	"chartreuse",
	"chocolate",
	"coral",
	"cornflowerblue",
	"cornsilk",
	"crimson",
	"cyan",
	"darkblue",
	"darkcyan",
	"darkgoldenrod",
	"darkgray",
	"darkgreen",
	"darkgrey",
	"darkkhaki",
	"darkmagenta",
	"darkolivegreen",
	"darkorange",
	"darkorchid",
	"darkred",
	"darksalmon",
	"darkseagreen",
	"darkslateblue",
	"darkslategray",
	"darkslategrey",
	"darkturquoise",
	"darkviolet",
	"deeppink",
	"deepskyblue",
	"dimgray",
	"dimgrey",
	"dodgerblue",
	"firebrick",
	"floralwhite",
	"forestgreen",
	"fuchsia",
	"gainsboro",
	"ghostwhite",
	"gold",
	"goldenrod",
	"gray",
	"green",
	"greenyellow",
	"grey",
	"honeydew",
	"hotpink",
	"indianred",
	"indigo",
	"ivory",
	"khaki",
	"lavender",
	"lavenderblush",
	"lawngreen",
	"lemonchiffon",
	"lightblue",
	"lightcoral",
	"lightcyan",
	"lightgoldenrodyellow",
	"lightgray",
	"lightgreen",
	"lightgrey",
	"lightpink",
	"lightsalmon",
	"lightseagreen",
	"lightskyblue",
	"lightslategray",
	"lightslategrey",
	"lightsteelblue",
	"lightyellow",
	"lime",
	"limegreen",
	"linen",
	"magenta",
	"maroon",
	"mediumaquamarine",
	"mediumblue",
	"mediumorchid",
	"mediumpurple",
	"mediumseagreen",
	"mediumslateblue",
	"mediumspringgreen",
	"mediumturquoise",
	"mediumvioletred",
	"midnightblue",
	"mintcream",
	"mistyrose",
	"moccasin",
	"navajowhite",
	"navy",
	"oldlace",
	"olive",
	"olivedrab",
	"orange",
	"orangered",
	"orchid",
	"palegoldenrod",
	"palegreen",
	"paleturquoise",
	"palevioletred",
	"papayawhip",
	"peachpuff",
	"peru",
	"pink",
	"plum",
	"powderblue",
	"purple",
	"rebeccapurple",
	"red",
	"rosybrown",
	"royalblue",
	"saddlebrown",
	"salmon",
	"sandybrown",
	"seagreen",
	"seashell",
	"sienna",
	"silver",
	"skyblue",
	"slateblue",
	"slategray",
	"slategrey",
	"snow",
	"springgreen",
	"steelblue",
	"tan",
	"teal",
	"thistle",
	"tomato",
	"turquoise",
	"violet",
	"wheat",
	"white",
	"whitesmoke",
	"yellow",
	"yellowgreen"
]

module.exports = {
    name: "color",
    aliases: ["couleur"],
    description: "Changer la couleur d'un ou plusieurs embeds",
    usage: "-color",
	default_perm: "owner",
    run: async(client, message, args, lang) => {
        let db = await client.database.Settings.findOne({where: {guild_id: message.guild.id}})
		if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

            let color = JSON.parse(db.get("color"))
            let description = ""
            color.forEach(clr => {
                description += `${clr.name} -> ${clr.value.toLowerCase()}\n`
            })
            let embed = new Discord.EmbedBuilder()
            .setTitle(`${lang == "fr" ? "Couleurs" : "Colors"}`)
            .setDescription(`${lang == "fr" ? "Voici toutes les couleurs des embeds des diférentes commandes:\n\n" + `${description}` : "Here are all the colors of the embeds of the different commands:\n\n" + `${description}`}`)
            .setColor(await util.color(client, message, "color"))
            const row = new Discord.ActionRowBuilder()
			.addComponents(
				new Discord.SelectMenuBuilder()
					.setCustomId('select')
					.setPlaceholder(`${lang == "fr" ? "Choisissez une option" : "Choose an option"}`)
					.addOptions(
						{
							label: `${lang == "fr" ? "Couleur de tous les embeds" : "Color of all embed"}`,
							description: `${lang == "fr" ? "Changer la couleur de tous les embeds" : "Change the color of all embeds"}`,
							value: 'all_embeds',
						},
						{
							label: `${lang == "fr"? "Couleur d'un embed" : "Color of an embed"}`,
							description: `${lang == "fr" ? "Changer la couleur d'un embed" : "Change the color of an embed"}`,
							value: 'embed',
						},
                        {
                            label: `${lang == "fr" ? "Couleurs" : "Colors"}`,
                            description: `${lang == "fr" ? "Voir toutes les couleurs disponibles" : "See all available colors"}`,
                            value: "colors"
                        }
					),
			);

            let msg = await message.reply({embeds: [embed], components: [row]})

            
            const collector = msg.createMessageComponentCollector({ componentType: Discord.ComponentType.SelectMenu, time: 0 });

            collector.on('collect', async i => {
                console.log("cc")
                    if(i.user.id != message.member.user.id) return i.reply({content: `${lang == "fr" ? "Tu ne peux pas changer le menu de sélection" : "You can't change the selection menu"}`, ephemeral: true})
                    if(i.values == "colors") {
                        const embed1 = new Discord.EmbedBuilder()
                        .setTitle(`${lang == "fr" ? "Couleurs" : "Colors"}`)
                        .setDescription(`${tt_les_couleurs.join("\n")}`)
                        .setColor(await util.color(client, message, "color"))
                        msg.edit({embeds: [embed1]})
                        i.reply({content: `${lang == "fr" ? "Voici toutes les couleurs disponibles !" : "Here are all the colors available !"}`, ephemeral: true})
                    }
                    if(i.values == "all_embeds") {
                        let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer une couleur pour changer celle de tous les embeds" : "Please send a color to change all embeds"}`, ephemeral: true})
                        console.log(the_msg)
                        const collector = msg.channel.createMessageCollector({ time: 0, max: 0 });

                        collector.on('collect', async m => {
                            console.log(m)
                            if(m.author.bot) return;
                            if(m.author.id != message.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                            if(tt_les_couleurs.includes(m.content.toLowerCase())) {
                                let db_1 = await client.database.Settings.findOne({where: {guild_id: message.guild.id}})
								let color = JSON.parse(db_1.get("color"))
                                let result = "["
                                color.forEach(clr => {
                                    clr.value = m.content.toUpperCase()
                                    result += `{"name": "${clr.name}", "value": "${clr.value}"},`
                                })
                                result = result.slice(0, -1)
                                result += "]"
                                console.log(result)
                                await client.database.Settings.update({color: result}, {where: {guild_id: message.guild.id}})
                                message.channel.send({content: `${lang == "fr" ? `La couleur a bien été changer en \`${m.content.toLowerCase()}\`` : `The color has been changed to \`${m.content.toLowerCase()}\``}`})
                                let db1 = await client.database.Settings.findOne({where: {guild_id: message.guild.id}})
                                let color1 = JSON.parse(db1.get("color"))
                                let description1 = ""
                                color1.forEach(clr => {
                                    description1 += `${clr.name} -> ${clr.value.toLowerCase()}\n`
                                })
                                let embed2 = new Discord.EmbedBuilder()
                                .setTitle(`${lang == "fr" ? "Couleurs" : "Colors"}`)
                                .setDescription(`${lang == "fr" ? "Voici toutes les couleurs des embeds des diférentes commandes:\n\n" + `${description1}` : "Here are all the colors of the embeds of the different commands:\n\n" + `${description1}`}`)
                                .setColor(await util.color(client, message, "color"))
                                msg.edit({embeds: [embed2], components: [row]})
                                collector.stop()
                            }
                            else {collector.stop() ;return message.channel.send({content: `${lang == "fr" ? "Couleur invalide..." : "Invalid color..."}`})}
                        });

                    }
                    if(i.values == "embed") {
                        let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer le nom de la commande pour changer la couleur de son embed" : "Please send the name of the command to change the color of its embed"}`, ephemeral: true})
                        console.log(the_msg)
                        const collector = msg.channel.createMessageCollector({ time: 0, max: 0 });

                        collector.on('collect', async m => {
                            console.log(m)
                            if(m.author.bot) return;
                            if(m.author.id != message.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                            if(client.commands.has(m.content)) {
                                collector.stop()
                                let msg2 = await message.channel.send({content: `${lang == "fr" ? "D'accord ! Veuillez maintenant envoyer la couleur de cet embed" : "OK ! Please send the color of this embed now"}`})
                                const collector2 = msg2.channel.createMessageCollector({ time: 0, max: 0 });

                                collector2.on('collect', async b => {
                                    if(tt_les_couleurs.includes(b.content.toLowerCase())) {
										let db_2 = await client.database.Settings.findOne({where: {guild_id: message.guild.id}})
                                        let color = JSON.parse(db_2.get("color"))
                                        let result = "["
                                        color.forEach(clr => {
                                            if(clr.name == m.content) clr.value = b.content.toUpperCase()
                                            result += `{"name": "${clr.name}", "value": "${clr.value}"},`
                                        })
                                        result = result.slice(0, -1)
                                        result += "]"
                                        console.log(result)
                                        await client.database.Settings.update({color: result}, {where: {guild_id: message.guild.id}})
                                        message.channel.send({content: `${lang == "fr" ? `La couleur de la commande \`${m.content.toLowerCase()}\` a bien été changer en \`${b.content.toLowerCase()}\`` : `The color of the command \`${m.content.toLowerCase()}\` has been changed to \`${m.content.toLowerCase()}\``}`})
                                        let db1 = await client.database.Settings.findOne({where: {guild_id: message.guild.id}})
                                        let color1 = JSON.parse(db1.get("color"))
                                        let description1 = ""
                                        color1.forEach(clr => {
                                            description1 += `${clr.name} -> ${clr.value.toLowerCase()}\n`
                                        })
                                        let embed2 = new Discord.EmbedBuilder()
                                        .setTitle(`${lang == "fr" ? "Couleurs" : "Colors"}`)
                                        .setDescription(`${lang == "fr" ? "Voici toutes les couleurs des embeds des diférentes commandes:\n\n" + `${description1}` : "Here are all the colors of the embeds of the different commands:\n\n" + `${description1}`}`)
                                        .setColor(await util.color(client, message, "color"))
                                        msg.edit({embeds: [embed2], components: [row]})
                                        collector2.stop()
                                    }
                                    else {collector2.stop();return message.channel.send({content: `${lang == "fr" ? "Couleur invalide..." : "Invalid color..."}`})}
                                })
                            }
                            else {collector.stop();return message.channel.send({content: `${lang == "fr" ? "Commande invalide" : "Invalid command"}`})}
                        });
                    }
                })
        }
}