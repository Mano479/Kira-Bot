const {parseEmoji} = require('discord.js');
const {bot} = require('../../structure/client');

module.exports = {
    name: "create", 
    aliases: ["addemoji", "addemojis"], 
    description: "Permet de créer un emoji personnalisé sur le serveur", 
    usage: "+create <nom> <emoji>",
    default_perm: "2",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     */
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

            const name = args[0];
            if(!name) return message.reply(`Donnez moi le nom de l'emoji à télécharger`);
            const emojis = args.slice(1).join(" ") || message.attachments.first().url; 
            const getEmoji = parseEmoji(emojis); 
            if(!getEmoji) return message.reply(`Impossible de télécharger votre emoji`);

            const emojiExt = getEmoji.animated ? ".gif" : ".png";
            const emojiURL = `https://cdn.discordapp.com/emojis/${getEmoji.id + emojiExt}`;

            message.guild.emojis.create(emojiURL, `${name}`).then((em) => {
            message.reply(`${em} téléchargé avec succès !`);
            });
    }
}