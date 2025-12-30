const { Client } = require('discord.js');

class bot extends Client {
    constructor(options = {
        partials: [Discord.Partials.Channel],
        intents: [Discord.GatewayIntentBits.DirectMessageReactions, Discord.GatewayIntentBits.DirectMessageTyping, Discord.GatewayIntentBits.DirectMessages,Discord.GatewayIntentBits.MessageContent, Discord.GatewayIntentBits.Guilds, Discord.GatewayIntentBits.GuildBans, Discord.GatewayIntentBits.GuildEmojisAndStickers, Discord.GatewayIntentBits.GuildIntegrations, Discord.GatewayIntentBits.GuildInvites, Discord.GatewayIntentBits.GuildMembers, Discord.GatewayIntentBits.GuildMessages, Discord.GatewayIntentBits.GuildMessageReactions, Discord.GatewayIntentBits.GuildMessageTyping, Discord.GatewayIntentBits.GuildPresences, Discord.GatewayIntentBits.GuildScheduledEvents, Discord.GatewayIntentBits.GuildVoiceStates, Discord.GatewayIntentBits.GuildWebhooks],
    }) {
        super(options);
        const fs = require('fs');
        const {readFile} = require('fs/promises')
        const Discord = require('discord.js');
        const { Client } = require('discord.js');
        const { Database, Table } = require('luma-db-v2');
        const Sequelize = require('sequelize');
        const config = require("../../config");
        const colors = require('colors');
        const readline = require('readline')
        const {createAudioPlayer} = require("@discordjs/voice")
        const GiveawayManager = require('../../util/giveaway')
        const AnniversaireManager = require('../../util/anniversaire')
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        })
        let read_line = 0
        const db = require('quick.db'); 
        this.config = config;
        this.database = {}

        this.bdd = db; 
        this.commands = new Discord.Collection(); 
        this.events = new Discord.Collection();
        this.aliases = new Discord.Collection();
        this.slashCommands = new Discord.Collection()
        this.cooldowns = new Discord.Collection()
        this.slashCommands_All = []
        
        
        initCommands(this); 
        initEvents(this);
        slashCommand(this)
        this.setMaxListeners(15);

        let res_color = '['
        let res_ephemeral = "["
        let my_owner = "["
        let owners = options.owners || config.bot.owners
        /*config.bot.*/owners.forEach(o => my_owner += `"${o}",`)
        if(my_owner.charAt(my_owner.length - 1) == ",") my_owner = my_owner.slice(0, -1)
        my_owner += "]"
        console.log(my_owner)
        this.commands.forEach(cmd => {
            res_color += `{"name": "${cmd.name}", "value": "BLUE"},`
            res_ephemeral += `{"name": "${cmd.name}", "value": false},`
        })
        res_color = res_color.slice(0, -1)
        res_ephemeral = res_ephemeral.slice(0, -1)
        res_color += "]"
        res_ephemeral += "]"
        
        let perm_1_default = "["
        let perm_2_default = "["
        let perm_3_default = "["
        let perm_4_default = "["
        let perm_5_default = "["
        let perm_gw_default = "["
        let perm_ban_default = "["
        let perm_kick_default = "["
        let perm_owner_default = "["
        let perm_buyer_default = "["

        this.commands.forEach(cmd => {
            if(cmd.default_perm == "1") perm_1_default += `"${cmd.name}",`
            if(cmd.default_perm == "2") perm_2_default += `"${cmd.name}",`
            if(cmd.default_perm == "3") perm_3_default += `"${cmd.name}",`
            if(cmd.default_perm == "4") perm_4_default += `"${cmd.name}",`
            if(cmd.default_perm == "5") perm_5_default += `"${cmd.name}",`
            if(cmd.default_perm == "gw") perm_gw_default += `"${cmd.name}",`
            if(cmd.default_perm == "ban") perm_ban_default += `"${cmd.name}",`
            if(cmd.default_perm == "kick") perm_kick_default += `"${cmd.name}",`
            if(cmd.default_perm == "owner") perm_owner_default += `"${cmd.name}",`
            if(cmd.default_perm == "buyer") perm_buyer_default += `"${cmd.name}",`
        })

        if(perm_1_default.charAt(perm_1_default.length - 1) == ",") perm_1_default = perm_1_default.slice(0, -1)
        if(perm_2_default.charAt(perm_2_default.length - 1) == ",") perm_2_default = perm_2_default.slice(0, -1)
        if(perm_3_default.charAt(perm_3_default.length - 1) == ",") perm_3_default = perm_3_default.slice(0, -1)
        if(perm_4_default.charAt(perm_4_default.length - 1) == ",") perm_4_default = perm_4_default.slice(0, -1)
        if(perm_5_default.charAt(perm_5_default.length - 1) == ",") perm_5_default = perm_5_default.slice(0, -1)
        if(perm_gw_default.charAt(perm_gw_default.length - 1) == ",") perm_gw_default = perm_gw_default.slice(0, -1)
        if(perm_kick_default.charAt(perm_kick_default.length - 1) == ",") perm_kick_default = perm_kick_default.slice(0, -1)
        if(perm_ban_default.charAt(perm_ban_default.length - 1) == ",") perm_ban_default = perm_ban_default.slice(0, -1)
        if(perm_owner_default.charAt(perm_owner_default.length - 1) == ",") perm_owner_default = perm_owner_default.slice(0, -1)
        if(perm_buyer_default.charAt(perm_buyer_default.length - 1) == ",") perm_buyer_default = perm_buyer_default.slice(0, -1)

        perm_1_default += "]"
        perm_2_default += "]"
        perm_3_default += "]"
        perm_4_default += "]"
        perm_5_default += "]"
        perm_gw_default += "]"
        perm_kick_default += "]"
        perm_ban_default += "]"
        perm_owner_default += "]"
        perm_buyer_default += "]"
        
        let version = fs.readFileSync("/root/kira_mgl/config.json", {encoding: "utf-8"})
        version = JSON.parse(version)

        
        const sequelize = new Sequelize('user', 'name', 'passwd', {
            host: 'localhost',
            dialect: 'mysql',
            logging: false,
            /*dialectOptions: {
                socketPath: "/var/run/mysqld/mysqld.sock"
            },*/
        });
        async function run(client, nxt) {
            console.log(client.id)
            try {
            await sequelize.authenticate();
            if(nxt == 1) sequelize.drop()
            console.log('Connection has been established successfully.');
            

            const Voice = sequelize.define("voice", {
                guild_id: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false
                },
                users: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[]"
                },
            })
            const AutoRole = sequelize.define("autorole", {
                id_guild: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false
                },
                autrole: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: ""
                },
            })

            const Users = sequelize.define("users", {
                name: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: true,
                    defaultValue: "[]"
                },
                pdp: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[]"
                },
                sport: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[]"
                },
                guild_id: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: `aucune_${options.client_id}`
                },
                prevname: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[]"
                }
            })
            const Invites = sequelize.define("invites", {
                invite: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: true,
                    defaultValue: "[]"
                },
                id_guild: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false
                },
                inviter: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[]"
                },
                joinch: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: "0"
                },
                join: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: "0"
                },
                joinmsg: {
                    type: Sequelize.DataTypes.TEXT,
                },
                msgbvndm: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "0"
                },
                invites_fake: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[]"
                },
                invites_total: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[]"
                },
                invites_normal: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[]"
                },
                invites_leave: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[]"
                },
                invites_bonus: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[]"
                },
                leavech: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: "0"
                },
                leave: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: "0"
                },
                leavemsg: {
                    type: Sequelize.DataTypes.TEXT,
                },
            })

            const Giveaways = sequelize.define("giveaways", {
                channel_id: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false
                },
                winnerCount: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: "1"
                },
                role: {
                    type: Sequelize.DataTypes.STRING,
                },
                winner: {
                    type: Sequelize.DataTypes.STRING,
                },
                time: {
                    type: Sequelize.DataTypes.STRING,
                },
                status: {
                    type: Sequelize.DataTypes.STRING,
                    defaultValue: "0",
                    allowNull: false
                },
                hostedBy: {
                    type: Sequelize.DataTypes.STRING,
                },
                voc: {
                    type: Sequelize.DataTypes.STRING,
                },
                users: {
                    type: Sequelize.DataTypes.TEXT,
                },
                guild_id: {
                    type: Sequelize.DataTypes.STRING,
                },
                message_id: {
                    type: Sequelize.DataTypes.STRING
                },
                prize: {
                    type: Sequelize.DataTypes.TEXT
                },
                ended: {
                    type: Sequelize.DataTypes.STRING,
                },
                emoji: {
                    type: Sequelize.DataTypes.TEXT
                },
                role_blacklist: {
                    type: Sequelize.DataTypes.TEXT
                },
                user_blacklist: {
                    type: Sequelize.DataTypes.TEXT
                },
                server:{
                    type: Sequelize.DataTypes.TEXT
                },
                invitation_required: {
                    type: Sequelize.DataTypes.TEXT
                }

            })

            const Soutien = sequelize.define("soutien", {
                guild_id: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                },
                msgsoutien: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "off"
                },
                rolesoutien: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: "off"
                },
                soutien: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "off"
                },
            })

            const Logs = sequelize.define("logs", {
                guild_id: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                },
                modlogs: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: true,
                },
                rolelogs: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: true,
                },
                voicelogs: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: true,
                },
                msglogs: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: true,
                },
                raidlogs: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: true,
                },
                channellogs: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: true,
                },
                ticketlogs: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: true,
                }
            })

            const Ticket = sequelize.define("ticket", {
                guild_id: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: `aucune_${options.client_id}`
                },
                namebuttonticket: {
                    type: Sequelize.DataTypes.TEXT,
                },
                msgbvnticket: {
                    type: Sequelize.DataTypes.TEXT
                },
                categticket: {
                    type: Sequelize.DataTypes.TEXT
                }
            })

            const Anniversaire = sequelize.define("anniversaire", {
                guild_id: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: `aucune_${options.client_id}`
                },
                all_aniv: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[]"
                },
                aniv_check: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[]"
                }
            })

            const Permissions = sequelize.define("permissions", {
                guild_id: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                },
                perm1: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[{\"roles\": [], \"users\": []}]"
                },
                perm1_cmd: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: perm_1_default//"[\"ping\", \"avatar\", \"banner\", \"calcul\", \"google\", \"ping\", \"serverinfo\", \"uptime\", \"userinfo\", \"vocal\", \"youtube\"]"
                },
                perm2: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[{\"roles\": [], \"users\": []}]"
                },
                perm2_cmd: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: perm_2_default//"[]"
                },
                perm3: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[{\"roles\": [], \"users\": []}]"
                },
                perm3_cmd: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: perm_3_default//"[]"
                },
                perm4: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[{\"roles\": [], \"users\": []}]"
                },
                perm4_cmd: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: perm_4_default//"[]"
                },
                perm5: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[{\"roles\": [], \"users\": []}]"
                },
                perm5_cmd: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: perm_5_default//"[\"permission\",\"color\", \"ephemeral\", \"setperm\"]"
                },
                permGw: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[{\"roles\": [], \"users\": []}]"
                },
                permGw_cmd: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: perm_gw_default//"[]"
                },
                permBan: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[{\"roles\": [], \"users\": []}]"
                },
                permBan_cmd: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: perm_ban_default//"[]"
                },
                permKick: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[{\"roles\": [], \"users\": []}]"
                },
                permKick_cmd: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: perm_kick_default//"[]"
                },
                permOwner_cmd: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: perm_owner_default//"[]"
                },
                permOwner: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[{\"roles\": [], \"users\": []}]"//"[]"
                },
                permBuyer_cmd: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: perm_buyer_default//"[]"
                },
                wl: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[{\"roles\": [], \"users\": []}]"
                }
            }, {});

            const Bot = sequelize.define('bot', {
                client: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                },
                version: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: version[0].version
                }
            })

            const Settings = sequelize.define('my_settings', {
                prefix: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: "+"
                },
                guild_id: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                },
                lang: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: "fr"
                },
                color: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: res_color
                },
                ephemerals: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: res_ephemeral
                },
                owner: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[]"
                },
                buyer: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: options.owners[0]
                },
                snipe: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[]"
                },
                snipe_settings: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "[{\"link\": \"yes\", \"pic\": \"yes\", \"user\": \"non\"}]"
                },
                anniv_channel: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: "0"
                },
                radio: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: "0"
                },
                radio_ch: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: "0"
                },
                token_radio: {
                    type: Sequelize.DataTypes.TEXT,
                    allowNull: false,
                    defaultValue: "0"
                },
                restart: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: "0"
                },
                restart_channel: {
                    type: Sequelize.DataTypes.STRING,
                    allowNull: false,
                    defaultValue: "0"
                }
            }, {});

            if(nxt == 1) sequelize.sync({force: true}) // A ENLEVER (LE "//") POUR FORCER LA RECONSTRUCTION DE LA DB MAIS ENLEVER LA LIGNE DESSOUS ET ENELVER "//" DE squelize.drop() PUIS PING KIRA PUIS STOP LE TERMINAL RE FAIRE COMME AVANT ET RELANCER LE BOT
            else sequelize.sync()
            client.database.Settings = Settings
            client.database.Bot = Bot
            client.database.Permissions = Permissions
            client.database.Anniversaire = Anniversaire
            client.database.Ticket = Ticket
            client.database.Logs = Logs
            client.database.Soutien = Soutien
            client.database.Giveaways = Giveaways
            client.database.Invites = Invites
            client.database.Users = Users
            client.database.Voice = Voice
            client.database.AutoRole = AutoRole
            let cc = await Settings.findAll()
            console.log(cc)
        } catch (error) {
            console.error('Unable to connect to the database:', error);
          }
        }
        console.log("0: Lancer normal\n1: Lancer pr re créé la db")
        if(process.argv[2] == "1") run(this, 1)
        else run(this, 0)

        //this.levels = Levels;
        setInterval(async() => {
            let gw = await this.database.Giveaways.findAll()
            gw.forEach(giv => {
                GiveawayManager.end(this, false, {data: giv.dataValues})
            })
            AnniversaireManager.run(this)


        }, 5_000)
        this.login(options.token); 
        const { Lyrics } = require("@discord-player/extractor");
        const { Player } = require('discord-player');
        this.lyrics = Lyrics.init("https://genius.codes");
        this.playlist = []
        this.player = createAudioPlayer();
        global.player = new Player(this, config.discordPlayer)
        
        //functions
        async function initCommands(client) {
            console.log(`[Handler] - Chargement des commandes...`.green);  
            const subFolders = fs.readdirSync('./commands')
            for (const category of subFolders) {
                const commandsFiles = fs.readdirSync(`./commands/${category}`).filter(file => file.endsWith('.js'))
                for (const commandFile of commandsFiles) {
                    const command = require(`../../commands/${category}/${commandFile}`)
                    client.commands.set(command.name, command)
                    if (command.aliases && command.aliases.length > 0) {
                        command.aliases.forEach(alias => client.aliases.set(alias, command))
                    }
                }
            }
        }
    
        async function initEvents(client) {
            const subFolders = fs.readdirSync(`./events`)
            for (const category of subFolders) {
                const eventsFiles = fs.readdirSync(`./events/${category}`).filter(file => file.endsWith(".js"))
                for (const eventFile of eventsFiles) {
                    const event = require(`../../events/${category}/${eventFile}`)
                    if (event.once) {
                        client.once(event.name, (...args) => event.run(client, ...args))
                    } else {
                        client.on(event.name, (...args) => event.run(client, ...args))
                    }
                    client.events.set(event.name, event)
                    if (category === 'anticrash') process.on(event.name, (...args) => event.run(client, ...args))
                }
            }
        }
        async function slashCommand(client) {
            const subFolders = fs.readdirSync('./slashCommands')
            for (const category of subFolders) {
                const commandsFiles = fs.readdirSync(`./slashCommands/${category}`).filter(file => file.endsWith('.js'))
                for (const commandFile of commandsFiles) {
                    const command = require(`../../slashCommands/${category}/${commandFile}`)
                    client.slashCommands.set(command.name.toLowerCase(), command)
                    
                    let Command = new Discord.SlashCommandBuilder()
                    .setName(command.name)
                    .setDescription(command.description)
    
                    if(command.options && command.options.length > 0) {
                        for(const option of command.options) {
                            if(option.User && option.User.name && option.User.description){
                                Command.addUserOption((op) =>
                                    op.setName(String(option.User.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.User.description).setRequired(option.User.required)
                                )
                            } else if(option.Integer && option.Integer.name && option.Integer.description){
                                Command.addIntegerOption((op) =>
                                    op.setName(String(option.Integer.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.Integer.description).setRequired(option.Integer.required)
                                )
                            } else if(option.String && option.String.name && option.String.description){
                                Command.addStringOption((op) =>
                                    op.setName(String(option.String.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.String.description).setRequired(option.String.required)
                                )
                            } else if(option.Channel && option.Channel.name && option.Channel.description){
                                Command.addChannelOption((op) =>
                                    op.setName(String(option.Channel.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.Channel.description).setRequired(option.Channel.required)
                                )
                            } else if(option.Role && option.Role.name && option.Role.description){
                                Command.addRoleOption((op) =>
                                    op.setName(String(option.Role.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.Role.description).setRequired(option.Role.required)
                                )
                            } else if(option.StringChoices && option.StringChoices.name && option.StringChoices.description && option.StringChoices.choices /*&& option.StringChoices.choices.length > 0*/){
                                console.log(JSON.parse(option.StringChoices.choices))
                                let json = option.StringChoices.choices
                                Command.addStringOption((op) =>
                                    op.setName(String(option.StringChoices.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.StringChoices.description).setRequired(option.StringChoices.required)
                                    .addChoices(JSON.parse(option.StringChoices.choices).forEach(element => {return {name: element.name, value: element.name}}))//option.StringChoices.choices.map(c=> [String(c[0]).replace(/\s+/g, '_').toLowerCase(),String(c[1])] )),
                                )
                            } else if(option.IntChoices && option.IntChoices.name && option.IntChoices.description && option.IntChoices.choices && option.IntChoices.choices.length > 0){
                                Command.addStringOption((op) =>
                                    op.setName(String(option.IntChoices.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.IntChoices.description).setRequired(option.IntChoices.required)
                                    .addChoices(option.IntChoices.choices.map(c=> [String(c[0]).replace(/\s+/g, '_').toLowerCase(),parseInt(c[1])] )),
                                )
                            } else {
                                console.log(`Il manque le nom (name) ou la description (description) de ${pull.name} (cmd slash)`)
                            }
                        }
                    }
                    client.slashCommands_All.push(Command.toJSON())
                }
            }
        }

    }
}

exports.bot = bot
