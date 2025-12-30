module.exports = {
    bot:{
        token: "TOKEN",
        pefix: "+",
        owners: ["id"]
    },
    database: {
        name: "db_name", 
        password: "db_passwd"
    },
    loadSlashsGlobal: false,
    maxVol: 100,
    discordPlayer: {
        ytdlOptions: {
            quality: 'highestaudio',
            highWaterMark: 1 << 25
        }
    },
    version: "0.2"
}
