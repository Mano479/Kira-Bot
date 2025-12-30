const Discord = require('discord.js');
const {bot} = require('../../structure/client');

module.exports = {
    name: "wl", 
    aliases: ["whitelist"], 
    description: "Ajouter/voir la liste des whitelistés", 
    usage: "-wl [user]", 
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, message, args, lang, commandName) => {
        if(client.config.bot.owners.includes(message.author.id) || client.db["owner"].get(`owner_${message.author.id}`) === true){
        if(!args.length){
            let wl = client.db["whitelist"].get(`wl`); 
            var color = await client.db["color"].get(`theme`); 
            if(color === null || color === undefined) color = "BLURPLE";
            let embed = new Discord.MessageEmbed()
            .setTitle("Whitelist")
            .setDescription(`${!wl ? `${lang.antiraid.emptywl}` : wl.map(function(w) {return `<@${w}>`}).join("\n")}`)
            .setColor(color || "BLURPLE");

            message.channel.send({embeds: [embed]}); 
        }
        else {
            let user = message.mentions.members.first() || message.guild.members.cache.get(args[0]); 
            
            if(client.db["whitelist"].get(`whitelist_${user.user.id}`) === true) return message.channel.send(`${lang.antiraid.alreadywl}`); 

            client.db["whitelist"].push(`wl`, user.id).save();
            client.db["whitelist"].set(`whitelist_${user.user.id}`, true).save();
            message.channel.send(`<@${user.user.id}> ${lang.antiraid.nowwl}`); 
        }
    }
    }
}