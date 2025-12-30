const Discord = require('discord.js');
const {bot} = require('../../structure/client');

module.exports = {
    name: "antiguildupdate", 
    description: "Empêcher que des personnes modifient le serveur", 
    usage: "-antiguildupdate <on/off/max>", 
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
                if(client.db["protect"].get(`antiguild_${message.guild.id}`) === "on") return message.channel.send(`${lang.antiraid.alreadyon}`); 

                client.db["protect"].set(`antiguild_${message.guild.id}`, "on").save();
                message.channel.send(`${lang.antiraid.enabled}`); 
            }
            if(args[0] === "off"){
                if(client.db["protect"].get(`antiguild_${message.guild.id}`) === "off") return message.channel.send(`${lang.antiraid.alreadyoff}`); 

                client.db["protect"].set(`antiguild_${message.guild.id}`, "off").save();
                message.channel.send(`${lang.antiraid.disabled}`);
            }
            if(args[0] === "max"){
                if(client.db["protect"].get(`antiguild_${message.guild.id}`) === "max") return message.channel.send(`${lang.antiraid.alreadymax}`);

                client.db["protect"].set(`antiguild_${message.guild.id}`, "max").save();
                message.channel.send(`${lang.antiraid.successmax}`); 
            }
    }
}