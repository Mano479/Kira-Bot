const Discord = require('discord.js');
const {bot} = require('../../structure/client');

module.exports = {
    name: "antirole", 
    description: "Empêcher les créations/modifications/suppressions de roles sur le serveur", 
    usage: "-antirole <on/off/max>", 
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {*} lang 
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
        if(!args.length) return message.channel.send(`${lang.antiraid.length}`); 

        if(args[0] === "on"){
            if(client.db["protect"].get(`antirole_${message.guild.id}`) === "on") return message.channel.send(`${lang.antiraid.alreadyon}`); 

            client.db["protect"].set(`antirole_${message.guild.id}`, "on").save();
            message.channel.send(`${lang.antiraid.enabled}`); 
        }
        if(args[0] === "off"){
            if(client.db["protect"].get(`antirole_${message.guild.id}`) === "off") return message.channel.send(`${lang.antiraid.alreadyoff}`); 

            client.db["protect"].set(`antirole_${message.guild.id}`, "off").save();
            message.channel.send(`${lang.antiraid.disabled}`); 
        }
        if(args[0] === "max"){
            if(client.db["protect"].get(`antirole_${message.guild.id}`) === "max") return message.channel.send(`${lang.antiraid.alreadymax}`); 

            client.db["protect"].set(`antirole_${message.guild.id}`, "max").save();
            message.channel.send(`${lang.antiraid.successmax}`); 
        }
    }
}