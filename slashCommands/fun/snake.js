const util = require('../../util/index')
const Discord = require('discord.js')
const snake = require('snakecord')

module.exports = {
    name: "snake",
    aliases: ["serpent"],
    description: "Permet de jouer au jeu 'snake'",
    usage: "-snake",
    default_perm: "1",
    run: async(client, interaction, args, lang) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        const snakeGame = new snake({
            title: 'Snake',
            color: await util.color(client, interaction, module.exports.name),
            timestamp: true,
            gameOverTitle: ''
        });
        snakeGame.newGame(interaction)
    }
}