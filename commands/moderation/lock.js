const Discord = require('discord.js');
const {bot} = require('../../structure/client');
const util = require('../../util/index')

module.exports = {
    name: "lock", 
    description: "Vérouiller un salon ou tous les salons du serveur", 
    usage: "-lock [all]",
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

        if(args[0] === "all") {
            message.guild.channels.cache.forEach((ch) => {
                ch.permissionOverwrites.edit(message.guild.roles.everyone, {
                    SendMessages: false, 
                })
            })
            await message.channel.send(`${lang == 'fr' ? "Tous les salons ont été lock" : "All of the channels has been locked"}`);
            /*let modlogs = client.db["logs"].get(`modlogs_${message.guild.id}`);
        if(modlogs){
            let embed = new Discord.MessageEmbed()
            .setDescription(`<@${message.author.id}> a vérrouillé tous les salons du serveur`)
            .setColor("DARK_BUT_NOT_BLACK")
            .setTimestamp(); 

            message.guild.channels.cache.get(modlogs)?.send({embeds: [embed]}); 
        }*/
        }
        else {
            let channel = message.mentions.channels.first() || message.guild.channels.cache.get(args[0]) || message.channel;

            if(!channel.manageable) return message.channel.send(`${lang =='fr' ? "Je ne peux pas lock ce salon !" : "I can't lock this channel !"}`);

            //if(channel.permissionsLocked) return message.channel.send(`${lang == 'fr' ? "Ce salon est déjà lock !" : "This channel is already locked"}`);

            channel.permissionOverwrites.edit(message.guild.roles.everyone, {
                SendMessages: false
            }).then((ch) => {
                message.channel.send(`${lang == 'fr' ? "Le salon" : "The channel"} <#${channel.id}> ${lang =='fr'? "a été lock": "has been locked"}`); 
                /*let modlogs = client.db["logs"].get(`modlogs_${message.guild.id}`);
        if(modlogs){
            let embed = new Discord.MessageEmbed()
            .setDescription(`<@${message.author.id}> a vérrouillé le salon <#${channel.id}>`)
            .setColor("DARK_BUT_NOT_BLACK")
            .setTimestamp(); 

            message.guild.channels.cache.get(modlogs)?.send({embeds: [embed]}); 
        }*/
            })
        }
    }
}