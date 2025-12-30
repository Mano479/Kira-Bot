const Discord = require('discord.js');
const {bot} = require('../../structure/client');

module.exports = {
    name: "antinewaccount", 
    description: "Empêcher l'arrivé de compte trop récent", 
    usage: "-antinewaccount <on/off/5d/10d/15d/20d", 
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

        if(!args.length) return message.channel.send(`${lang.antiraid.length}`); 

        if(args[0] === "on"){
            if(client.db["protect"].get(`newaccount_${message.guild.id}`) === "on") return message.channel.send(`${lang.antiraid.alreadyon}`); 

            client.db["protect"].set(`newaccount_${message.guild.id}`, "on").save();
            message.channel.send(`${lang.antiraid.enabled}`); 
        }
        if(args[0] === "off"){
            if(client.db["protect"].get(`newaccount_${message.guild.id}`) === "off") return message.channel.send(`${lang.antiraid.alreadyoff}`);

            client.db["protect"].set(`newaccount_${message.guild.id}`, "off").save();
            message.channel.send(`${lang.antiraid.disabled}`); 
        }
        if(args[0] === "5d"){
            client.db["protect"].set(`newlimit_${message.guild.id}`, "5d").save();
            message.channel.send(`${lang.antiraid.newlimit}`)
        }
        if(args[0] === "10d"){
            client.db["protect"].set(`newlimit_${message.guild.id}`, "10d").save();
            message.channel.send(`${lang.antiraid.newlimit}`); 
        }
        if(args[0] === "15d"){
            client.db["protect"].set(`newlimit_${message.guild.id}`, "15d").save();
            message.channel.send(`${lang.antiraid.newlimit}`);
        }
        if(args[0] === "20d"){
            client.db["protect"].set(`newlimit_${message.guild.id}`,"20d").save();
            message.channel.send(`${lang.antiraid.newlimit}`); 
        }
    }
}