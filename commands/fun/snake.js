const util = require('../../util/index')
const Discord = require('discord.js')
const snake = require('snakecord')

module.exports = {
    name: "snake",
    aliases: ["serpent"],
    description: "Permet de jouer au jeu \`snake\`",
    usage: "-snake",
    default_perm: "1",
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        const snakeGame = new snake({
            title: 'Snake',
            color: await util.color(client, message, module.exports.name),
            timestamp: true,
            gameOverTitle: ''
        });
        snakeGame.newGame(message)
    }
}