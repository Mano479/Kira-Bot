const Discord = require('discord.js');
const {bot} = require('../../structure/client');
const color_convert = require('color-convert');
const util = require('../../util/index')

module.exports = {
    name: "avatar", 
    description: "Voir la photo de profil d'un utilisateur ou de soi-même", 
    options: [
        {
            User: {
                name: "utilisateur",
                description: "Voir la photo de profil d'une personne",
                required: false
            }
        }
    ],
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     */
    run: async(client, interaction, lang, member, guild) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`, ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
        let la_db = await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})
        let color = la_db.get("color")
        if(color === null || color === undefined) color = "BLURPLE";
        let user = interaction.options.getUser("utilisateur") || interaction.member.user;
        let embed = new Discord.EmbedBuilder()
        .setTitle(`${lang == "fr" ? `Voici l'avatar de ${user.username}`: `Here is the avatar of ${user.user.username}`}`)
        .setImage(user.displayAvatarURL({dynamic: true, size: 4096}))
        .setTimestamp()
        .setColor(await util.color(client, interaction, "avatar"));

        interaction.reply({embeds: [embed], ephemeral: await util.ephemeral(client, interaction, "avatar")});
    }
}