const Discord = require('discord.js')
const util = require('../../util/index')
const axios = require('axios')

module.exports = {
    name: "image",
    default_perm: "1",
    aliases: [],
    description: "Permet de générer une image en fonction d'une phrase",
    usage: "-image <texte>",
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        if(!args[0]) return message.reply({content: `${lang == 'fr' ? "Veuillez mettre votre texte pour générer une image !": "Please put your text to generate an image !"}`})
        let embed1 = new Discord.EmbedBuilder()
        .setTitle("Image")
        .setColor(await util.color(client, message, module.exports.name))
        .setDescription(`Génération de votre image: \`${args.join(" ")}\`\n\nCela peut prendre quelques minutes...`)
        let msg = await message.reply({embeds:[embed1]})
        let a = await axios.post("https://backend.craiyon.com/generate", {
            prompt: `${args.join(" ")}`
        }).catch(console.error)
        let img = `${a.data.images[0]}`
        const sfbuff = new Buffer.from(img, "base64");
        const sfattach = new Discord.AttachmentBuilder(sfbuff, {name: "output.png"});
        //message.reply({files: [sfattach]})
        let embed = new Discord.EmbedBuilder()
        .setTitle("Image")
        .setDescription(`Voici ton image selon ta demande: \`${args.join(" ")}\``)
        .setColor(await util.color(client, message, module.exports.name))
        msg.edit({embeds: [],files: [sfattach]})
    }
}