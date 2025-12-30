const Discord = require('discord.js')
const { evaluate } = require("mathjs");
const util = require('../../util/index')
module.exports = {
  name: 'calcul',
  aliases: ['calcul'],
  description: "permet de faire un calcul",
  usage: "-calc <ton calcul>",
  default_perm: "1",
  run: async(client, message, args, lang, commandName) => {
    if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

    if(!args[0]) return message.reply(`${lang == "fr" ? "Veuillez mettre un calcul" : "Please put a calcul"}`)
    let result;
    try {
        result = evaluate(args);
    } catch (error) {
        result = `${lang == "fr" ? "Calcul invalide" : "Invalid calcul"}`;
    }
    message.reply(`${result}`).catch(console.error)
  }
}