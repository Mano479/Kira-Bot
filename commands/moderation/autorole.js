const Discord = require('discord.js');
const {bot} = require('../../structure/client');
const util = require('../../util/index')

module.exports = {
    name: "autorole", 
    description: "Ajouter un autorole au membres", 
    usage: "-autorole <role>",
    default_perm: "5",
    /**
     * 
     * @param {Discord.Client} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

        let autorole = message.mentions.roles.first() || message.guild.roles.cache.get(args[0]);
        if(!autorole) return message.channel.send(`${lang == 'fr' ? "Rôle invalide" : "Invalid role"}`);
        let db = await client.database.reply.findOne({where: {id_guild: `${message.guild.id}_${client.user.id}`}})
        if(db.get(`autorole`) === autorole.id) return message.channel.send(`${lang == 'fr' ? "Le rôle est déja celui actuel": "The roole is already this one"}`); 

        client.database.AutoRole.update({autorole: autorole.id}, {where: {id_guild: `${message.guild.id}_${client.user.id}`}}).save();
        message.reply("Role ajouté aux autoroles")
    }
}