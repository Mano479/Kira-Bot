const util = require('../../util/index')
const Discord = require('discord.js')

module.exports = {
    name: "anniversaire",
    aliases: ["aniv", "birthday"],
    usage: "-anniversaire",
    description: "Permet de voir le prochain anniversaire du serveur ou configurer le sien",
    default_perm: "1",
    run: async(client, interaction, lang) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        
        let db = await client.database.Anniversaire.findOne({where: {guild_id: "aucun"}})
        console.log(db)
        let mon_aniv
        let all_aniv = JSON.parse(db.get("all_aniv"))
        let last_date
        let last_user
        all_aniv.forEach(async aniv => {
            if(aniv.user == interaction.member.user.id) mon_aniv = aniv.date
            
            let date = aniv.date

            if(last_date) {
                let la_date = new Date(`${(await past(date) == true) ? "2023" : "2022"}.${date.slice(3, 5)}.${date.slice(0, 2)}`)
                let last_date1 = new Date(`${(await past(last_date) == true) ? "2023" : "2022"}.${last_date.slice(3, 5)}.${last_date.slice(0, 2)}`)
                console.log("2: " + la_date + " " + last_date1)
                if(la_date < last_date1) {last_date = la_date;last_user = aniv.user}
            }
            else {console.log("3: " + date);last_date = date; last_user = aniv.user}
        })
        console.log("cc: " + last_date + " " + last_user)

        const embed = new Discord.EmbedBuilder()
        .setTitle(`${lang == "fr" ? "Anniversaire" : "Birthday"}`)
        .setColor(await util.color(client, interaction, module.exports.name))
        .setTimestamp()
        .setDescription(`${lang == 'fr' ? `Prochain anniversaire: ${last_user ? `<@${last_user}> (<t:${parseInt((new Date(`${(await past(last_date) == true) ? "2023" : "2022"}.${last_date.slice(3, 5)}.${last_date.slice(0, 2)}`).getTime() / 1000).toFixed(0))}:D>)` : "indéfini"}\nTon anniversaire: ${mon_aniv ? `<t:${parseInt((new Date(`${(await past(mon_aniv) == true) ? "2023" : "2022"}.${mon_aniv.slice(3, 5)}.${mon_aniv.slice(0, 2)}`).getTime() / 1000).toFixed(0))}:D>` : "indéfini"}` : `Next birthday: ${last_user ? `<@${last_user}> (<t:${parseInt((new Date(`${(await past(last_date) == true) ? "2023" : "2022"}.${last_date.slice(3, 5)}.${last_date.slice(0, 2)}`).getTime() / 1000).toFixed(0))}:D>)` : "indefinite"}\nYour birthday: ${mon_aniv ? `<t:${parseInt((new Date(`${(await past(mon_aniv) == true) ? "2023" : "2022"}.${mon_aniv.slice(3, 5)}.${mon_aniv.slice(0, 2)}`).getTime() / 1000).toFixed(0))}:D>` : "indefinite"}`}`)
        
        const row = new Discord.ActionRowBuilder()
			.addComponents(
				new Discord.SelectMenuBuilder()
					.setCustomId('select')
					.setPlaceholder(`${lang == "fr" ? "Choisissez une option" : "Choose an option"}`)
					.addOptions(
						{
							label: `${lang == "fr" ? "Anniversaire" : "Birthday"}`,
							description: `${lang == "fr" ? "Changer votre date d'anniversaire" : "Change your date of birthday"}`,
							value: 'aniversaire',
						}
					),
			);

        let msg = await interaction.channel.send({embeds: [embed], components: [row]})
        interaction.reply({content: `${lang == 'fr' ? "Voici le panel d'anniversaire !" : "Here is the anniversary panel"}`, ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
        const collector = msg.createMessageComponentCollector({ componentType: Discord.ComponentType.SelectMenu, time: 0 });

        collector.on('collect', async i => {
            if(i.user.id != interaction.member.user.id) return i.reply({content: `${lang == "fr" ? "Tu ne peux pas changer le menu de sélection" : "You can't change the selection menu"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
            if(i.values == "aniversaire") {
                i.reply({content: `${lang == "fr" ? `Veuillez envoyer votre date d'anniversaire sous le format \`jours/mois/ans\` (ex: \`01/01/2000\`)`: `Please send your date of birthday in the format \`days/months/years\` (ig: \`01/01/2000\`)`}`, ephemeral: await util.ephemeral(client, i, module.exports.name)})
                const collector2 = msg.channel.createMessageCollector({ time: 0, max: 0 });

                collector2.on('collect', async m => {
                    if(m.author.bot) return;
                    if(m.author.id != interaction.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: await util.ephemeral(client, i, module.exports.name)});
                    collector2.stop()
                    let jours = m.content.slice(0, 2)
                    if(!jours) return m.reply({content: `${lang == 'fr' ? "Date invalide" : "Invalid date"}`, ephemeral: await util.ephemeral(client, m, module.exports.name)})
                    if(isNaN(jours)) return m.reply({content: `${lang == 'fr' ? "Date invalide" : "Invalid date"}`, ephemeral: await util.ephemeral(client, m, module.exports.name)})
                    let mois = m.content.slice(3, 5)
                    if(!mois) return m.reply({content: `${lang == 'fr' ? "Date invalide" : "Invalid date"}`, ephemeral: await util.ephemeral(client, m, module.exports.name)})
                    if(isNaN(mois)) return m.reply({content: `${lang == 'fr' ? "Date invalide" : "Invalid date"}`, ephemeral: await util.ephemeral(client, m, module.exports.name)})
                    let year = m.content.slice(6, 10)
                    if(!year) return m.reply({content: `${lang == 'fr' ? "Date invalide" : "Invalid date"}`, ephemeral: await util.ephemeral(client, m, module.exports.name)})
                    if(isNaN(year)) return m.reply({content: `${lang == 'fr' ? "Date invalide" : "Invalid date"}`, ephemeral: await util.ephemeral(client, m, module.exports.name)})
                    let date = parseInt((new Date(`${year}.${mois}.${jours}`).getTime() / 1000).toFixed(0))
                    let db1 = await client.database.Anniversaire.findOne({where: {guild_id: "aucun"}})
                    let all = JSON.parse(db1.get("all_aniv"))
                    let res = "["
                    all.forEach(a => {
                        if(a.user == interaction.member.user.id) {}
                        else res += `{"date": "${a.date}", "guild": "${a.guild}", "user": "${a.user}"},`
                    })
                    res += `{"date": "${jours}/${mois}/${year}", "guild": "${interaction.guild.id}", "user": "${interaction.member.user.id}"}]`
                    console.log(res)
                    client.database.Anniversaire.update({all_aniv: res}, {where: {guild_id: "aucun"}})
                    m.reply({content: `${lang == 'fr' ? `Votre date de naissance a bien été réglé le: <t:${date}:D>`: `Your date of birth has been set on: <t:${date}:D>`}`})        
                })
            }
        })

        async function past(date) {
            let c = new Date()
            let a = new Date(`2022.${date.slice(3, 5)}.${date.slice(0, 2)}`)
            return a < c
        }
    }
}