const Discord = require('discord.js');
const {bot} = require('../../structure/client'); 
const util = require('../../util/index')

module.exports = {
    name: "joinsettingsdm",
    description: "Gérer les joins en dm", 
    usage: "-joinsettingsdm", 
    default_perm: "owner",
    aliases: ["joinleavedm", "welcomedm", "welcome-dm", "bienvenuedm", "bienvenue-dm"],
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     */
    run: async(client, message, args) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        const row = new Discord.ActionRowBuilder()
        .addComponents(
            new Discord.ButtonBuilder()
            .setCustomId("msgbvndm")
            .setLabel("Message de bienvenue")
            .setStyle(Discord.ButtonStyle.Primary)
        ); 
        let db = await client.database.Invites.findOne({where: {id_guild: message.guild.id}})
        let msgbvn = db.get(`msgbvndm`); 
        if(msgbvn === null || msgbvn == "0") msgbvn = "Aucun";

        let embed = new Discord.EmbedBuilder()
        .setTitle("Join Settings DM")
        .setFields({name:"Message de bienvenue", value:`${msgbvn == "0" ? "Aucun": msgbvn}`})
        .setColor(await util.color(client, message, module.exports.name)); 

        message.reply({embeds : [embed], components : [row]}).then((msgembed) => {
            const collector = message.channel.createMessageComponentCollector({filter: m => m.member.user.id === message.author.id, componentType: Discord.ComponentType.Button});

            collector.on("collect", async(c) => {
                let value = c.customId; 

                if(value === "msgbvndm"){
                    c.reply("Donnez moi le message de bienvenue qui sera envoyé en dm"); 
                    message.channel.awaitMessages({filter: m => m.author.id === message.author.id, max: 1, time: 60000, errors: ["time"]}).then((msg) => {
                        c.deleteReply();
                        msg.first().delete();

                        client.database.Invites.update({msgbvndm: msg.first().content}, {where: {id_guild: message.guild.id}})
                        
                        embed.setFields(
                            {name: `Message de bienvenue`, value: `${msg.first().content}`}
                        ); 
                        msgembed.edit({embeds : [embed]}); 
                    })
                }
            })
        })
    }
}