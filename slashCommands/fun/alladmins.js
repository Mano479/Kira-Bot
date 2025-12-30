const util = require('../../util/index')
const Discord = require('discord.js')

module.exports = {
    name: "alladmins",
    aliases: ["alladmin"],
    description: "Permet de voir tous les admins du serveur",
    usage: "-alladmins",
    default_perm: "1",
    run: async(client, interaction, lang) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        const tempdata = []
        const color = await util.color(client, interaction, module.exports.name)
        const admins = interaction.guild.members.cache.filter(
            (m) => m.permissions.has(Discord.PermissionFlagsBits.Administrator)
        ).map(m => tempdata.push(m.user.id))
    

    
        let noembed = new Discord.EmbedBuilder()
            .setColor(`${color}`)
            .setDescription(`${lang == "fr" ? "Aucun administrateur sur le serveur" : "No administrator on the server"}`)
            .setTitle(`${lang == 'fr' ? "Administrateurs" : "Administrators"}`)
            .setTimestamp()
        if (tempdata.length === 0) return interaction.reply({embeds: [noembed]})
        try {
            let tdata = await interaction.channel.send({content: `${lang == "fr" ? "Veuillez patientez..." : "Please wait..."}`})
            interaction.reply({content: `${lang == 'fr' ? "Voici le panel pour voir tous les admins" : "Here is the panel to see all the admins"}`, ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
            let p0 = 0;
            let p1 = 10;
            let page = 1;

            let embed = new Discord.EmbedBuilder()

            embed.setTitle(`${lang == "fr" ? "Administrateurs" : "Administrators"} (${tempdata.length})`)
                .setColor(color)
                .setDescription(tempdata
                    .filter(x => interaction.guild.members.cache.get(x))
                    .map(r => r)
                    .map((user, i) => `${i + 1} ・ **<@${interaction.guild.members.cache.get(user).user.id}>**`)
                    .slice(0, 10)
                    .join('\n'))
                .setTimestamp()
                .setFooter({text: `Page ${page} / ${Math.ceil(tempdata.length / 10)}`})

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

            if (tempdata.length > 10) {
                tdata.edit({content: " ", embeds: [embed], components: [row]});
            }
            else tdata.edit({content: " ", embeds: [embed]});

            const data_res = tdata.createMessageComponentCollector({ componentType: Discord.ComponentType.Button, time: 0 });

            data_res.on("collect", async (i) => {
                if(i.user.id != interaction.member.id) return i.reply({content: `${lang == "fr" ? "Tu ne pas faire cette action !" : "You can't do this !"}`, ephemeral: true})
                console.log(i)
                if (i.customId === "gauche") {
                    p0 = p0 - 10;
                    p1 = p1 - 10;
                    page = page - 1

                    if (p0 < 0) {
                        return
                    }
                    if (p0 === undefined || p1 === undefined) {
                        return
                    }

                    embed.setDescription(tempdata
                        .filter(x => interaction.guild.members.cache.get(x))
                        .map(r => r)
                        .map((user, i) => `${i + 1} ・  **<@${interaction.guild.members.cache.get(user).user.id}>**`)
                        .slice(p0, p1)
                        .join('\n'))
                    embed.setFooter({text: `Page ${page} / ${Math.ceil(tempdata.length / 10)}`})
                    tdata.edit({embeds: [embed], components: [row]});

                }
                if (i.customId === "droite") {
                    p0 = p0 + 10;
                    p1 = p1 + 10;

                    page++;

                    if (p1 > tempdata.length + 10) {
                        return
                    }
                    if (p0 === undefined || p1 === undefined) {
                        return
                    }

                    embed.setDescription(tempdata
                        .filter(x => interaction.guild.members.cache.get(x))
                        .map(r => r)
                        .map((user, i) => `${i + 1} ・ **<@${interaction.guild.members.cache.get(user).user.id}>**`)
                        .slice(p0, p1)
                        .join('\n'))
                    embed.setFooter({text: `Page ${page} / ${Math.ceil(tempdata.length / 10)}`})
                    tdata.edit({embeds: [embed], components: [row]});
                }
                if (i.customId === "close") {
                    data_res.stop()
                    return tdata.edit({embeds: [embed], components: []});
                }
            })

        } catch (err) {
            console.log(err)
        }
    }
}