const Discord = require('discord.js')
const { Lyrics } = require("@discord-player/extractor");
const lyricsClient = Lyrics.init();
const util = require('../../util/index')

module.exports = {
	name: "lyrics",
	aliases: ['l', 'paroles'],
    usage: "-lyrics <chanson>",
	description: "Affiche les paroles de la chanson actuelle ou spécifiée",
    default_perm: "1",
	run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

    try {
        const queue = player.getQueue(message.guild.id);
        if(args[0] || (queue && queue.playing)) {
            let query;
            if(args[0]) query = String(args.join(" "))
            else query = queue.current.title;
            let result;

            const wsh = await lyricsClient.search(query).then(x => result = x);
            if(!result) {
                message.reply({ embeds: [{ description: !args[0] ? "Aucune parole trouvée pour `"+query+"`.\nEssayez de rechercher manuellement en utilisant `"+client.prefix+"lyrics <titre de la chanson>`" : "Aucune parole trouvée pour `"+query+"`. Essayez d'être plus précis avec votre requête !", color: 0xb84e44}] }).catch(console.error);
            }
            else {
                let trimmedLyrics = result.lyrics.length > 4095 ? result.lyrics.substring(0, 4092) + "..." : result.lyrics;
                const embed = new Discord.EmbedBuilder()
                .setTitle(`${result.title} - ${result.artist.name}`)
                .setColor(await util.color(client, message, module.exports.name))
                .setURL(result.url)
                .setDescription(`${trimmedLyrics || `${lang == 'fr' ? "Lyrics indisponible" : "Lyrics unavailable"}`}`)
                message.reply({ embeds: [embed]}).catch(console.error)
            }
        }
        else return message.reply(`${lang == 'fr' ? "Aucune musique en train de jouer" : "No music playing"}`).catch(console.error);
    } catch(e) {
      console.log(e)
    }
	}
};