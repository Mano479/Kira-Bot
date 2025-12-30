const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
  name: 'pierrepapierciseaux',
  aliases: ['pierre', 'paiper', 'ciseaux', 'ppc', 'rpc', 'rps'],
  description: `Joue à pierre papier ciseaux`,
  usage: "-pierrepapierciseaux <pierre/papier/ciseaux>",
  default_perm: "1",
  options: [
    {
        String: {
            name: "choix",
            required: true,
            description: "pierre / papier / ciseaux !",
        }
    }
  ],
  run: async(client, interaction, lang, commandName) => {
    if(await util.permissions(client, interaction, interaction.member, module.exports.name) == false) return interaction.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
    const validation = ['ciseaux', 'papier', 'pierre'];
    const randomofvalidation = validation[Math.floor(Math.random() * validation.length)];

    if (interaction.options.getString("choix").toLowerCase() === 'pierre') {
        if (randomofvalidation === 'pierre') {
        const embed1 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == "fr" ? "J'ai choisi pierre ! ✊ \nMatch nul !" : "I chose stone! ✊ \nDraw!"}`);
        return interaction.reply({
            embeds: [embed1], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        } if (randomofvalidation === 'ciseaux') {
        const embed2 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == "fr" ? "J'ai choisi ciseaux ! ✌ \nTu as gagné !" : "I chose scissors! ✌ \nYou won!"}`);
        return interaction.reply({
            embeds: [embed2], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        } if (randomofvalidation === 'papier') {
        const embed3 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == "fr" ? "J'ai choisi papier ! ✋ \nTu as perdu !" : "I chose paper! ✋ \You lost!"}`);
        return interaction.reply({
            embeds: [embed3], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        }
    }
    else if(interaction.options.getString("choix").toLowerCase() === 'rock') {
        if (randomofvalidation === 'pierre') {
        const embed1 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == "fr" ? "J'ai choisi pierre ! ✊ \nMatch nul !" : "I chose stone! ✊ \nDraw!"}`);
        return interaction.reply({
            embeds: [embed1], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        } if (randomofvalidation === 'ciseaux') {
        const embed2 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == 'fr' ? "J'ai choisi ciseaux ! ✌ \nTu as gagné !": "I chose scissors! ✌ \nYou won!"}`);
        return interaction.reply({
            embeds: [embed2], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        } if (randomofvalidation === 'papier') {
        const embed3 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == "fr" ? "J'ai choisi papier ! ✋ \nTu as perdu !" : "I chose paper! ✋ \nYou lost!"}`);
        return interaction.reply({
            embeds: [embed3], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        }
    }
    else if (interaction.options.getString("choix").toLowerCase() === 'ciseaux') {
        if (randomofvalidation === 'papier') {
        const embed4 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == 'fr' ? "J'ai choisi papier ! ✋ \nTu as gagné !": "I chose paper! ✋ \nYou won!"}`);
        return interaction.reply({
            embeds: [embed4], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        } if (randomofvalidation === 'pierre') {
        const embed5 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == 'fr' ? "J'ai choisi pierre ! ✊ \nTu as perdu !": "I chose stone! ✊ \nYou lost!"}`);
        return interaction.reply({
            embeds: [embed5], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        } if (randomofvalidation === 'ciseaux') {
        const embed6 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == 'fr' ? "J'ai choisi ciseaux ! ✌ \nMatch nul !": "I chose scissors! ✌ \nDraw!"}`);
        return interaction.reply({
            embeds: [embed6], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        }
    }
    else if (interaction.options.getString("choix").toLowerCase() === 'scissors') {
        if (randomofvalidation === 'papier') {
        const embed4 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == 'fr' ? "J'ai choisi papier ! ✋ \nTu as gagné !": "I chose paper! ✋ \nYou won!"}`);
        return interaction.reply({
            embeds: [embed4], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        } if (randomofvalidation === 'pierre') {
        const embed5 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == 'fr' ? "J'ai choisi pierre ! ✊ \nTu as perdu !": "I chose stone! ✊ \nYou lost!"}`);
        return interaction.reply({
            embeds: [embed5], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        } if (randomofvalidation === 'ciseaux') {
        const embed6 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == 'fr' ? "J'ai choisi ciseaux ! ✌ \nMatch nul !" : "I chose scissors! ✌ \nDraw!"}`);
        return interaction.reply({
            embeds: [embed6], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        }
    }
    else if (interaction.options.getString("choix").toLowerCase() === 'papier') {
        if (randomofvalidation === 'ciseaux') {
        const embed7 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang.rps.ciseauloose}`);
        return interaction.reply({
            embeds: [embed7], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        } if (randomofvalidation === 'papier') {
        const embed8 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang == 'fr' ? "J'ai choisi papier ! ✋ \nMatch nul !": "I chose paper! ✋ \nDraw!"}`);
        return interaction.reply({
            embeds: [embed8], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        } if (randomofvalidation === 'pierre') {
        const embed9 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang =='fr' ? "J'ai choisi pierre ! ✊ \nTu as gagné !": "I chose stone! ✊ \nYou won!"}`);
        return interaction.reply({
            embeds: [embed9], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        }
    }
    else if (interaction.options.getString("choix").toLowerCase() === 'paper') {
        if (randomofvalidation === 'ciseaux') {
        const embed7 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang =='fr' ? "J'ai choisi ciseaux ! ✌ \nTu as perdu !": "I chose scissors! ✌ \nYou lost!"}`);
        return interaction.reply({
            embeds: [embed7], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        } if (randomofvalidation === 'papier') {
        const embed8 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang =='fr' ? "J'ai choisi papier ! ✋ \nMatch nul !": "I chose paper! ✋ \nDraw!"}`);
        return interaction.reply({
            embeds: [embed8], ephemeral: await util.ephemeral(client, interaction, module.exports.name)
        });
        } if (randomofvalidation === 'pierre') {
        const embed9 = new Discord.EmbedBuilder()
            .setAuthor({name: `${interaction.member.user.username}#${interaction.member.user.discriminator}`, iconURL: interaction.member.user.displayAvatarURL()})
            .setColor(await util.color(client, interaction, module.exports.name))
            .setThumbnail('https://cdn.discordapp.com/attachments/339131858283528192/341322660397056003/spieltipp-schere-stein-papier.png')
            .setDescription(`${lang =='fr' ? "J'ai choisi pierre ! ✊ \nTu as gagné !": "I chose stone! ✊ \nYou won!"}`);
        return interaction.reply({
            embeds: [embed9],
            ephemeral: await util.ephemeral(client, interaction, module.exports.name)});
        }
    }
    else return interaction.reply({content: `${lang == "fr" ? "Vous devez mettre \`pierre\` / \`papier\` / \`ciseaux\` !" : "You must put \`rock\` / \`paper\` / \`scissors\`"}}`, ephemeral: await util.ephemeral(client, interaction, module.exports.name)})
  }
}