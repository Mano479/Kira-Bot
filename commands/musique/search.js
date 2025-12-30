const {  Message, EmbedBuilder } = require('discord.js');
const { QueryType } = require('discord-player');
const {bot} = require('../../structure/client');
const util = require('../../util/index')
module.exports = {
    name: 'search',
    aliases: ['sh'],
    usage: '-search <chanson>',
    description: "permet de rechercher une chanson",
    default_perm: "1",

    /**
     * 
     * @param {bot} client 
     * @param {Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, message, args, lang, commandName) => {
    if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

      try {
        if(!message.member.voice.channel) return message.reply(`${lang == 'fr' ? "Vous devez être dans un salon vocal pour exécuter cette commande" : "You must be in a voice channel to perform this command"}`).catch(console.error);
        if (!args[0]) return message.reply(`${lang == 'fr' ? "Veuillez me donner une musique à chercher" : "Please give me a music to look for"}`).catch(console.error);

        const res = await player.search(args.join(' '), {
            requestedBy: message.member,
            searchEngine: QueryType.AUTO
        });

        if (!res || !res.tracks.length) return message.reply(`${lang == 'fr' ? "Aucun résultat trouvé pour votre recherche" : "No results found for your search"}`).catch(console.error);

        const queue = await player.createQueue(message.guild, {
            metadata: message.channel
        });

        const embed = new EmbedBuilder();

        embed.setColor(await util.color(client, message, module.exports.name));
        embed.setTitle(`${lang == 'fr' ? "Résultats pour" : "Results for"} ${args.join(' ')}`)

        const maxTracks = res.tracks.slice(0, 10);

        embed.setDescription(`${maxTracks.map((track, i) => `**${i + 1}**. ${track.title} | ${track.author}`).join('\n')}\n\n${lang == 'fr' ? "Sélectionnez le choix entre **1** et": "Select the choice between **1** and"} **${maxTracks.length}** ${lang == "fr" ? "ou" :"or"} **cancel**`);

        embed.setTimestamp();

        message.reply({ embeds: [embed] }).catch(console.error);

        const collector = message.channel.createMessageCollector({
            time: 0,
            errors: ['time'],
            filter: m => m.member.user.id === message.author.id
        });

        collector.on('collect', async (query) => {
            if (query.content.toLowerCase() === 'cancel') return message.reply(`${lang == 'fr' ? "Recherche annulée" : "Research canceled"}`).catch(console.error) && collector.stop();

            const value = parseInt(query.content);

            if (!value || value <= 0 || value > maxTracks.length) return message.reply(`${lang == 'fr' ? "Réponse invalide, sélectionnez une valeur entre **1** et" : "Invalid response, please select a value between **1** and"} **${maxTracks.length}** ${lang == 'fr' ? "ou" : "or"} **cancel**`).catch(console.error);

            collector.stop();

            try {
                if (!queue.connection) await queue.connect(message.member.voice.channel);
            } catch {
                await player.deleteQueue(message.guild.id);
                return message.reply(`${lang == 'fr' ? "Je ne peux pas rejoindre le salon vocal": "I can't join the voice channel"}`).catch(console.error);
            }

            await message.reply(`${lang == 'fr' ? "Chargement de votre recherche..." : "Loading your search..."}`).catch(console.error);

            queue.addTrack(res.tracks[query.content - 1]);

            if (!queue.playing) await queue.play();
        });

        collector.on('end', (msg, reason) => {
            if (reason === 'time') return message.reply(`${lang == 'fr' ? "Votre recherche a expirée" : "Your search has expired"}`).catch(console.error);
        });
      } catch(e) {
        console.log(e)
      }
    },
};