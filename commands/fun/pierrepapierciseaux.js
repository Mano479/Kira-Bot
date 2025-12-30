const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
  name: 'pierrepapierciseaux',
  aliases: ['pierre', 'paiper', 'ciseaux', 'ppc', 'rpc', 'rps'],
  description: `Joue à pierre papier ciseaux`,
  usage: "-pierrepapierciseaux <pierre/papier/ciseaux>",
  default_perm: "1",
  run: async(client, message, args, lang, commandName) => {
    if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
    const validation = ['ciseaux', 'papier', 'pierre'];
    const randomofvalidation = validation[Math.floor(Math.random() * validation.length)];

    if (!args || args.length === 0) return message.reply(`${lang == "fr" ? "Vous devez mettre \`pierre\` / \`papier\` / \`ciseaux\` !" : "You must put \`rock\` / \`paper\` / \`scissors\`"}}`);
    if (args[0].toLowerCase() === 'pierre') {
        if (randomofvalidation === 'pierre') {
        const embed1 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == "fr" ? "J'ai choisi pierre ! ✊ \nMatch nul !" : "I chose stone! ✊ \nDraw!"}`);
        return message.channel.send({
            embeds: [embed1]
        });
        } if (randomofvalidation === 'ciseaux') {
        const embed2 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == "fr" ? "J'ai choisi ciseaux ! ✌ \nTu as gagné !" : "I chose scissors! ✌ \nYou won!"}`);
        return message.channel.send({
            embeds: [embed2]
        });
        } if (randomofvalidation === 'papier') {
        const embed3 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == "fr" ? "J'ai choisi papier ! ✋ \nTu as perdu !" : "I chose paper! ✋ \You lost!"}`);
        return message.channel.send({
            embeds: [embed3]
        });
        }
    }
    else if(args[0].toLowerCase() === 'rock') {
        if (randomofvalidation === 'pierre') {
        const embed1 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == "fr" ? "J'ai choisi pierre ! ✊ \nMatch nul !" : "I chose stone! ✊ \nDraw!"}`);
        return message.channel.send({
            embeds: [embed1]
        });
        } if (randomofvalidation === 'ciseaux') {
        const embed2 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == 'fr' ? "J'ai choisi ciseaux ! ✌ \nTu as gagné !": "I chose scissors! ✌ \nYou won!"}`);
        return message.channel.send({
            embeds: [embed2]
        });
        } if (randomofvalidation === 'papier') {
        const embed3 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == "fr" ? "J'ai choisi papier ! ✋ \nTu as perdu !" : "I chose paper! ✋ \nYou lost!"}`);
        return message.channel.send({
            embeds: [embed3]
        });
        }
    }
    else if (args[0].toLowerCase() === 'ciseaux') {
        if (randomofvalidation === 'papier') {
        const embed4 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == 'fr' ? "J'ai choisi papier ! ✋ \nTu as gagné !": "I chose paper! ✋ \nYou won!"}`);
        return message.channel.send({
            embeds: [embed4]
        });
        } if (randomofvalidation === 'pierre') {
        const embed5 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == 'fr' ? "J'ai choisi pierre ! ✊ \nTu as perdu !": "I chose stone! ✊ \nYou lost!"}`);
        return message.channel.send({
            embeds: [embed5]
        });
        } if (randomofvalidation === 'ciseaux') {
        const embed6 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == 'fr' ? "J'ai choisi ciseaux ! ✌ \nMatch nul !": "I chose scissors! ✌ \nDraw!"}`);
        return message.channel.send({
            embeds: [embed6]
        });
        }
    }
    else if (args[0].toLowerCase() === 'scissors') {
        if (randomofvalidation === 'papier') {
        const embed4 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == 'fr' ? "J'ai choisi papier ! ✋ \nTu as gagné !": "I chose paper! ✋ \nYou won!"}`);
        return message.channel.send({
            embeds: [embed4]
        });
        } if (randomofvalidation === 'pierre') {
        const embed5 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == 'fr' ? "J'ai choisi pierre ! ✊ \nTu as perdu !": "I chose stone! ✊ \nYou lost!"}`);
        return message.channel.send({
            embeds: [embed5]
        });
        } if (randomofvalidation === 'ciseaux') {
        const embed6 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == 'fr' ? "J'ai choisi ciseaux ! ✌ \nMatch nul !" : "I chose scissors! ✌ \nDraw!"}`);
        return message.channel.send({
            embeds: [embed6]
        });
        }
    }
    else if (args[0].toLowerCase() === 'papier') {
        if (randomofvalidation === 'ciseaux') {
        const embed7 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang.rps.ciseauloose}`);
        return message.channel.send({
            embeds: [embed7]
        });
        } if (randomofvalidation === 'papier') {
        const embed8 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == 'fr' ? "J'ai choisi papier ! ✋ \nMatch nul !": "I chose paper! ✋ \nDraw!"}`);
        return message.channel.send({
            embeds: [embed8]
        });
        } if (randomofvalidation === 'pierre') {
        const embed9 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang =='fr' ? "J'ai choisi pierre ! ✊ \nTu as gagné !": "I chose stone! ✊ \nYou won!"}`);
        return message.channel.send({
            embeds: [embed9]
        });
        }
    }
    else if (args[0].toLowerCase() === 'paper') {
        if (randomofvalidation === 'ciseaux') {
        const embed7 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang =='fr' ? "J'ai choisi ciseaux ! ✌ \nTu as perdu !": "I chose scissors! ✌ \nYou lost!"}`);
        return message.channel.send({
            embeds: [embed7]
        });
        } if (randomofvalidation === 'papier') {
        const embed8 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang =='fr' ? "J'ai choisi papier ! ✋ \nMatch nul !": "I chose paper! ✋ \nDraw!"}`);
        return message.channel.send({
            embeds: [embed8]
        });
        } if (randomofvalidation === 'pierre') {
        const embed9 = new Discord.EmbedBuilder()
            .setAuthor({name: `${message.author.username}#${message.author.discriminator}`, iconURL: message.author.displayAvatarURL()})
            .setColor(await util.color(client, message, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang =='fr' ? "J'ai choisi pierre ! ✊ \nTu as gagné !": "I chose stone! ✊ \nYou won!"}`);
        return message.channel.send({
            embeds: [embed9]
        });
        }
    }
    else return message.reply(`${lang == "fr" ? "Vous devez mettre \`pierre\` / \`papier\` / \`ciseaux\` !" : "You must put \`rock\` / \`paper\` / \`scissors\`"}}`)
  }
}