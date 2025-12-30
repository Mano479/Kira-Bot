const Discord = require('discord.js');
const {bot} = require('../../structure/client'); 
const color_convert = require('color-convert')
const util = require('../../util/index')

module.exports = {
    name: "banner", 
    description: "Permet de voir la bannière d'un utilisateur", 
    options: [
        {
            User: {
                name: "utilisateur",
                description: "Permet de voir la bannière d'un utilisateur",
                required: false
            }
        }
    ],
    /**
     * 
     * @param {bot} client 
     * @param {Discord.interaction} interaction 
     * @param {String[]} args 
     */
    run: async(client, interaction, lang, interaction_member, interaction_guild) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`, ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
        let la_db = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
        let color = la_db.get("color")
        if(color === null || color === undefined) color = "BLURPLE";
        let user1 = interaction.options.getUser("utilisateur")?.id || interaction.member.user.id; 
        let user = interaction.guild.members.cache.get(user1)
        if(!user) return interaction.reply(`${lang === "fr" ? "Veuillez me donner un utilisateur valide" : "Please give me a valid user"}`); 

        user.user.fetch().then(async (u) => {
            let banner = u.bannerURL({dynamic: true}); 
            
            let embed = new Discord.EmbedBuilder()
            .setTitle(`${u.tag}`)
            .setImage(banner)
            .setColor(await util.color(client, interaction, "banner")); 
            if(!banner) embed.setDescription(`${user} n'a pas de bannière !`)
            interaction.reply({embeds: [embed], ephemeral: await util.ephemeral(client, interaction, "banner")}); 
        })
    }
}