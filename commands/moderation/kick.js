const Discord = require('discord.js');
const {bot} = require('../../structure/client');
const util = require('../../util/index')
module.exports = {
    name: "kick",
    aliases: ["k"],
    description: "Expulser un utilisateur du serveur", 
    usage: "-kick <user> [raison]",
    default_perm: "5",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

        let user = message.mentions.members.first() || message.guild.members.cache.get(args[0]); 
        if(!user) return message.channel.send(`${lang == 'fr' ? "Veuillez mettre un utilisateur" : "Please put a user"}`); 

        if(user.id === message.author.id) return message.channel.send(`${lang == 'fr' ? "Tu ne peux pas te kick !" : "You can't kick yourself !"}`); 
        if(user.id === client.user.id) return message.channel.send(`${lang == 'fr' ? "Tu ne peux pas me kick !": 'You can\'t kick me !'}`); 
        if(user.id === message.guild.ownerId) return message.channel.send(`${lang == 'fr' ? "Tu ne peux pas kick l'owner du serveur !" : "You can't kick the owner of the server !"}`); 
        if(client.config.bot.owners.includes(user.id)) return message.channel.send(`${lang == 'fr' ? "Désolé je ne peux pas faire ça..." : "Sorry I can't do this..."}`);
        if(!user.kickable) return message.channel.send(`${lang == 'fr' ? "Je ne peux pas kick cette personne !" : "I can't kick this user !"}`); 

        let reason = args.slice(1).join(" ");
        if(!reason) reason = `${lang == 'fr' ? "pas de raison" : "no reason"}`; 

        await user.kick(`${reason}`); 
        message.reply(`${lang == 'fr' ? `<@${message.author.id}> viens de kick`: `<@${message.author.id}> kick`} <@${user.id}> ${lang == 'fr' ? "pour la raison:" : "for the reason:"} \`${reason}\``); 
        /*let modlogs = client.db["logs"].get(`modlogs_${message.guild.id}`);
        if(modlogs){
            let embed = new Discord.MessageEmbed()
            .setDescription(`<@${message.author.id}> a expulsé <@${user.id}> pour la raison : \`${reason}\``)
            .setColor("DARK_BUT_NOT_BLACK")
            .setTimestamp(); 

            message.guild.channels.cache.get(modlogs)?.send({embeds: [embed]}); 
        }*/
    }
}