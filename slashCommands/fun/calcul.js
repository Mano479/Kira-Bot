const Discord = require('discord.js')
const { evaluate } = require("mathjs");
const util = require('../../util/index')
module.exports = {
  name: 'calcul',
  description: "Permet de faire un calcul",
  options: [
    {
        String: {
            name: "calcul",
            description: "Permet de faire un calcul",
            required: true
        }
    }
  ],
  run: async(client, interaction, lang, interaction_member, interaction_guild) => {
    if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`, ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
    let result;
    try {
        result = evaluate(interaction.options.getString("calcul"));
    } catch (error) {
        result = `${lang == "fr" ? "Calcul invalide" : "Invalid calcul"}`;
    }
    interaction.reply({content: `${result}`, ephemeral: await util.ephemeral(client, interaction, "calcul")}).catch(console.error)
  }
}