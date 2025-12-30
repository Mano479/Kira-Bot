const Discord = require('discord.js')
const axios = require('axios')

async function Radio(client, guild, token) {
    let db = await client.database.Settings.findOne({where: {guild_id: `${guild.id}_${client.user.id}`}})
    if(db) {
        if(db.get("radio_ch") == "0") {}
        else {
            if(db.get("radio") == "0") {}
            else {
                let links = { nrj: "http://cdn.nrjaudio.fm/audio1/fr/30001/aac_64.mp3", skyrock: "http://www.skyrock.fm/stream.php/tunein16_128mp3.mp3", rapfr: "http://generationfm-underground.ice.infomaniak.ch/generationfm-underground-high.mp3", lofi: "http://stream.laut.fm/lofi", radio64: "http://stream.laut.fm/radio-64" }; 
                let thislive = links[db.get("radio")]; 
                await axios.post("http://localhost:8888/bots"/*"https://website.fuzar123456789.repl.co/bots"*/, {
                    token: token,
                    guild: guild.id,
                    channel: db.get("radio_ch"),
                    url_musique: thislive
                })
            }
        }
    }
}

module.exports.radio = Radio