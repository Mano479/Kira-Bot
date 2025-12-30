const Discord = require('discord.js')
const util = require('../../util/index')
const { convert } = require('convert-svg-to-png');
const axios = require('axios');
const fs = require('fs')

module.exports = {
    name: "profile",
    description: "Envoie le profile d'une personne",
    usage: "-profile [user]",
    default_perm: "1",
    aliases: ["profil"],
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let user = message.mentions.members.first() || message.guild.members.cache.get(args[0]) || message.member
        let db = await client.database.Users.findOne({where: {guild_id: `aucun_${client.user.id}`}})
        if(!db) {
            await client.database.Users.create({
                guild_id: `aucun_${client.user.id}`
            })
            client.database.Users.sync()
            db = await client.database.Users.findOne({where: {guild_id: `aucun_${client.user.id}`}})
        }
        let name_all = JSON.parse(db.get("name"))
        let name = "0"
        name_all.forEach(n => {
            if(n.user == user.id) name = n.name
        })
        let avatar_all = JSON.parse(db.get("pdp"))
        let avatar = "0"
        avatar_all.forEach(n => {
            if(n.user == user.id) avatar = n.avatar
        })
        let sport_all = JSON.parse(db.get("sport"))
        let sport = "0"
        sport_all.forEach(n => {
            if(n.user == user.id) sport = n.sport
        })
        let embed = new Discord.EmbedBuilder()
        .setTitle("Profile")
        .setColor(await util.color(client, message, module.exports.name))
        .setTimestamp()
        .setFields(
            {
                name: `${lang == 'fr' ? "Nom": "Name"}`,
                value: `${name == "0" ? "indéfini" : name}`
            },
            {
                name: "Avatar",
                value: `${avatar == "0" ? "indéfini" : `Voir le thumbnail`}`
            },
            {
                name: `${lang == 'fr' ? "Sport préféré" : "Favourite sport"}`,
                value: `${sport == "0" ? "indéfini" : sport}`
            }
        )
        if(avatar == "0") {}
        else {
            /*let r = await axios(`https://website.fuzar123456789.repl.co/images/${avatar}`)
            .then(b => console.log(b))*/
            console.log(avatar)
            embed.setThumbnail(await `https://website.fuzar123456789.repl.co/images/?${avatar}`)
        }

        const row2 = new Discord.ActionRowBuilder()
        .addComponents(
            new Discord.ButtonBuilder()
                .setCustomId("avatar")
                .setLabel("Avatar")
                .setStyle(Discord.ButtonStyle.Success)
        )

        const row = new Discord.ActionRowBuilder()
			.addComponents(
				new Discord.SelectMenuBuilder()
					.setCustomId('select')
					.setPlaceholder(`${lang == "fr" ? "Choisissez une option" : "Choose an option"}`)
					.addOptions(
						{
							label: `${lang == "fr" ? "Nom" : "Name"}`,
							description: `${lang == "fr" ? "Changer ton nom de profile" : "Change your name of your profile"}`,
							value: 'name',
						},
						{
							label: `${lang == "fr"? "Avatar" : "Avatar"}`,
							description: `${lang == "fr" ? "Changer / voir ton avatar" : "Change / see your avatar"}`,
							value: 'avatar',
						},
                        {
                            label: `${lang == "fr" ? "Sport" : "Sport"}`,
                            description: `${lang == "fr" ? "Changer ton sport préféré" : "Change your favorite sport"}`,
                            value: "sport"
                        }
					),
			);


        let msg;
        if(user.id == message.member.user.id) msg = await message.reply({embeds: [embed], components: [row]})
        else msg = await message.reply({embeds: [embed], components: [row2]})

        const collector10 = msg.createMessageComponentCollector({ componentType: Discord.ComponentType.Button, time: 0 });

            collector10.on('collect', async i => {
                if(i.user.id != message.member.user.id) return i.reply({content: `${lang == "fr" ? "Tu ne peux pas changer le menu de sélection" : "You can't change the selection menu"}`, ephemeral: true})
                if(i.customId == "avatar") {
                    if(avatar == "0") return i.reply({content: `${lang = 'fr' ? "Aucun avatar" : "None avatar"}`, ephemeral: true})
                    const file = new Discord.AttachmentBuilder(`https://website.fuzar123456789.repl.co/images/?${avatar}`, {name: "avatar.png"})
                    i.reply({files: [file], ephemeral: true})
                }
            })

        const collector = msg.createMessageComponentCollector({ componentType: Discord.ComponentType.SelectMenu, time: 0 });

            collector.on('collect', async i => {
                console.log("cc")
                if(i.user.id != message.member.user.id) return i.reply({content: `${lang == "fr" ? "Tu ne peux pas changer le menu de sélection" : "You can't change the selection menu"}`, ephemeral: true})
                if(i.values == "name") {
                    let the_msg = await i.reply({content: `${lang == "fr" ? "Veuillez envoyer votre nom" : "Please send your name"}`, ephemeral: true})
                    const collector = msg.channel.createMessageCollector({ time: 0, max: 0 });

                    collector.on('collect', async m => {
                        console.log(m)
                        if(m.author.bot) return;
                        if(m.author.id != message.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                        m.delete()
                        collector.stop()
                        name = m.content
                        let db1 = await client.database.Users.findOne({where: {guild_id: `aucun_${client.user.id}`}})
                        let all_name = JSON.parse(db1.get("name"))
                        let res_name = "["
                        let is_it = true
                        all_name.forEach(na => {
                            if(na.user == m.author.id) {is_it = false; res_name += `{"user": "${m.author.id}", "name": "${m.content}"},`}
                            else res_name += `{"user": "${na.user}", "name": "${na.name}"},`
                        })
                        if(is_it) res_name += `{"user": "${m.author.id}", "name": "${m.content}"},`
                        if(res_name.charAt(res_name.length - 1) == ",") res_name = res_name.slice(0, -1)

                        res_name += "]"
                        client.database.Users.update({name: res_name},{where: {guild_id: `aucun_${client.user.id}`}})
                        
                        embed.setFields(
                            {
                                name: `${lang == 'fr' ? "Nom": "Name"}`,
                                value: `${name == "0" ? "indéfini" : name}`
                            },
                            {
                                name: "Avatar",
                                value: `${avatar == "0" ? "indéfini" : `Voir le thumbnail`}`
                            },
                            {
                                name: `${lang == 'fr' ? "Sport préféré" : "Favourite sport"}`,
                                value: `${sport == "0" ? "indéfini" : sport}`
                            }
                        )

                        msg.edit({embeds: [embed]})
                    })
                }
                else if(i.values == "avatar") {
                    if(avatar == "0") {
                    i.reply({content: `${lang == 'fr' ? "Veuillez créer un avatar sur ce site: https://getavataaars.com/ puis envoyer le lien de votre avatar\nAttention ! L'avatar ne peut être changer !" : "Please create an avatar on this site: https://getavataaars.com/ then send the link of your avatar\nWarning ! The avatar cannot be changed!"}`, ephemeral: true})
                    const collector = msg.channel.createMessageCollector({ time: 0, max: 0 });

                    collector.on('collect', async m => {
                        console.log(m)
                        if(m.author.bot) return;
                        if(m.author.id != message.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                        m.delete()
                        collector.stop()
                        if(!m.content.startsWith("https://getavataaars.com/")) return m.reply({content: `${lang == 'fr' ? "Url invalide" : "Invalid url"}`})
                        
                        await axios.post("https://website.fuzar123456789.repl.co/image/", {
                            id: `${m.author.id}`,
                            url: `${m.content.replace("https://getavataaars.com/", "https://avataaars.io/")}`//"https://avataaars.io/?accessoriesType=Round&avatarStyle=Circle&clotheColor=Blue02&clotheType=ShirtVNeck&eyeType=EyeRoll&eyebrowType=DefaultNatural&facialHairColor=BlondeGolden&facialHairType=Blank&graphicType=Resist&hairColor=BlondeGolden&hatColor=Gray01&mouthType=Sad&skinColor=Light&topType=ShortHairShortCurly"
                        })
                        .then(async a => {
                        avatar = m.author.id
                        let db1 = await client.database.Users.findOne({where: {guild_id: `aucun_${client.user.id}`}})
                        let all_name = JSON.parse(db1.get("pdp"))
                        let res_name = "["
                        let is_it = true
                        all_name.forEach(na => {
                            if(na.user == m.author.id) {is_it = false; res_name += `{"user": "${m.author.id}", "avatar": "${m.author.id}"},`}
                            else res_name += `{"user": "${na.user}", "avatar": "${na.avatar}"},`
                        })
                        if(is_it) res_name += `{"user": "${m.author.id}", "avatar": "${m.author.id}"},`
                        if(res_name.charAt(res_name.length - 1) == ",") res_name = res_name.slice(0, -1)

                        res_name += "]"
                        client.database.Users.update({pdp: res_name},{where: {guild_id: `aucun_${client.user.id}`}})
                        embed.setFields(
                            {
                                name: `${lang == 'fr' ? "Nom": "Name"}`,
                                value: `${name == "0" ? "indéfini" : name}`
                            },
                            {
                                name: "Avatar",
                                value: `${avatar == "0" ? "indéfini" : `Voir le thumbnail`}`
                            },
                            {
                                name: `${lang == 'fr' ? "Sport préféré" : "Favourite sport"}`,
                                value: `${sport == "0" ? "indéfini" : sport}`
                            }
                        )
                        embed.setThumbnail(await `https://website.fuzar123456789.repl.co/images/?${avatar}`)

                        msg.edit({embeds: [embed]})
                        })
                    })
                }
                else {
                    const file = new Discord.AttachmentBuilder(`https://website.fuzar123456789.repl.co/images/?${avatar}`, {name: "avatar.png"})
                    i.reply({files: [file], ephemeral: true})
                }
                    
                }
                else if(i.values == "sport"){
                    i.reply({content: `${lang == 'fr' ? "Quel est ton sport préféré ?" : "What is your favorite sport ?"}`,ephemeral: true})
                    const collector = msg.channel.createMessageCollector({ time: 0, max: 0 });

                    collector.on('collect', async m => {
                        console.log(m)
                        if(m.author.bot) return;
                        if(m.author.id != message.member.user.id) return m.reply({content: `${lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !"}`, ephemeral: true});
                        m.delete()
                        collector.stop()
                        sport = m.content
                        let db1 = await client.database.Users.findOne({where: {guild_id: `aucun_${client.user.id}`}})
                        let all_name = JSON.parse(db1.get("sport"))
                        let res_name = "["
                        let is_it = true
                        all_name.forEach(na => {
                            if(na.user == m.author.id) {is_it = false; res_name += `{"user": "${m.author.id}", "sport": "${m.content}"},`}
                            else res_name += `{"user": "${na.user}", "sport": "${na.sport}"},`
                        })
                        if(is_it) res_name += `{"user": "${m.author.id}", "sport": "${m.content}"},`
                        if(res_name.charAt(res_name.length - 1) == ",") res_name = res_name.slice(0, -1)

                        res_name += "]"
                        client.database.Users.update({sport: res_name},{where: {guild_id: `aucun_${client.user.id}`}})
                        
                        embed.setFields(
                            {
                                name: `${lang == 'fr' ? "Nom": "Name"}`,
                                value: `${name == "0" ? "indéfini" : name}`
                            },
                            {
                                name: "Avatar",
                                value: `${avatar == "0" ? "indéfini" : `Voir le thumbnail`}`
                            },
                            {
                                name: `${lang == 'fr' ? "Sport préféré" : "Favourite sport"}`,
                                value: `${sport == "0" ? "indéfini" : sport}`
                            }
                        )
                        msg.edit({embeds: [embed]})
                    })
                }
            })


    }
}