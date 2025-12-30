const {AudioPlayerStatus, createAudioResource, joinVoiceChannel} = require('@discordjs/voice')


async function Events(client, connection) {
    
}

async function Play(client, message, url, videos) {
    let is_it = false
    client.playlist.forEach(element => {
        if(element.guild == message.guild.id) is_it = true
    })
    if(is_it) {
        client.playlist.push({guild: message.guild.id,title: videos[0].title, id: videos[0].id, duree: videos[0].durationFormatted, url: url, url_ytb: `https://youtube.com/watch?v=${videos[0].id}`})
    }
    else {
        const resource = createAudioResource(url);
        client.player.play(resource);
        const connection = joinVoiceChannel({
            channelId: message.member.voice.channel.id,
            guildId: message.guild.id,
            adapterCreator: message.guild.voiceAdapterCreator,
        });
        //await entersState(client.player, AudioPlayerStatus.Playing, 5_000);

        const subscription = connection.subscribe(client.player);
        connection.on(AudioPlayerStatus.Playing, async(oldState, newState) => {
            console.log("playing")
            console.log(oldState)
            console.log(newState)
        })
        connection.on(AudioPlayerStatus.Idle, async(oldState, newState) => {
            console.log("idle")
            console.log(oldState)
            console.log(newState)
        })
        connection.on(AudioPlayerStatus.AutoPaused, async(oldState, newState) => {
            console.log("autopaused")
            console.log(oldState)
            console.log(newState)
        })
        connection.on(AudioPlayerStatus.Buffering, async(oldState, newState) => {
            console.log("buffering")
            console.log(oldState)
            console.log(newState)
        })
        connection.on(AudioPlayerStatus.Paused, async(oldState, newState) => {
            console.log("paused")
            console.log(oldState)
            console.log(newState)
        })
    }
}


module.exports.events = Events
module.exports.play = Play