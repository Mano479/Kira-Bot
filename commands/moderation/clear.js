const Discord = require('discord.js')
const util = require('../../util/index')
module.exports = {
    name: "clear",
    aliases: [],
    usage: '-clear <nombre de messages>',
    description: "Permet de supprimer un certain nombre de messages",
    default_perm: "3",
    /**
     * 
     * @param {*} client 
     * @param {Discord.Message} message
     * @param {*} args 
     * @returns 
     */
    run: async function (client, message, args, lang) {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

        try {
            let number = args[0];
            if(isNaN(number)) return message.reply(`${lang == 'fr' ? "Veuillez mettre un nombre valide entre 0 et 100 !" : "Please put a number !"}`)
            if(parseInt(number) <= 0 || parseInt(number) > 100) return message.reply(`${lang == 'fr' ? "Veuillez mettre un nombre valide entre 0 et 100 !" : "Please put a number !"}`)
            try {await message.delete()} catch (err) {}
            message.channel.bulkDelete(number).catch(async err => {
                console.log(err)
                if(err) return message.reply(`${lang == 'fr' ? "Je ne peux effacer les messages..." : "I can't clear messages..."}`)
            }).then(async msg => {
                try {
                    await message.reply(`<@${message.author.id}> ${lang == 'fr' ? "viens d'effacer" : "clear"} **${msg.size} messages**`)
                } catch (err) {
                    await message.channel.send(`<@${message.author.id}> ${lang == 'fr' ? "viens d'effacer" : "clear"} **${msg.size} messages**`).then(async mess => setTimeout(async () => {mess.delete()}, 3000))
                }
                /*let modlogs = client.db["logs"].get(`modlogs_${message.guild.id}`);
                if(modlogs){
                    let embed = new Discord.MessageEmbed()
                    .setDescription(`<@${message.author.id}> a effacé \`${msg.size}\` messages dans <#${message.channel.id}>`)
                    .setColor("DARK_BUT_NOT_BLACK")
                    .setTimestamp(); 
        
                    message.guild.channels.cache.get(modlogs)?.send({embeds: [embed]}); 
                }*/
            })
        } catch (err) {
            return message.reply({content: `${lang == 'fr' ? "Erreur... " + err : "Error... " + err}`})
    }
    }
}