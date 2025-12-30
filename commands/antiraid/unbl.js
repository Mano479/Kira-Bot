const Discord = require('discord.js'); 
const {bot} = require('../../structure/client');
const axios = require('axios');

module.exports = {
    name: "unblacklist", 
    aliases: ["unbl"], 
    description: "Retirer un utilisateur de la blacklist du bot", 
    usage: "-unblacklist <user>", 
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     * @param {string} commandName 
     */
    run: async(client, message, args, lang, commandName) => {
        let pass = 'no';
        if(!client.config.bot.owners.includes(message.author.id)) {
            if(client.db["owner"].get(`owners`)?.includes(message.author.id)) pass = "oe";
            else if(client.db["perm"].get(`perm1_user_${message.guild.id}`)?.includes(message.author.id) && client.db["perm"].get(`perm_${commandName}_${message.guild.id}`) === "1") pass = 'oe'
            else if(client.db["perm"].get(`perm2_user_${message.guild.id}`)?.includes(message.author.id) && client.db["perm"].get(`perm_${commandName}_${message.guild.id}`) === "2") pass = 'oe'
            else if(client.db["perm"].get(`perm3_user_${message.guild.id}`)?.includes(message.author.id) && client.db["perm"].get(`perm_${commandName}_${message.guild.id}`) === "3") pass = 'oe'
            else if(client.db["perm"].get(`perm4_user_${message.guild.id}`)?.includes(message.author.id) && client.db["perm"].get(`perm_${commandName}_${message.guild.id}`) === "4") pass = 'oe'
            else if(client.db["perm"].get(`perm_${commandName}_${message.guild.id}`) === "public") pass = 'oe'
        } else pass = 'oe'
        if(pass === 'no') return;

        let user = args[0]; 
        let cc = await axios(`https://discord.com/api/v9/users/${user}`, {
            headers: {
                Authorization: `Bot ${client.config.bot.token}`
            }
        }).then((data) => {
            if(data.status !== 200) return message.channel.send("Utilisateur invalide"); 

            if(!client.db["blacklist"].get(`bl`)?.includes(user)) return message.channel.send(`Cet utilisateur n'est pas dans la blacklist`); 

            client.db["blacklist"].remove(`bl`, user).save();
            message.channel.send(`${data.data.username} a bien été retiré de la blacklist`); 
        })
    }
}