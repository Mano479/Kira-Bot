const { joinVoiceChannel, createAudioResource, createAudioPlayer, getVoiceConnection } = require('@discordjs/voice');
const Discord = require('discord.js')
const util = require('../../util/index')

module.exports = {
    name: "radio",
    description: "Faire jouer de la radio au bot", 
    usage: "-radio",
    defualt_perm: "1",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     */
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        if(!message.member.voice.channel) return message.reply(`${lang == 'fr' ? "Vous devez être dans un salon vocal pour exécuter cette commande" : "You must be in a voice channel to perform this command"}`); 
        let row = new Discord.ActionRowBuilder()
        .addComponents(
            new Discord.SelectMenuBuilder()
            .setPlaceholder("Choisis ta radio")
            .setCustomId("selectradio")
            .addOptions(
                {
                    label: "NRJ", 
                    description: "Permet d'écouter la radio NRJ en direct",
                    value :"nrj", 
                    emoji: "<:nrj1logopngtransparent:1013840992165691435>"
                }, {
                    label: "Skyrock", 
                    description: "Permet d'écouter la radio skyrock en direct", 
                    value: "skyrock",
                    emoji: "<:skyrock2logopngtransparent:1013840675537698906>"
                }, {
                    label:"RAP FR", 
                    description: "Permet d'écouter la radio RAP FR en direct", 
                    value: "rapfr",
                    emoji: "<:pngegg:1013843477135634543>"
                }, {
                    label: "LOFI", 
                    description: "Permet d'écouter la radio lofi en direct", 
                    value: "lofi", 
                    emoji: "📻"
                }, {
                    label: "RADIO 64", 
                    description: "Permet d'écouter la radio 64 en direct", 
                    value: "radio64", 
                    emoji: "🔘"
                }
            )
        ); 

        let embed = new Discord.EmbedBuilder()
        .setTitle(`${lang == 'fr' ? "Menu des radios":"Radio menu"}`)
        .setDescription(`${lang == 'fr' ? `Voici les radios disponibles:\n\`NRJ\`, \`SKYROCK\`, \`RAP FR\`, \`LOFI\`, \`RADIO 64\`\n\n*Pour jouer de la radio dans votre salon vocal, vous devez cliquez sur une option dans le menu de selection ci-dessous*`: `Here are the available radios:\n\`NRJ\`, \`SKYROCK\`, \`RAP FR\`, \`LOFI\`, \`RADIO 64\`\n\n*To play radio in your voice channel, you must click on an option in the selection menu below*`}`)
        .setColor(await util.color(client, message, module.exports.name));

        message.reply({embeds: [embed], components: [row]}).then((msg) => {
            const collector = message.channel.createMessageComponentCollector({time: 0, componentType: Discord.ComponentType.SelectMenu}); 

            collector.on("collect", async(c) => {
                
                c.deferUpdate(); 
                let value = c.values[0]; 

                let links = { nrj: "http://cdn.nrjaudio.fm/audio1/fr/30001/aac_64.mp3", skyrock: "http://www.skyrock.fm/stream.php/tunein16_128mp3.mp3", rapfr: "http://generationfm-underground.ice.infomaniak.ch/generationfm-underground-high.mp3", lofi: "http://stream.laut.fm/lofi", radio64: "http://stream.laut.fm/radio-64" }; 
                let thislive = links[value]; 

                const voiceConnection = joinVoiceChannel({
                    channelId: message.member.voice.channelId, 
                    guildId: message.guildId, 
                    adapterCreator: message.guild.voiceAdapterCreator
                }); 

                const live = createAudioResource(`${thislive}`, {
                    inlineVolume: true
                }); 

                try {
                    live.volume.setVolume(0.2)
                    const player = createAudioPlayer(); 
                    voiceConnection.subscribe(player); 
                    player.play(live);
                    message.reply(`${lang == 'fr' ? "Je suis en train de jouer votre radio": "I'm playing your radio"}`);  
                }catch(err){}

                    let int = setInterval(() => {
                    if(message.member.voice?.channel?.members?.size === (0 || undefined || "0")){
                        clearInterval(int); 
                        getVoiceConnection(`${message.guild.id}`).disconnect(); 
                        return
                    }
                }, 10)
            })
        })
    }
}