const config = require('../../config')
const { joinVoiceChannel, createAudioResource, createAudioPlayer, getVoiceConnection } = require('@discordjs/voice');
const axios = require('axios')
const fs = require('fs')

module.exports = {
    name: "ready",
    once: true,
    run: async(client) => {
        console.log("Load Slash Commands")
        if(config.loadSlashsGlobal){
            client.application.commands.set(client.slashCommands_All)
            .then(slashCommandsData => {
                console.log(`${slashCommandsData.size} slashCommands ${`(With ${slashCommandsData.map(d => d.options).flat().length} Subcommands)`} Loaded for all: ${`All possible Guilds`}`); 
                console.log(`Because u are Using Global Settings, it can take up to 1 hour until the Commands are changed!`)
            }).catch(console.error);
        } else {
            client.guilds.cache.map(g => g).forEach((guild) => {
                try{
                    guild.commands.set(client.slashCommands_All)
                    .then(slashCommandsData => {
                        console.log(`${slashCommandsData.size} slashCommands ${`(With ${slashCommandsData.map(d => d.options).flat().length} Subcommands)`} Loaded for: ${`${guild.name}`}`); 
                    }).catch((e)=>console.log(e));
                }catch (e){
                    console.log(String(e).grey)
                }
            });
            client.guilds.cache.forEach(async g => {
                let db = await client.database.Settings.findOne({where: {guild_id: `${g.id}_${client.user.id}`}})
                if(db) {
                    if(db.get("restart") == "1") {
                        if(db.get("restart_channel") == "0") {}
                        else {
                            let c = g.channels.cache.get(db.get("restart_channel"))
                            if(c) {
                                c.send({content: "Bot redémaré avec succès !"})
                                await client.database.Settings.update({restart: "0"},{where: {guild_id: `${g.id}_${client.user.id}`}})
                                await client.database.Settings.update({restart_channel: "0"},{where: {guild_id: `${g.id}_${client.user.id}`}})
                                let version1 = fs.readFileSync("/home/pi/Desktop/projets/A NE PAS MONTRER/bot discord/Kira/config.json", {encoding: "utf-8"})
                                version1 = JSON.parse(version1)
                                await client.database.Bot.update({version: version1[0].version}, {where: {client: client.user.id}})
                            }
                        }
                    }
                    if(db.get("radio_ch") == "0") {}
                    else {
                        if(db.get("radio") == "0") {}
                        else {
                            let links = { nrj: "http://cdn.nrjaudio.fm/audio1/fr/30001/aac_64.mp3", skyrock: "http://www.skyrock.fm/stream.php/tunein16_128mp3.mp3", rapfr: "http://generationfm-underground.ice.infomaniak.ch/generationfm-underground-high.mp3", lofi: "http://stream.laut.fm/lofi", radio64: "http://stream.laut.fm/radio-64" }; 
                            let thislive = links[db.get("radio")]; 
                            await axios.post("http://localhost:8888/bots"/*"https://website.fuzar123456789.repl.co/bots"*/, {
                                token: db.get("token_radio"),
                                guild: g.id,
                                channel: db.get("radio_ch"),
                                url_musique: thislive
                            })
                        }
                    }
                }
            })
        }
        console.log(`${client.user.username} pret`)
    }
}