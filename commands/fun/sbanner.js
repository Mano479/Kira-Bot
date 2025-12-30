const Discord = require('discord.js');  
const {bot} = require('../../structure/client'); 
const util = require('../../util/index')

module.exports = {
    name: "server", 
    aliases:["sbanner"], 
    description: "Voir la bannière du serveur", 
    usage: "-serverbanner", 
    default_perm: "1",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {JSON} lang 
     * @param {string} commandName 
     */
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        if(!args.length) return message.channel.send("Veuillez préciser `banner/pic`")
        if(args[0] === "banner"){
        message.guild.fetch().then(async(guild) => {
            let embed = new Discord.EmbedBuilder()
            .setTitle(`${guild.name}`)
            .setImage(guild.bannerURL({dynamic: true, size: 1024}))
            .setColor(await util.color(client, message, module.exports.name)); 

            message.reply({ embeds : [embed] }); 
        })
    }
    if(args[0] === "pic"){
        message.guild.fetch().then(async(guild) => {
            let embed = new Discord.EmbedBuilder()
            .setTitle(`${guild.name}`)
            .setImage(guild.iconURL({dynamic:true,size:1024}))
            .setColor(await util.color(client, message, module.exports.name)); 

            message.reply({embeds : [embed]}); 
        })
    }
    }
}