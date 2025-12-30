const Discord = require('discord.js');
const {bot} = require('../../structure/client'); 

module.exports = {
    name: "antivoicemute",
    description: "Permet d'empêcher de mute vocalement un utilisateur", 
    usage: "-antivoicemute <on/off/max>",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {Array<>} args 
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
            if(client.db["protect"].get(`antimute_${message.guild.id}`) === "on") return message.channel.send("L'antivoicemute est déjà activé");

            client.db["protect"].set(`antimute_${message.guild.id}`, "on").save();
            message.channel.send("L'antivoicemute est désormais **activé**");
        }
        if(args[0] === "off"){
            if(client.db["protect"].get(`antimute_${message.guild.id}`) === "off") return message.channel.send("L'antivoicemute est déjà désactivé");

            client.db["protect"].set(`antimute_${message.guild.id}`, "off").save();
            message.channel.send("L'antivoicemute est désormais **désactivé**");
        }
        if(args[0] === "max"){
            if(client.db["protect"].get(`antimute_${message.guild.id}`) === "max") return message.channel.send("L'antivoicemute est déjà activé sur max");

            client.db["protect"].set(`antimute_${message.guild.id}`, "max").save();
            message.channel.send("L'antivoicemute est désormais activé sur max");
        }
    }
}