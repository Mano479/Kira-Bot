const Discord = require('discord.js'); 
const {bot} = require('../../structure/client');
const color_convert = require('color-convert')
const util = require('../../util/index')
module.exports = {
    name: "userinfo", 
    description: "Voir les informations d'un utilisateur", 
    options: [
        {
            User: {
                name: "utilisateur",
                description: "Voir les informations d'un utilisateur",
                required: false
            }
        }
    ],
    /**
     * 
     * @param {bot} client 
     * @param {Discord.interaction} interaction 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, interaction, lang, interaction_member, interaction_guild) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`, ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
        let la_db = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
        let color = la_db.get("color")
        if(color === null || color === undefined) color = "BLURPLE";
        let user = interaction.options.getUser("utilisateur")?.id || interaction.member.user.id; 
        user = interaction.guild.members.cache.get(user)
        const userFlags = user.user.flags.toArray();
        let s;
        if (userFlags.size > 1) { s = `Badge(s)` } else { s = `Badge(s)` };
        
        const les_status = {
            dnd: "<:dnd:1009873263930900521>",
            online: "<:Online:1009873670900043846>",
            idle: "<:Idle:1009874945767129099>"
        }

        const flags = {
            Staff: '<:discord_employee:1009868510605881465>',
            Partner: '<:discord_partner:1009869067076784148>',
            BugHunterLevel1: '<:discord_bughunterlv1:1009868935765696532>',
            BugHunterLevel2: '<:discord_bughunterlv2:1009868998780924004>',
            Hypesquad: '<:discord_hypesquad:1009868861283242015>',
            HypeSquadOnlineHouse1: '<:discord_bravery:1009868624909045911>',
            HypeSquadOnlineHouse2: '<:discord_brillance:1009868569678450781>',
            HypeSquadOnlineHouse3: '<:discord_balance:1009868691804008508>',
            PremiumEarlySupporter: '<:discord_earlysupporter:1009868778089226410>',
            TeamPseudoUser: "<:discord_employee:1009868510605881465>",//`${lang == "fr" ? "Équipe Discord" : "Discord Team"}`,
            System: "<:system_badge:1009869220445700116>",//`${lang == "fr" ? "Système" : "System"}`,
            VerifiedBot: "<:BotTag:1009869143497003068>",//`${lang == "fr" ? "Bot certifié" : "Bot certified"}`,
            VerifiedDeveloper: '<:Badge_Developer:1009871160390992023>',
            Spammer: `${lang == 'fr' ? "Spammeur": "Spammer"}`,
            BotHTTPInteractions: `Bot HTTP Interactions`,
            CertifiedModerator: `${lang == 'fr' ? "Modérateur certifié" : "Certified moderator"}`,
            Quarantined: `${lang == 'fr' ? "En quarataine" : "Quarantined"}`
        };
        
        const activities = user.presence?.activities?.map((x, i) => 
        `${i+1} - ${x.emoji ? x.emoji.toString()+ "・" : ""}${x.id === "custom" ? `${x.state ? x.state : `${lang == "fr" ? "Aucune activité" : "No activity"}`}` : x.state}`)
       .join("\n") || `${lang == "fr" ? "Aucun status": "No status"}`
        let embed = new Discord.EmbedBuilder()
        .setTitle("Userinfo")
        .addFields(
            {
                name: "Pseudo", 
                value: `${user.user.username}#${user.user.discriminator}`, 
                inline: true,
            }, 
            {
                name: "ID", 
                value: `${user.user.id}`,
                inline: true,
            }, 
            {
                name: `${s}`, 
                value: `${userFlags.length ? userFlags.map(flag => flags[flag]).join(', ') : `${lang == "fr" ? 'Aucun badge' : "No badge"}`}`, 
                inline: true,
            }, 
            {
                name: `${lang == "fr" ? "Compte créé le" : "Account created on"}`, 
                value: `<t:${parseInt(user.user.createdTimestamp / 1000)}:f>`, 
                inline: true,
            }, 
            {
                name: `${lang == "fr" ? "A rejoint le" : "Joined the"}`, 
                value: `<t:${parseInt(user.joinedTimestamp / 1000)}:f>`, 
                inline: true
            }, 
            {
                name: "Role(s)", 
                value: `${user.roles.cache.map(function(r) {return r}).join(" ").replace(`@everyone`, "") || `${lang == 'fr' ? "Aucun role": "No role"}`}`, 
                inline: true,
            }, 
            {
                name: `Status ${user.presence ? les_status[user.presence.status] : "<:discord_offline:1009874749456912414>"}`, 
                value: `${activities}`, 
                inline: true,
            }, 
            {
                name: "Bot",
                value: `${lang == "fr" ? `${user.user.bot == true ? "Oui" : "Non"}`: `${user.user.bot == false ? "No" : "Yes"}`}`,
                inline: true
            }
        )
        .setThumbnail(user.displayAvatarURL({dynamic: true}))
        .setColor(await util.color(client, interaction, "userinfo")); 

        interaction.reply({embeds: [embed], ephemeral: await util.ephemeral(client, interaction, "userinfo")});
    }
}