const Discord = require('discord.js');
const {bot} = require('../../structure/client');

module.exports = {
    name: "banlist", 
    aliases: ["allbans", "banliste"], 
    description: "Voir la liste des bannis du serveur", 
    usage: "-banlist", 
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
        message.guild.bans.fetch().then((bans) => {
            const allbans = bans.map(m => ({
                user: `<@${m.user.id}> - \`${m.user.id}\``
              }));
              const banList = Array.from(allbans);
              if (banList.length < 1) return message.channel.send(`${lang.util.nobans}`);
              
              const embed = new Discord.MessageEmbed()
              .setTitle("Banlist")
              .setDescription(`${banList.map(bl => `\n${bl.user}`).join("")}`)
              .setFooter(`Tohsaka v2`)
              .setTimestamp()  
              .setColor('BLACK')
         
              message.channel.send({embeds : [embed]})
        })
    }
}