const { QueryType } = require('discord-player');
const Discord = require('discord.js'); 
const {bot} = require('../../structure/client');
const util = require('../../util/index')
module.exports = {
    name: 'play',
    aliases: ['p'],
    usage: '-play <chanson>',
    description: "permet de lancer une chanson",
    default_perm: "1",
    /**
     * @param {bot} client
     * @param {Message} message
     * @param {String[]} args 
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

        try {
            if (!queue.connection) await queue.connect(message.member.voice.channel);
        } catch {
            await player.deleteQueue(message.guild.id);
            return message.reply(`${lang == 'fr' ? "Je ne peux pas rejoindre le salon vocal" : "I can't join the voice channel"}`).catch(console.error);
        }

        let msg = await message.reply({content:`${lang == 'fr' ? "Chargement de votre" : "Loading your"} ${res.playlist ? 'playlist' : `${lang == "fr" ? "musique": "music"}`}...`});

        res.playlist ? queue.addTracks(res.tracks) : queue.addTrack(res.tracks[0]);

        if (!queue.playing) queue.play();
        msg.edit({content:`${lang == 'fr' ? "Votre musique est en train de jouer" : "Your music is playing"}`}); 
      } catch(e) {
        console.log(e)
      }
    },
};


/*const { joinVoiceChannel } = require('@discordjs/voice');
const { createAudioResource,entersState, AudioPlayerStatus } = require('@discordjs/voice');
const soundcloud_scraper_1 = require("soundcloud-scraper");
const YouTube = require("youtube-sr").default;
const ytdl = require('ytdl-core');
const music = require('../../util/musique')

module.exports = {
    name: 'play',
    default_perm: '1',
    aliases: [],
    description: "Lancer une musique",
    usage: "-play <musique>",
    run: async(client, message, args, lang ) => {
        const videos = await YouTube.search(args.join(" "), { limit: 1 });
        console.log(videos[0])
        let a = await ytdl.getInfo(videos[0].id)
        let audioFormats = ytdl.filterFormats(a.formats, 'audioonly');
        let url;
        let b = 0
        audioFormats.forEach(cc => {
            if(b == 0) {url = cc.url;b = 1}
        })
        music.play(client, message, url, videos)
    }
}*/