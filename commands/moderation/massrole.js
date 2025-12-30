const Discord = require('discord.js');
const {bot} = require('../../structure/client');

module.exports = {
    name: "massrole", 
    aliases: ["massiverole"], 
    description: "Ajouter un rôle à l'ensemble des membres d'un serveur", 
    usage: "-massrole <add/remove> <role>", 
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})


        if(!args.length) return message.channel.send(`${lang == "fr" ? "Veuillez spécifier `add` / `remove` puis un rôle !" : "Please put `add` / `remove` and a role !"}`); 

        if(args[0] === "add"){
            let role = message.mentions.roles.first() || message.guild.roles.cache.get(args[1]);
            if(!role) return message.channel.send(`${lang == "fr" ? "Veuillez spécifier un rôle !" : "Please put a role !"}`); 

            message.guild.members.cache.forEach(m => {
                if(m.id === message.guild.ownerId) return;
                if(m.roles.highest.position > message.guild.members.cache.get(client.user.id).roles.highest.position) return;
                m.roles.add(role); 
            }); 
            message.channel.send(`${lang == "fr" ? `Le rôle <@&${role.id}> a bien été ajouté aux membres`: `The role <@&${role.id}> has been added to all members`}`).catch(err => console.log(`[Erreur ${commandName}] - ${err}`)); 
            /*let modlogs = client.db["logs"].get(`modlogs_${message.guild.id}`);
        if(modlogs){
            let embed = new Discord.MessageEmbed()
            .setDescription(`<@${message.author.id}> a ajouté le role <@${role.id}> à tout le monde`)
            .setColor("DARK_BUT_NOT_BLACK")
            .setTimestamp(); 

            message.guild.channels.cache.get(modlogs)?.send({embeds: [embed]}); 
        }*/
        }
        else if(args[0] === "remove"){
            let role = message.mentions.roles.first() || message.guild.roles.cache.get(args[1]); 
            if(!role) return message.channel.send(`${lang == "fr" ? "Veuillez spécifier un rôle !" : "Please put a role !"}`);

            message.guild.members.cache.forEach(m => {
                if(m.id === message.guild.ownerId) return
                if(m.roles.highest.position > message.guild.members.cache.get(client.user.id).roles.highest.position) return;
                m.roles.remove(role)
            })
            message.channel.send(`${lang == "fr" ? `Le rôle <@&${role.id}> a bien été enlevé aux membres`: `The role <@&${role.id}> has been removed to all members`}`).catch(err => console.log(`[Erreur ${commandName}] - ${err}`)); 
            /*let modlogs = client.db["logs"].get(`modlogs_${message.guild.id}`);
        if(modlogs){
            let embed = new Discord.MessageEmbed()
            .setDescription(`<@${message.author.id}> a retiré le role <@${role.id}> à tout le monde`)
            .setColor("DARK_BUT_NOT_BLACK")
            .setTimestamp(); 

            message.guild.channels.cache.get(modlogs)?.send({embeds: [embed]}); 
        }*/
        }
    }
}