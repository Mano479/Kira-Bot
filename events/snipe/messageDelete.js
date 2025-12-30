module.exports = {
    name: "messageDelete",
    run: async(client, message) => {
        let la_db_settings = await client.database.Settings.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            let la_db_permissions = await client.database.Permissions.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            if(la_db_settings == null) {
                await client.database.Settings.create({
                    guild_id: `${message.guild.id}_${client.user.id}`,
                    lang: "fr"
                })
                client.database.Settings.sync()
                la_db_settings = await client.database.Settings.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            }
            if(la_db_permissions == null) {
                await client.database.Permissions.create({
                    guild_id: `${message.guild.id}_${client.user.id}`
                })
                client.database.Permissions.sync()
                la_db_permissions = await client.database.Permissions.findOne({where: {guild_id: `${message.guild.id}_${client.user.id}`}})
            }
            let sniped = JSON.parse(la_db_settings.get("snipe"))
            let res = "["
            sniped.forEach(a => {
                if(a.channel == message.channel.id) {}
                else res += `{"channel": "${a.channel}", "message": "${a.message.replace(/\n/g, " ")}", "author": "${a.author.replace("\n", " ")}", "author_pic": "${a.author_pic}"},`
            })
            res += `{"channel": "${message.channel.id}", "message": "${message.content.replace(/\n/g, " ")}", "author": "${message.author.username.replace("\n", " ")}#${message.author.discriminator}", "author_pic": "${message.author.displayAvatarURL({dynamic: true})}"}]`
            la_db_settings.update({snipe: res},{where: {guild_id: `${message.guild.id}_${client.user.id}`}})
    }
}