const Discord = require('discord.js');
const {bot} = require('../../structure/client');
const util = require('../../util/index');

module.exports = {
    name: "invites",
    aliases: ["invite", "invitation", "invitations"],
    description: "voir les invites d'un utilisateur",
    usage: "-invites [user]",
    default_perm: "1",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     */
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let user = message.mentions.members.first() || message.guild.members.cache.get(args[0]) || message.member; 
        let db = await client.database.Invites.findOne({where: {id_guild: `${message.guild.id}_${client.user.id}`}})
        if(!db) {
            client.database.Invites.create({
                id_guild: `${message.guild.id}_${client.user.id}`
            })
            await client.database.Invites.sync()
            db = await client.database.Invites.findOne({where: {id_guild: `${message.guild.id}_${client.user.id}`}})
        }
        let total_nbr = "0"
        let normal_nbr = "0"
        let leave_nbr = "0"
        let fake_nbr = "0"
        let bonus_nbr = "0"
        console.log(db.get("invites_total"))
        let total = JSON.parse(db.get(`invites_total`)) || [];
        total.forEach(a => {
            if(a.inviteur == user.id) total_nbr = a.invites
        })
        console.log(db.get("invites_normal"))
        let normal = JSON.parse(db.get(`invites_normal`)) || [];
        normal.forEach(a => {
            if(a.inviteur == user.id) normal_nbr = a.invites
        })
        console.log(db.get("invites_leave"))
        let leave = JSON.parse(db.get(`invites_leave`)) || [];
        leave.forEach(a => {
            if(a.user == user.id) leave_nbr = a.invites
        })
        let fake = JSON.parse(db.get(`invites_fake`)) || [];
        fake.forEach(a => {
            if(a.inviteur == user.id) fake_nbr = a.invites
        })
        let bonus = JSON.parse(db.get(`invites_bonus`)) || [];
        bonus.forEach(a => {
            if(a.inviteur == user.id) bonus_nbr = a.invites
        })

        let embed = new Discord.EmbedBuilder()
        .setTitle("Invites")
        .setDescription(
            `Vous avez **${total_nbr} invites**\n\n` + 
            `✅ \`${normal_nbr}\` invités\n` + 
            `❌ \`${leave_nbr}\` partis\n` + 
            `💩 \`${fake_nbr}\` invalides\n` + 
            `✨ \`${bonus_nbr}\` bonus`
        )
        .setTimestamp()
        .setColor(await util.color(client, message, module.exports.name)); 

        message.reply({embeds: [embed]}); 
    }
}