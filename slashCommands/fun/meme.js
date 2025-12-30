const  Discord = require("discord.js");
const randomPuppy = require("random-puppy");
const subReddits = ["dankmeme", "meme", "me_irl"];
const util = require('../../util/index')

module.exports = {
    name: "meme",
    aliases: [],
    description: "envoie un meme aléatoire",
    default_perm: "1",
    usage: "-meme",
    run: async (client, interaction, lang) => {
        if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        const random = subReddits[Math.floor(Math.random() * subReddits.length)];
        const img = await randomPuppy(random);
        const embed = new Discord.EmbedBuilder()
            .setColor(await util.color(client, interaction, module.exports.name))
            .setImage(img)
            .setTitle(`Meme :`)
            .setURL(`https://reddit.com/r/${random}`);

        interaction.reply({ embeds: [embed], ephemeral: await util.ephemeral(client, interaction, module.exports.name) }).catch(console.error)
    }
}