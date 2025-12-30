const Discord = require('discord.js')
const util = require('../../util/index')
const prettyMilliseconds = require('pretty-ms-i18n');
module.exports = {
    name: "stats",
    aliases: ["stat", "statistiques", "statistique"],
    description: "Permet de voir les stats d'une personne",
    usage: "-stats [user]",
    default_perm: "1",
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let member = message.mentions.members.first() || message.guild.members.cache.get(args[0]) || message.member
        let db = await client.database.Voice.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
        if(!db) {

            await client.database.Voice.create({
                guild_id: `${message.guild.id}_${client.user.id}`
            })
            await client.database.Voice.sync()
            db = await client.database.Voice.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
        }
        let data = JSON.parse(db.get("users"))
        let voc = "0"
        let msg = "0"
        data.forEach(a => {
            if(a.user == member.id) {voc = a.value;msg = a.value_msg}
        })
        voc = Number(voc)
        voc = voc * 60000
        voc = prettyMilliseconds(voc)
        let embed = new Discord.EmbedBuilder()
        .setTitle("Stats")
        .setColor(await util.color(client, message, module.exports.name))
        .setTimestamp()
        .setDescription(`Vocal: ${voc}\nMessages: ${msg}`)
        message.reply({embeds: [embed]})
    }
}