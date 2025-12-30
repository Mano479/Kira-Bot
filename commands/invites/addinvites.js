const Discord = require('discord.js');
const {bot} = require('../../structure/client');
const util = require('../../util/index')
module.exports = {
    name: "addinvites",
    aliases: ["addinvite"],
    description: "Ajouter des invites à un utilisateur", 
    usage: "-addinvites <user> <nombre>", 
    default_perm: "owner",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     */
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

        let user = message.mentions.members.first() || message.guild.members.cache.get(args[0]) || message.member; 
        let number = parseInt(args[1]); 
        if(!user) return message.channel.send(`${lang === "fr" ? "Veuillez me donner un utilisateur valide" : "Please give me a valid user"}`); 
        if(!number) return message.channel.send(`${lang === "fr" ? "Veuillez me donner un nombre valide d'invites à ajouter à l'utilisateur" : "Please give me a valid amount of invites to add to the user"}`); 
        let db = await client.database.Invites.findOne({where: {id_guild: `${message.guild.id}_${client.user.id}`}})
        if(!db) {
            client.database.Invites.create({
                id_guild: `${message.guild.id}_${client.user.id}`,
            })
            await client.database.Invites.sync()
            db = await client.database.Invites.findOne({where: {id_guild: `${message.guild.id}_${client.user.id}`}})
        }
        let t = JSON.parse(db.get(`invites_total`));
        let t_is = true
        let t_res = "["

        t.forEach(t1 => {
            if(t1.inviteur == user.id) {t_is = false; t_res += `{"inviteur": "${user.id}", "invites": "${Number(t1.invites) + number}"},`;total_invites = Number(t1.invites) + number}
            else t_res += `{"inviteur": "${t1.inviteur}", "invites": "${t1.invites}"},`
        })
        if(t_is)  t_res += `{"inviteur": "${user.id}", "invites": "${number}"},`
        if(t_res.charAt(t_res.length - 1) == ",") t_res = t_res.slice(0, -1)
        t_res += "]"

        let f = JSON.parse(db.get("invites_bonus")) || [];
        let f_res = "["
        let f_is = true

        f.forEach(f1 => {
            if(f1.inviteur == user.id) {f_is = false; f_res += `{"inviteur": "${user.id}", "invites": "${Number(f1.invites) + number}"},`}
            else f_res += `{"inviteur": "${f1.inviteur}", "invites": "${f1.invites}"},`
        })
        if(f_is)  f_res += `{"inviteur": "${user.id}", "invites": "${number}"},`
        if(f_res.charAt(f_res.length - 1) == ",") f_res = f_res.slice(0, -1)
        f_res += "]"
        client.database.Invites.update({invites_total: t_res}, {where: {id_guild: `${message.guild.id}_${client.user.id}`}}); 
        client.database.Invites.update({invites_bonus: f_res}, {where: {id_guild: `${message.guild.id}_${client.user.id}`}});

        message.channel.send(`${lang === "fr" ? `**${number} invites** ajouté(s) à <@${user.user.id}>` : `**${number} invites** added to <@${user.user.id}>`}`); 
    }
}