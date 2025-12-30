const util = require('../../util/index')
const Discord = require('discord.js')

const liste = [
    "yes",
    "y",
    "oui",
    "o",
    "non",
    "n",
    "no"
]

const liste_yes = [
    "yes",
    "y",
    "oui",
    "o"
]

module.exports = {
    name: "set-snipe",
    aliases: ["s-snipe", "s-sn"],
    description: "Permet de configurer la commande snipe",
    usage: '-set-snipe',
    default_perm: "owner",
    run: async(client, interaction, lang) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let pic = await sniped("pic");
        let links = await sniped("link");
        let user = await sniped("user");
        const embed = new Discord.EmbedBuilder()
        .setTitle(`Snipe configuration`)
        .setColor(await util.color(client, interaction, module.exports.name))
        .setTimestamp()
        .setDescription(`${lang == 'fr' ? `Vous pouvez configurer la commande \`snipe\` grâce au menu déroulant.\n\nLien caché: \`${links == "yes" ? "oui" : "non"}\`\nPhoto de profil: \`${pic == "yes" ? "oui" : "non"}\`\nPseudo caché: \`${user == "yes" ? "oui" : "non"}\`` : `You can configure the \`snipe\` command using the drop-down menu.\n\nHidden link: \`${links}\`\nPicture of profil: \`${pic}\`\nNickname hidden: \`${user}\``}`)
    
        const row = new Discord.ActionRowBuilder()
			.addComponents(
				new Discord.SelectMenuBuilder()
					.setCustomId('select')
					.setPlaceholder(`${lang == "fr" ? "Choisissez une option" : "Choose an option"}`)
					.addOptions(
						{
							label: `${lang == "fr" ? "Lien" : "Link"}`,
							description: `${lang == "fr" ? "Cacher / montrer le lien" : "Hide / show link"}`,
							value: 'lien',
						},
						{
							label: `${lang == "fr"? "Photo" : "Picture"}`,
							description: `${lang == "fr" ? "Cacher / montrer la photo de profile de la personne concernée" : "Hide / show the profile picture of the data subject"}`,
							value: 'pic',
						},
                        {
                            label: `${lang == 'fr' ? "Utilisateur" : "User"}`,
                            description: `${lang == 'fr' ? "Cacher / montrer le pseudo de l'utilisateur" : "Hide / show user nickname"}`,
                            value: 'user'
                        },
                        {
                            label: `${lang == 'fr' ? "Valider" : "Valide"}`,
                            description: `${lang == 'fr' ? "Activer la configuration effectuée" : "Activate the configuration made"}`,
                            value: 'valide'
                        }
					),
			);

        let msg = await interaction.channel.send({embeds: [embed], components: [row]})
        interaction.reply({content: `${lang == 'fr' ? "Voici le panel pour configurer la commande snipe" : "Here is the panel to configure the snipe command"}`, ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
        const collector = msg.createMessageComponentCollector({ componentType: Discord.ComponentType.SelectMenu, time: 0 });

        collector.on('collect', async i => {
            if(i.user.id != interaction.member.user.id) return i.reply({content: `${lang == "fr" ? "Tu ne peux pas changer le menu de sélection" : "You can't change the selection menu"}`, ephemeral: true})
            if(i.values == "lien") {
                i.reply({content: `${lang == "fr" ? `Veuillez envoyer \`oui\` pour cacher le lien ou \`non\` pour le montrer`: `Please send \`yes\` to hide the link or \`no\` to show it`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                const collector2 = msg.channel.createMessageCollector({ time: 0, max: 0 });

                collector2.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != interaction.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                    collector2.stop()
                    i.deleteReply()
                    if(!liste.includes(m.content.toLowerCase())) return m.reply({content: `${lang == 'fr' ? "Réponse invalide" : "Invalid response"}`, ephemeral: await util.color(client, interaction, module.exports.name)})
                    m.delete()
                    if(liste_yes.includes(m.content.toLowerCase())) links = "yes"
                    else links = "no"
                    embed.setDescription(`${lang == 'fr' ? `Vous pouvez configurer la commande \`snipe\` grâce au menu déroulant.\n\nLien caché: \`${links == "yes" ? "oui" : "non"}\`\nPhoto de profil: \`${pic == "yes" ? "oui" : "non"}\`\nPseudo caché: \`${user == "yes" ? "oui" : "non"}\`` : `You can configure the \`snipe\` command using the drop-down menu.\n\nHidden link: \`${links}\`\nPicture of profil: \`${pic}\`\nNickname hidden: \`${user}\``}`)
                    msg.edit({embeds: [embed], components: [row]})
                })
            }
            else if(i.values == "pic") {
                i.reply({content: `${lang == "fr" ? `Veuillez envoyer \`oui\` pour afficher la photo de profil ou \`non\` pour la cacher`: `Please send \`yes\` to show the profile picture or \`no\` to hide it`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                const collector2 = msg.channel.createMessageCollector({ time: 0, max: 0 });

                collector2.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != interaction.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                    collector2.stop()
                    i.deleteReply()
                    if(!liste.includes(m.content.toLowerCase())) return m.reply({content: `${lang == 'fr' ? "Réponse invalide" : "Invalid response"}`, ephemeral: await util.color(client, interaction, module.exports.name)})
                    m.delete()
                    if(liste_yes.includes(m.content.toLowerCase())) pic = "yes"
                    else pic = "no"
                    embed.setDescription(`${lang == 'fr' ? `Vous pouvez configurer la commande \`snipe\` grâce au menu déroulant.\n\nLien caché: \`${links == "yes" ? "oui" : "non"}\`\nPhoto de profil: \`${pic == "yes" ? "oui" : "non"}\`\nPseudo caché: \`${user == "yes" ? "oui" : "non"}\`` : `You can configure the \`snipe\` command using the drop-down menu.\n\nHidden link: \`${links}\`\nPicture of profil: \`${pic}\`\nNickname hidden: \`${user}\``}`)
                    msg.edit({embeds: [embed], components: [row]})
                })
            }
            else if(i.values == "user") {
                i.reply({content: `${lang == "fr" ? `Veuillez envoyer \`oui\` pour cacher le pseudo de l'utilisateur ou \`non\` pour le montrer`: `Please send \`yes\` to hide the username or \`no\` to show it`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                const collector2 = msg.channel.createMessageCollector({ time: 0, max: 0 });

                collector2.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != interaction.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                    collector2.stop()
                    i.deleteReply()
                    if(!liste.includes(m.content.toLowerCase())) return m.reply({content: `${lang == 'fr' ? "Réponse invalide" : "Invalid response"}`, ephemeral: await util.color(client, interaction, module.exports.name)})
                    m.delete()
                    if(liste_yes.includes(m.content.toLowerCase())) user = "yes"
                    else user = "no"
                    embed.setDescription(`${lang == 'fr' ? `Vous pouvez configurer la commande \`snipe\` grâce au menu déroulant.\n\nLien caché: \`${links == "yes" ? "oui" : "non"}\`\nPhoto de profil: \`${pic == "yes" ? "oui" : "non"}\`\nPseudo caché: \`${user == "yes" ? "oui" : "non"}\`` : `You can configure the \`snipe\` command using the drop-down menu.\n\nHidden link: \`${links}\`\nPicture of profil: \`${pic}\`\nNickname hidden: \`${user}\``}`)
                    msg.edit({embeds: [embed], components: [row]})
                })
            }
            else if(i.values == "valide") {
                if(!pic) return i.reply({content: `${lang == 'fr' ? "Configuration de la photo de profil invalide" : "Invalid profile picture configuration"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                if(!links) return i.reply({content: `${lang == 'fr' ? "Configuration du lien invalide" : "Invalid link configuration"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                if(!user) return i.reply({content: `${lang == 'fr' ? "Utilisateur invalide" : "Invalid user"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                client.database.Settings.update({snipe_settings: await set_snipe(pic, links, user)}, {where: {guild_id: interaction.guild.id}})
                i.reply({content: `${lang == 'fr' ? `Les changements ont été effectué avec succès !` : "The changes have been made successfully!"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
            }
        })

        async function sniped(sn) {
            let db = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
            let json = JSON.parse(db.get("snipe_settings"))
            let res = "aucun"
            json.forEach(a => {
                if(sn == "link") {
                    res = a.link
                }
                else if(sn == "pic") {
                    res = a.pic
                }
                else if(sn == "user") res = a.user
            })
            console.log(res)
            return res
        }

        async function set_snipe(a, c, d) {
            let db = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
            console.log(db)
            let res = `[{"link": "${c}", "pic": "${a}", "user": "${d}"}]`            
            console.log(res)
            return res
        }
    }
}