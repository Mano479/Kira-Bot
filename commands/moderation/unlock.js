const Discord = require('discord.js');
const {bot} = require('../../structure/client');
const util = require('../../util/index')

module.exports = {
    name: "unlock", 
    description: "Dévérouiller un salon ou tous les salons d'un serveur", 
    usage: "-unlock [all]", 
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

        if(args[0] === "all") {
            message.guild.channels.cache.forEach((ch) => {
                ch.permissionOverwrites.create(message.guild.roles.everyone, {
                    SendMessages: true,
                })
            })
            message.channel.send(`${lang == 'fr' ? "Tous les salons ont été unlock" : "All of the channels has been unlocked"}`);
            /*let modlogs = client.db["logs"].get(`modlogs_${message.guild.id}`);
        if(modlogs){
            let embed = new Discord.MessageEmbed()
            .setDescription(`<@${message.author.id}> a dévérrouillé tous les salons`)
            .setColor("DARK_BUT_NOT_BLACK")
            .setTimestamp(); 

            message.guild.channels.cache.get(modlogs)?.send({embeds: [embed]}); 
        }*/
        }
        else {
            let channel = message.mentions.channels.first() || message.guild.channels.cache.get(args[0]) || message.channel; 

            if(!channel.manageable) return message.channel.send(`${lang =='fr' ? "Je ne peux pas unlock ce salon !" : "I can't unlock this channel !"}`);

            //if(!channel.permissionsLocked) return message.channel.send(`${lang == 'fr' ? "Ce salon est déjà unlock !" : "This channel is already unlocked"}`); 

            channel.permissionOverwrites.create(message.guild.roles.everyone, {
                SendMessages: true,
            }).then(() => {
                message.channel.send(`${lang == 'fr' ? "Le salon" : "The channel"} <#${channel.id}> ${lang =='fr'? "a été unlock": "has been unlocked"}`); 
                /*let modlogs = client.db["logs"].get(`modlogs_${message.guild.id}`);
        if(modlogs){
            let embed = new Discord.MessageEmbed()
            .setDescription(`<@${message.author.id}> a dévérrouillé le salon <#${channel.id}>`)
            .setColor("DARK_BUT_NOT_BLACK")
            .setTimestamp(); 

            message.guild.channels.cache.get(modlogs)?.send({embeds: [embed]}); 
        }*/
            })
        }
    }
}