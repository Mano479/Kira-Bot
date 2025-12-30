const Discord = require('discord.js');
const {bot} = require('../../structure/client');

module.exports = {
    name: "punish", 
    aliases: ["sanction", "punition"], 
    description: "Changer les punitions pour chacunes des protections du bot", 
    usage: "-punish <protection> <ban/kick/derank>",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {*} lang 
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
        if(!args.length) return message.channel.send(`${lang.antiraid.lengthpunish}`);

        if(args[0] === "antibot"){
            if(!args[1]) return message.channel.send(`${lang.antiraid.nopunish}`);

            if(args[1] === "ban"){
                if(client.db["punish"].get(`antibotpunish_${message.guild.id}`) === "ban") return message.channel.send(`${lang.antiraid.alreadyban}`);

                client.db["punish"].set(`antibotpunish_${message.guild.id}`, "ban").save();
                message.channel.send(`${lang.antiraid.ban}`); 
            }
            if(args[1] === "kick"){
                if(client.db["punish"].get(`antibotpunish_${message.guild.id}`) === "kick") return message.channel.send(`${lang.antiraid.alreadykick}`);

                client.db["punish"].set(`antibotpunish_${message.guild.id}`, "kick").save();
                message.channel.send(`${lang.antiraid.kick}`);
            }
            if(args[1] === "derank"){
                if(client.db["punish"].get(`antibotpunish_${message.guild.id}`) === "derank") return message.channel.send(`${lang.antiraid.alreadyderank}`);

                client.db["punish"].set(`antibotpunish_${message.guild.id}`, "derank").save();
                message.channel.send(`${lang.antiraid.derank}`);
            }
        }
        if(args[0] === "antichannel"){
            if(!args[1]) return message.channel.send(`${lang.antiraid.nopunish}`);

            if(args[1] === "ban"){
                if(client.db["punish"].get(`antichannelpunish_${message.guild.id}`) === "ban") return message.channel.send(`${lang.antiraid.alreadyban}`);

                client.db["punish"].set(`antichannelpunish_${message.guild.id}`, "ban").save();
                message.channel.send(`${lang.antiraid.ban}`); 
            }
            if(args[1] === "kick"){
                if(client.db["punish"].get(`antichannelpunish_${message.guild.id}`) === "kick") return message.channel.send(`${lang.antiraid.alreadykick}`);

                client.db["punish"].set(`antichannelpunish_${message.guild.id}`, "kick").save();
                message.channel.send(`${lang.antiraid.kick}`);
            }
            if(args[1] === "derank"){
                if(client.db["punish"].get(`antichannelpunish_${message.guild.id}`) === "derank") return message.channel.send(`${lang.antiraid.alreadyderank}`);

                client.db["punish"].set(`antichannelpunish_${message.guild.id}`, "derank").save();
                message.channel.send(`${lang.antiraid.derank}`);
            }
        }
        if(args[0] === "antiguildupdate"){
            if(!args[1]) return message.channel.send(`${lang.antiraid.nopunish}`);

            if(args[1] === "ban"){
                if(client.db["punish"].get(`antiguildpunish_${message.guild.id}`) === "ban") return message.channel.send(`${lang.antiraid.alreadyban}`);

                client.db["punish"].set(`antiguildpunish_${message.guild.id}`, "ban").save();
                message.channel.send(`${lang.antiraid.ban}`); 
            }
            if(args[1] === "kick"){
                if(client.db["punish"].get(`antiguildpunish_${message.guild.id}`) === "kick") return message.channel.send(`${lang.antiraid.alreadykick}`);

                client.db["punish"].set(`antiguildpunish_${message.guild.id}`, "kick").save();
                message.channel.send(`${lang.antiraid.kick}`);
            }
            if(args[1] === "derank"){
                if(client.db["punish"].get(`antiguildpunish_${message.guild.id}`) === "derank") return message.channel.send(`${lang.antiraid.alreadyderank}`);

                client.db["punish"].set(`antiguildpunish_${message.guild.id}`, "derank").save();
                message.channel.send(`${lang.antiraid.derank}`);
            }
        }
        if(args[0] === "antilink"){
            if(!args[1]) return message.channel.send(`${lang.antiraid.nopunish}`);

            if(args[1] === "ban"){
                if(client.db["punish"].get(`antilinkpunish_${message.guild.id}`) === "ban") return message.channel.send(`${lang.antiraid.alreadyban}`);

                client.db["punish"].set(`antilinkpunish_${message.guild.id}`, "ban").save();
                message.channel.send(`${lang.antiraid.ban}`); 
            }
            if(args[1] === "kick"){
                if(client.db["punish"].get(`antilinkpunish_${message.guild.id}`) === "kick") return message.channel.send(`${lang.antiraid.alreadykick}`);

                client.db["punish"].set(`antilinkpunish_${message.guild.id}`, "kick").save();
                message.channel.send(`${lang.antiraid.kick}`);
            }
            if(args[1] === "derank"){
                if(client.db["punish"].get(`antilinkpunish_${message.guild.id}`) === "derank") return message.channel.send(`${lang.antiraid.alreadyderank}`);

                client.db["punish"].set(`antilinkpunish_${message.guild.id}`, "derank").save();
                message.channel.send(`${lang.antiraid.derank}`);
            }
        }
        if(args[0] === "antimassban"){
            if(!args[1]) return message.channel.send(`${lang.antiraid.nopunish}`);

            if(args[1] === "ban"){
                if(client.db["punish"].get(`massbanpunish_${message.guild.id}`) === "ban") return message.channel.send(`${lang.antiraid.alreadyban}`);

                client.db["punish"].set(`massbanpunish_${message.guild.id}`, "ban").save();
                message.channel.send(`${lang.antiraid.ban}`); 
            }
            if(args[1] === "kick"){
                if(client.db["punish"].get(`massbanpunish_${message.guild.id}`) === "kick") return message.channel.send(`${lang.antiraid.alreadykick}`);

                client.db["punish"].set(`massbanpunish_${message.guild.id}`, "kick").save();
                message.channel.send(`${lang.antiraid.kick}`);
            }
            if(args[1] === "derank"){
                if(client.db["punish"].get(`massbanpunish_${message.guild.id}`) === "derank") return message.channel.send(`${lang.antiraid.alreadyderank}`);

                client.db["punish"].set(`massbanpunish_${message.guild.id}`, "derank").save();
                message.channel.send(`${lang.antiraid.derank}`);
            }
        }
        if(args[0] === "antimasskick"){
            if(!args[1]) return message.channel.send(`${lang.antiraid.nopunish}`);

            if(args[1] === "ban"){
                if(client.db["punish"].get(`masskickpunish_${message.guild.id}`) === "ban") return message.channel.send(`${lang.antiraid.alreadyban}`);

                client.db["punish"].set(`masskickpunish_${message.guild.id}`, "ban").save();
                message.channel.send(`${lang.antiraid.ban}`); 
            }
            if(args[1] === "kick"){
                if(client.db["punish"].get(`masskickpunish_${message.guild.id}`) === "kick") return message.channel.send(`${lang.antiraid.alreadykick}`);

                client.db["punish"].set(`masskickpunish_${message.guild.id}`, "kick").save();
                message.channel.send(`${lang.antiraid.kick}`);
            }
            if(args[1] === "derank"){
                if(client.db["punish"].get(`masskickpunish_${message.guild.id}`) === "derank") return message.channel.send(`${lang.antiraid.alreadyderank}`);

                client.db["punish"].set(`masskickpunish_${message.guild.id}`, "derank").save();
                message.channel.send(`${lang.antiraid.derank}`);
            }
        }
        if(args[0] === "antinewaccount"){
            if(!args[1]) return message.channel.send(`${lang.antiraid.nopunish}`);

            if(args[1] === "ban"){
                if(client.db["punish"].get(`antiacpunish_${message.guild.id}`) === "ban") return message.channel.send(`${lang.antiraid.alreadyban}`);

                client.db["punish"].set(`antiacpunish_${message.guild.id}`, "ban").save();
                message.channel.send(`${lang.antiraid.ban}`); 
            }
            if(args[1] === "kick"){
                if(client.db["punish"].get(`antiacpunish_${message.guild.id}`) === "kick") return message.channel.send(`${lang.antiraid.alreadykick}`);

                client.db["punish"].set(`antiacpunish_${message.guild.id}`, "kick").save();
                message.channel.send(`${lang.antiraid.kick}`);
            }
            if(args[1] === "derank"){
                if(client.db["punish"].get(`antiacpunish_${message.guild.id}`) === "derank") return message.channel.send(`${lang.antiraid.alreadyderank}`);

                client.db["punish"].set(`antiacpunish_${message.guild.id}`, "derank").save();
                message.channel.send(`${lang.antiraid.derank}`);
            }
        }
        if(args[0] === "antirole"){
            if(!args[1]) return message.channel.send(`${lang.antiraid.nopunish}`);

            if(args[1] === "ban"){
                if(client.db["punish"].get(`antirolepunish_${message.guild.id}`) === "ban") return message.channel.send(`${lang.antiraid.alreadyban}`);

                client.db["punish"].set(`antirolepunish_${message.guild.id}`, "ban").save();
                message.channel.send(`${lang.antiraid.ban}`); 
            }
            if(args[1] === "kick"){
                if(client.db["punish"].get(`antirolepunish_${message.guild.id}`) === "kick") return message.channel.send(`${lang.antiraid.alreadykick}`);

                client.db["punish"].set(`antirolepunish_${message.guild.id}`, "kick").save();
                message.channel.send(`${lang.antiraid.kick}`);
            }
            if(args[1] === "derank"){
                if(client.db["punish"].get(`antirolepunish_${message.guild.id}`) === "derank") return message.channel.send(`${lang.antiraid.alreadyderank}`);

                client.db["punish"].set(`antirolepunish_${message.guild.id}`, "derank").save();
                message.channel.send(`${lang.antiraid.derank}`);
            }
        }
        if(args[0] === "antispam"){
            if(!args[1]) return message.channel.send(`${lang.antiraid.nopunish}`);

            if(args[1] === "ban"){
                if(client.db["punish"].get(`antispampunish_${message.guild.id}`) === "ban") return message.channel.send(`${lang.antiraid.alreadyban}`);

                client.db["punish"].set(`antispampunish_${message.guild.id}`, "ban").save();
                message.channel.send(`${lang.antiraid.ban}`); 
            }
            if(args[1] === "kick"){
                if(client.db["punish"].get(`antispampunish_${message.guild.id}`) === "kick") return message.channel.send(`${lang.antiraid.alreadykick}`);

                client.db["punish"].set(`antispampunish_${message.guild.id}`, "kick").save();
                message.channel.send(`${lang.antiraid.kick}`);
            }
            if(args[1] === "derank"){
                if(client.db["punish"].get(`antispampunish_${message.guild.id}`) === "derank") return message.channel.send(`${lang.antiraid.alreadyderank}`);

                client.db["punish"].set(`antispampunish_${message.guild.id}`, "derank").save();
                message.channel.send(`${lang.antiraid.derank}`);
            }
        }
        if(args[0] === "antitoken"){
            if(!args[1]) return message.channel.send(`${lang.antiraid.nopunish}`);

            if(args[1] === "ban"){
                if(client.db["punish"].get(`antitokenpunish_${message.guild.id}`) === "ban") return message.channel.send(`${lang.antiraid.alreadyban}`);

                client.db["punish"].set(`antitokenpunish_${message.guild.id}`, "ban").save();
                message.channel.send(`${lang.antiraid.ban}`); 
            }
            if(args[1] === "kick"){
                if(client.db["punish"].get(`antitokenpunish_${message.guild.id}`) === "kick") return message.channel.send(`${lang.antiraid.alreadykick}`);

                client.db["punish"].set(`antitokenpunish_${message.guild.id}`, "kick").save();
                message.channel.send(`${lang.antiraid.kick}`);
            }
            if(args[1] === "derank"){
                if(client.db["punish"].get(`antitokenpunish_${message.guild.id}`) === "derank") return message.channel.send(`${lang.antiraid.alreadyderank}`);

                client.db["punish"].set(`antitokenpunish_${message.guild.id}`, "derank").save();
                message.channel.send(`${lang.antiraid.derank}`);
            }
        }
        if(args[0] === "antiwebhook"){
            if(!args[1]) return message.channel.send(`${lang.antiraid.nopunish}`);

            if(args[1] === "ban"){
                if(client.db["punish"].get(`antiwebpunish_${message.guild.id}`) === "ban") return message.channel.send(`${lang.antiraid.alreadyban}`);

                client.db["punish"].set(`antiwebpunish_${message.guild.id}`, "ban").save();
                message.channel.send(`${lang.antiraid.ban}`); 
            }
            if(args[1] === "kick"){
                if(client.db["punish"].get(`antiwebpunish_${message.guild.id}`) === "kick") return message.channel.send(`${lang.antiraid.alreadykick}`);

                client.db["punish"].set(`antiwebpunish_${message.guild.id}`, "kick").save();
                message.channel.send(`${lang.antiraid.kick}`);
            }
            if(args[1] === "derank"){
                if(client.db["punish"].get(`antiwebpunish_${message.guild.id}`) === "derank") return message.channel.send(`${lang.antiraid.alreadyderank}`);

                client.db["punish"].set(`antiwebpunish_${message.guild.id}`, "derank").save();
                message.channel.send(`${lang.antiraid.derank}`);
            }
        }
        if(args[0] === "antieditrole"){
            if(!args[1]) return message.channel.send(`${lang.antiraid.nopunish}`);

            if(args[1] === "ban"){
                if(client.db["punish"].get(`antiroleupdatepunish_${message.guild.id}`) === "ban") return message.channel.send(`${lang.antiraid.alreadyban}`);

                client.db["punish"].set(`antiroleupdatepunish_${message.guild.id}`, "ban").save();
                message.channel.send(`${lang.antiraid.ban}`); 
            }
            if(args[1] === "kick"){
                if(client.db["punish"].get(`antiroleupdatepunish_${message.guild.id}`) === "kick") return message.channel.send(`${lang.antiraid.alreadykick}`);

                client.db["punish"].set(`antiroleupdatepunish_${message.guild.id}`, "kick").save();
                message.channel.send(`${lang.antiraid.kick}`);
            }
            if(args[1] === "derank"){
                if(client.db["punish"].get(`antiroleupdatepunish_${message.guild.id}`) === "derank") return message.channel.send(`${lang.antiraid.alreadyderank}`);

                client.db["punish"].set(`antiroleupdatepunish_${message.guild.id}`, "derank").save();
                message.channel.send(`${lang.antiraid.derank}`);
            }
        }

        if(args[0] === "antithread"){
            if(!args[1]) return message.channel.send(`${lang.antiraid.nopunish}`);

            if(args[1] === "ban"){
                if(client.db["punish"].get(`antithreadpunish_${message.guild.id}`) === "ban") return message.channel.send(`${lang.antiraid.alreadyban}`);

                client.db["punish"].set(`antithreadpunish_${message.guild.id}`, "ban").save();
                message.channel.send(`${lang.antiraid.ban}`); 
            }
            if(args[1] === "kick"){
                if(client.db["punish"].get(`antithreadpunish_${message.guild.id}`) === "kick") return message.channel.send(`${lang.antiraid.alreadykick}`);

                client.db["punish"].set(`antithreadpunish_${message.guild.id}`, "kick").save();
                message.channel.send(`${lang.antiraid.kick}`);
            }
            if(args[1] === "derank"){
                if(client.db["punish"].get(`antithreadpunish_${message.guild.id}`) === "derank") return message.channel.send(`${lang.antiraid.alreadyderank}`);

                client.db["punish"].set(`antithreadpunish_${message.guild.id}`, "derank").save();
                message.channel.send(`${lang.antiraid.derank}`);
            }
        }

        if(args[0] === "antimassmention"){
            if(!args[1]) return message.channel.send(`${lang.antiraid.nopunish}`);

            if(args[1] === "ban"){
                if(client.db["punish"].get(`antimentionpunish_${message.guild.id}`) === "ban") return message.channel.send(`${lang.antiraid.alreadyban}`);

                client.db["punish"].set(`antimentionpunish_${message.guild.id}`, "ban").save();
                message.channel.send(`${lang.antiraid.ban}`); 
            }
            if(args[1] === "kick"){
                if(client.db["punish"].get(`antimentionpunish_${message.guild.id}`) === "kick") return message.channel.send(`${lang.antiraid.alreadykick}`);

                client.db["punish"].set(`antimentionpunish_${message.guild.id}`, "kick").save();
                message.channel.send(`${lang.antiraid.kick}`);
            }
            if(args[1] === "derank"){
                if(client.db["punish"].get(`antimentionpunish_${message.guild.id}`) === "derank") return message.channel.send(`${lang.antiraid.alreadyderank}`);

                client.db["punish"].set(`antimentionpunish_${message.guild.id}`, "derank").save();
                message.channel.send(`${lang.antiraid.derank}`);
            }
        }

        if(args[0] === "antivoicemute"){
            if(!args[1]) return message.channel.send(`${lang.antiraid.nopunish}`);

            if(args[1] === "ban"){
                if(client.db["punish"].get(`antimutepunish_${message.guild.id}`) === "ban") return message.channel.send(`${lang.antiraid.alreadyban}`);

                client.db["punish"].set(`antimutepunish_${message.guild.id}`, "ban").save();
                message.channel.send(`${lang.antiraid.ban}`); 
            }
            if(args[1] === "kick"){
                if(client.db["punish"].get(`antimutepunish_${message.guild.id}`) === "kick") return message.channel.send(`${lang.antiraid.alreadykick}`);

                client.db["punish"].set(`antimutepunish_${message.guild.id}`, "kick").save();
                message.channel.send(`${lang.antiraid.kick}`);
            }
            if(args[1] === "derank"){
                if(client.db["punish"].get(`antimutepunish_${message.guild.id}`) === "derank") return message.channel.send(`${lang.antiraid.alreadyderank}`);

                client.db["punish"].set(`antimutepunish_${message.guild.id}`, "derank").save();
                message.channel.send(`${lang.antiraid.derank}`);
            }
        }
    } 
}