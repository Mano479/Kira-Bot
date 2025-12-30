const Discord = require('discord.js'); 
const {bot} = require('../../structure/client'); 

module.exports = {
    name: "blacklist", 
    aliases: ["bl"], 
    description: "Blacklister un utilisateur ou voir la liste des blacklistés", 
    usage: "-blacklist [user]", 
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
        let color = await client.db["color"].get(`theme`); 
        if(color === null || color === undefined) color = "BLURPLE";

        if(!args.length){
            let bl = await client.db["blacklist"].get(`bl`); 

            let embed = new Discord.MessageEmbed()
            .setTitle("Blacklist")
            .setDescription(`${!bl ? "La blacklist est vide" : bl?.map(function(b) {return `<@${b}>`}).join("\n")}`)
            .setColor(color || 'BLURPLE'); 

            message.channel.send({embeds : [embed]}); 
        }
        else {
            let user = message.mentions.users.first() || client.users.cache.get(args[0]); 
            if(!user) return message.channel.send("Utilisateur invalide"); 

            if(client.db["blacklist"].get(`bl`)?.includes(user.id)) return message.channel.send(`<@${user.id}> est déjà blacklisté`);

            client.db["blacklist"].push(`bl`).save();
            client.guilds.cache.forEach(function(guild) {
                guild.members.cache.get(user.id)?.ban({reason: "Blacklist"}); 
            }); 

            await message.channel.send(`<@${user.id}> est désormais blacklisté`); 
        }
    }
}