const Discord = require('discord.js');
const {bot} = require('../../structure/client');

module.exports = {
    name: "protection", 
    aliases: ["secur", "security", "protect", "protections"], 
    description: "Voir toutes les protections du bot sur le serveur", 
    usage: "-protection [on/off/max]", 
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     */
    run: async(client, message, args, lang, commandName) => {
        let pass = 'no';
        if(!client.config.bot.owners.includes(message.author.id)) {
            if(client.db["owner"].get(`owners`)?.includes(message.author.id)) pass = "oe";
            else if(client.db["perm"].get(`perm1_user_${message.guild.id}`)?.includes(message.author.id) && client.db["perm"].get(`perm_${commandName}_${message.guild.id}`) === "1") pass = 'oe'
            else if(client.db["perm"].get(`perm2_user_${message.guild.id}`)?.includes(message.author.id) && client.db["perm"].get(`perm_${commandName}_${message.guild.id}`) === "2") pass = 'oe'
            else if(client.db["perm"].get(`perm3_user_${message.guild.id}`)?.includes(message.author.id) && client.db["perm"].get(`perm_${commandName}_${message.guild.id}`) === "3") pass = 'oe'
            else if(client.db["perm"].get(`perm4_user_${message.guild.id}`)?.includes(message.author.id) && client.db["perm"].get(`perm_${commandName}_${message.guild.id}`) === "4") pass = 'oe'
            else if(client.db["perm"].get(`perm_${commandName}_${message.guild.id}`) === "public") pass = 'oe'
        } else pass = 'oe'
        if(pass === 'no') return;
        let color = await client.db["color"].get(`theme`); 
            if(color === null || color === undefined) color = "BLURPLE";
        if(!args.length){
            let antibot = client.db["protect"].get(`antibot_${message.guild.id}`);
            if(antibot === "on") antibot = "on";
            if(antibot === "off") antibot = "off";
            if(antibot === undefined || antibot === null) antibot = "off";
            if(antibot === "max") antibot = "max";
            let antilink = client.db["protect"].get(`antilink_${message.guild.id}`);
            if(antilink === "on") antilink = "on";
            if(antilink === "off") antibot = "off";
            if(antilink === undefined || antilink === null) antilink = "off";
            if(antilink === "max") antilink = "max";
            let antispam = client.db["protect"].get(`antispam_${message.guild.id}`);
            if(antispam === "on") antispam = "on";
            if(antispam === "off") antispam ="off";
            if(antispam === undefined || antispam === null) antispam = "off";
            if(antispam === "max") antispam = "max";
            let antichannel = client.db["protect"].get(`antichannel_${message.guild.id}`); 
            if(antichannel === "on") antichannel = "on";
            if(antichannel === "off") antichannel = "off";
            if(antichannel === undefined || antichannel === null) antichannel ="off";
            if(antichannel === "max") antichannel = "max";
            let antirole = client.db["protect"].get(`antirole_${message.guild.id}`);
            if(antirole === "on") antirole = "on";
            if(antirole === "off") antirole = "off";
            if(antirole === undefined || antirole === null) antirole ="off";
            if(antirole ==="max") antirole = "max";
            let antiweb = client.db["protect"].get(`antiweb_${message.guild.id}`);
            if(antiweb === "on") antiweb = "on";
            if(antiweb === "off") antiweb = "off";
            if(antiweb === undefined || antiweb === null) antiweb = "off";
            if(antiweb === "max") antiweb = "max";
            let antiguild = client.db["protect"].get(`antiguild_${message.guild.id}`);
            if(antiguild === "on") antiguild = "on";
            if(antiguild === "off") antiguild = "off";
            if(antiguild === undefined || antiguild === null) antiguild = "off";
            if(antiguild === "max") antiguild = "max";
            let antimassban = client.db["protect"].get(`massban_${message.guild.id}`);
            if(antimassban === "on") antimassban = "on";
            if(antimassban === "off") antimassban = "off";
            if(antimassban === undefined || antimassban === null) antimassban = "off";
            if(antimassban === "max") antimassban = "max";
            let antimasskick = client.db["protect"].get(`masskick_${message.guild.id}`);
            if(antimasskick === "on") antimasskick = "on";
            if(antimasskick === "off") antimasskick = "off";
            if(antimasskick === undefined || antimasskick === null) antimasskick = "off";
            if(antimasskick === "max") antimasskick = "max";
            let antinew = client.db["protect"].get(`newaccount_${message.guild.id}`);
            if(antinew === "on") antinew = "on";
            if(antinew === "off") antinew = "off";
            if(antinew === undefined || antinew === null) antinew = "off";
            let antitoken = client.db["protect"].get(`antitoken_${message.guild.id}`);
            if(antitoken === "on") antitoken ="on";
            if(antitoken === "off" || antitoken === null || antitoken === undefined) antitoken = "off";
            let antieditrole = client.db["protect"].get(`roleupdate_${message.guild.id}`);
            if(antieditrole === "on") antieditrole = "on";
            if(antieditrole === "off" || antieditrole === null || antieditrole === undefined) antieditrole = "off";
            if(antieditrole === "max") antieditrole = "max";
            let antithread = client.db["protect"].get(`thread_${message.guild.id}`); 
            if(antithread === null || antithread === undefined || antithread === "off") antithread = "off";
            if(antithread === "on") antithread = "on";
            if(antithread === "max") antithread = "max";
            let antimassmentino = client.db["protect"].get(`massmention_${message.guild.id}`); 
            if(antimassmentino === "on") antimassmentino = "on";
            if(antimassmentino === "off" || antimassmentino === null || antimassmentino === undefined) antimassmentino = "off";
            if(antimassmentino === "max") antimassmentino = "max";
            let antimute = client.db["protect"].get(`antimute_${message.guild.id}`);
            if(antimute === "on") antimute = "on";
            if(antimute === null || antimute === undefined || antimute === "off") antimute = "off";
            if(antimute === "max") antimute = "max";

            let embed = new Discord.MessageEmbed()
            .setTitle("Security")
            .setDescription(`**Antibot**: ${antibot}\n**Antilink**: ${antilink}\n**Antispam**: ${antispam}\n**Antichannel**: ${antichannel}\n**Antirole**: ${antirole}\n**Antieditrole**: ${antieditrole}\n**Antiwebhook**: ${antiweb}\n**Antiguildupdate**: ${antiguild}\n**Antimassban**: ${antimassban}\n**Antimasskick**: ${antimasskick}\n**Antinewaccount**: ${antinew}\n**Antitoken**: ${antitoken}\n**Antithread**: ${antithread}\n**Antimassmention**: ${antimassmentino}\n**Antivoicemute**: ${antimute}`)
            .setTimestamp()
            .setColor(color || "BLURPLE");

            message.channel.send({embeds: [embed]});
        }
        else if(args[0] === "on"){
            client.db["protect"].set(`antibot_${message.guild.id}`, "on").save();
            client.db["protect"].set(`antichannel_${message.guild.id}`, "on").save();
            client.db["protect"].set(`antirole_${message.guild.id}`, "on").save();
            client.db["protect"].set(`antilink_${message.guild.id}`, "on").save();
            client.db["protect"].set(`antispam_${message.guild.id}`, "on").save();
            client.db["protect"].set(`antiweb_${message.guild.id}`, "on").save();
            client.db["protect"].set(`massban_${message.guild.id}`, "on").save();
            client.db["protect"].set(`masskick_${message.guild.id}`, "on").save();
            client.db["protect"].set(`antiguild_${message.guild.id}`, "on").save();
            client.db["protect"].set(`newaccount_${message.guild.id}`, "on").save();
            client.db["protect"].set(`antitoken_${message.guild.id}`, "on").save();
            client.db["protect"].set(`roleupdate_${message.guild.id}`, "on").save();
            client.db["protect"].set(`thread_${message.guild.id}`, "on").save();
            client.db["protect"].set(`massmention_${message.guild.id}`, "on").save();
            client.db["protect"].set(`antimute_${message.guild.id}`, "on").save();

            message.channel.send(`${lang.antiraid.securon} \`on\``)
        }
        else if(args[0] === "off"){
            client.db["protect"].set(`antibot_${message.guild.id}`, "off").save();
            client.db["protect"].set(`antichannel_${message.guild.id}`, "off").save();
            client.db["protect"].set(`antirole_${message.guild.id}`, "off").save();
            client.db["protect"].set(`antilink_${message.guild.id}`, "off").save();
            client.db["protect"].set(`antispam_${message.guild.id}`, "off").save();
            client.db["protect"].set(`antiweb_${message.guild.id}`, "off").save();
            client.db["protect"].set(`massban_${message.guild.id}`, "off").save();
            client.db["protect"].set(`masskick_${message.guild.id}`, "off").save();
            client.db["protect"].set(`antiguild_${message.guild.id}`, "off").save();
            client.db["protect"].set(`newaccount_${message.guild.id}`, "off").save();
            client.db["protect"].set(`antitoken_${message.guild.id}`, "off").save();
            client.db["protect"].set(`roleupdate_${message.guild.id}`, "off").save();
            client.db["protect"].set(`thread_${message.guild.id}`, "off").save();
            client.db["protect"].set(`massmention_${message.guild.id}`, "off").save();
            client.db["protect"].set(`antimute_${message.guild.id}`, "off").save();

            message.channel.send(`${lang.antiraid.securon} \`off\``)
        }
        else if(args[0] === "max"){
            client.db["protect"].set(`antibot_${message.guild.id}`, "on").save();
            client.db["protect"].set(`antichannel_${message.guild.id}`, "max").save();
            client.db["protect"].set(`antirole_${message.guild.id}`, "max").save();
            client.db["protect"].set(`antilink_${message.guild.id}`, "max").save();
            client.db["protect"].set(`antispam_${message.guild.id}`, "max").save();
            client.db["protect"].set(`antiweb_${message.guild.id}`, "max").save();
            client.db["protect"].set(`massban_${message.guild.id}`, "max").save();
            client.db["protect"].set(`masskick_${message.guild.id}`, "max").save();
            client.db["protect"].set(`antiguild_${message.guild.id}`, "max").save();
            client.db["protect"].set(`newaccount_${message.guild.id}`, "on").save();
            client.db["protect"].set(`antitoken_${message.guild.id}`, "on").save();
            client.db["protect"].set(`roleupdate_${message.guild.id}`, "max").save();
            client.db["protect"].set(`thread_${message.guild.id}`, "max").save();
            client.db["protect"].set(`massmention_${message.guild.id}`, "max").save();
            client.db["protect"].set(`antimute_${message.guild.id}`, "max").save();

            message.channel.send(`${lang.antiraid.securon} \`max\``)
        }
    }
}