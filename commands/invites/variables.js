const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
  name: 'variables',
  description: 'permet d\'afficher toutes les variables disponible pour la commande -joinleave',
  usage: '-variables',
  aliases: ["variable"],
  default_perm: "owner",
  run: async(client, message, args, lang, commandName) => {
    if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

    const embed = new Discord.EmbedBuilder()
    .setTitle('Variables')
    .setColor(await util.color(client, message, module.exports.name))
    .setFields({name:`{member}`, value:`Mentionner le membre`},
    {name: `{memberName}`, value: `Donner le pseudo du membre`},
    {name: `{memberTag}`, value: `Donner le nom complet du membre`},
    {name: `{memberId}`, value: "Donner l'identifiant du membre"},
    {name: `{memberCreatedAt}`, value: "Donner la date de création du compte du membre"},
    {name: `{memberCreatedAgo}`, value: "Dire depuis quand le compte du membre a été créé"},
    {name: `{inviter}`, value: "Mentionner l'inviteur"},
    {name: `{inviterName}`, value: "Donner le pseudo de l'inviteur"},
    {name: `{inviterTag}`, value: "Donner le nom complet de l'inviteur"},
    {name: `{inviterId}`, value: "Donner l'identifiant de l'inviteur"},
    {name: `{inviterCreatedAt}`, value: "Donner la date de création du compte de l'inviteur"},
    {name: `{inviterTotalCount}`, value: "Voir le nombre d'invites de l'inviteur du membre"},
    {name: `{guild}`, value: "Donner le nom du serveur"},
    {name: `{membersCount}` , value: "Donner le nombre de membres sur le serveur"},
    {name: `{membersOnlineCount}`, value: "Donner le nombre de personnes en ligne"},
    {name: `{membersOfflineCount}`, value: "Donner le nombre de personnes hors-ligne"},
    {name: `{membersVoiceCount}`, value: "Voir le nombre de personnes en vocal sur le serveur"})
    .setTimestamp()

    message.reply({embeds: [embed]}).catch(console.error)
  }
}