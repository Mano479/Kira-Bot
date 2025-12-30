const Discord = require('discord.js'); 
const {bot} = require('../../structure/client');

module.exports = {
    name: "antimassmention", 
    aliases: ["antimassmentions"], 
    description: "Empêcher les spam pings sur le serveur", 
    usage: "-antimassmention <on/off/max>", 
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     * @param {string} commandName 
     * @returns 
     */
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

        if(!args.length) return message.channel.send(`${lang.antiraid.length}`); 

        if(args[0] === "on"){
            if(client.db["protect"].get(`massmention_${message.guild.id}`) === "on") return message.channel.send("L'antimassmention est déjà activé");

            client.db["protect"].set(`massmention_${message.guild.id}`, "on").save();
            message.channel.send("L'antimassmention est désormais **activé**"); 
        }
        if(args[0] === "off"){
            if(client.db["protect"].get(`massmention_${message.guild.id}`) === "off") return message.channel.send("L'antimassmention est déjà désactivé"); 

            client.db["protect"].set(`massmention_${message.guild.id}`, "off").save();
            message.channel.send("L'antimassmention est désormais **désactivé**"); 
        }
        if(args[0] === "max"){
            if(client.db["protect"].get(`massmention_${message.guild.id}`) === "max") return message.channel.send("L'antimassmention est déjà activé sur max");

            client.db["protect"].set(`massmention_${message.guild.id}`, "max").save();
            message.channel.send("L'antimassmention est désormais activé sur **max**")
        }
    }
}