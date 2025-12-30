const Discord = require('discord.js');
const {bot} = require('../../structure/client');

module.exports = {
    name: "unwl", 
    aliases: ["unwhitelist"], 
    description: "Retirer un utilisateur de la whitelist", 
    usage: "-unwl <user>", 
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, message, args, lang, commandName) => {
        if(client.config.bot.owners.includes(message.author.id) || client.db["owner"].get(`owner_${message.author.id}`) === true){

        let user = message.mentions.members.first() || message.guild.members.cache.get(args[0]); 
        if(!user) return message.channel.send(`${lang.antiraid.invaliduser}`); 

        if(!client.db["whitelist"].get(`whitelist_${user.user.id}`) === true) return message.channel.send(`${lang.antiraid.nowluser}`);

        client.db["whitelist"].set(`whitelist_${user.user.id}`, false).save();
        client.db["whitelist"].remove(`wl`, user.user.id).save();
        message.channel.send(`<@${user.user.id}> ${lang.util.unwl}`); 
}
    }
}