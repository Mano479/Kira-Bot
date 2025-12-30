const Discord = require('discord.js')
const util = require('../../util/index')
const fs = require('fs')
const merge_image = require('merge-images')
const { Canvas, Image } = require('@napi-rs/canvas');
const buffer_url = require('buffer-url')

module.exports = {
    name: "nft",
    default_perm: "1",
    aliases: ["nfts"],
    description: "Permet de générer un nft aléatoire",
    usage: "-nft",
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        let embed1 = new Discord.EmbedBuilder()
        .setTitle("Nfts")
        .setColor(await util.color(client, message, module.exports.name))
        .setDescription(`Génération de votre nft:\n\nCela peut prendre quelques minutes...`)
        let msg = await message.reply({embeds:[embed1]})

        let random_1 = Math.floor(Math.random() * 6) + 1
        let random_2 = Math.floor(Math.random() * 8)
        let random_3 = Math.floor(Math.random() * 6)
        let random_4 = Math.floor(Math.random() * 6)
        let random_5 = Math.floor(Math.random() * 7)
        console.log(random_1, random_2, random_3, random_4, random_5)

        merge_image([`/root/kira_mgl/nft-art-generator/images/5/${random_5}.png`, `/root/kira_mgl/nft-art-generator/images/4/${random_4}.png`,`/root/kira_mgl/nft-art-generator/images/3/${random_3}.png`,`/root/kira_mgl/nft-art-generator/images/2/${random_2}.png`,`/root/kira_mgl/nft-art-generator/images/1/${random_1}.png`], {
            Canvas: Canvas,
            Image: Image,
            format: "image/jpeg"
        })
        .then(async result => {
            console.log(result)
            let buff = new Buffer.from(result.slice(result.indexOf(",", 1)+1,result.length), "base64");
            const sfattach = new Discord.AttachmentBuilder(buff, {name: "output.jpeg"});
            //message.reply({files: [sfattach]})
            let embed = new Discord.EmbedBuilder()
            .setTitle("Nfts")
            .setDescription(`Voici ton nft:`)
            .setColor(await util.color(client, message, module.exports.name))

            msg.edit({embeds: [],files: [sfattach]})
        })

        }
}