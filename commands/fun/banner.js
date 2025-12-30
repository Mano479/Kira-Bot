const Discord = require('discord.js');
const {bot} = require('../../structure/client'); 
const color_convert = require('color-convert')
const util = require('../../util/index')

module.exports = {
    name: "banner", 
    description: "Avoir la bannière d'un utilisateur", 
    usage: "-banner [user]",
    default_perm: "1",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     */
    run: async(client, message ,args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

        let user = message.mentions.members.first() || message.guild.members.cache.get(args[0]) || message.member; 

        if(!user) return message.reply(`${lang === "fr" ? "Veuillez me donner un utilisateur valide" : "Please give me a valid user"}`); 

        user.user.fetch().then(async(u) => {
            let banner = u.bannerURL({dynamic: true}); 
            
            let embed = new Discord.EmbedBuilder()
            .setTitle(`${u.tag}`)
            .setImage(banner)
            .setColor(await util.color(client, message, module.exports.name)); 
            if(!banner) embed.setDescription(`${user} n'a pas de bannière !`)
            message.reply({embeds: [embed]}); 
        })
    }
}