"use strict";

function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

var fs = require('fs');

var Discord = require('discord.js');

var _require = require('discord.js'),
    Client = _require.Client;

var _require2 = require('luma-db-v2'),
    Database = _require2.Database,
    Table = _require2.Table;

var Sequelize = require('sequelize');

var config = require("../../config");

var colors = require('colors');

global.print = console.log; //const { GiveawaysManager } = require('discord-giveaways');

var db = require('quick.db'); //const discordModals = require('discord-modals'); 
//const Levels = require('discord-xp'); 
//Levels.setURL("mongodb+srv://tohsaka:tohsaka15@cluster0.skr6z.mongodb.net/myFirstDatabase?retryWrites=true&w=majority");  


var bot =
/*#__PURE__*/
function (_Client) {
  _inherits(bot, _Client);

  function bot() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {
      partials: [Discord.Partials.Channel],
      intents: [Discord.GatewayIntentBits.DirectMessageReactions, Discord.GatewayIntentBits.DirectMessageTyping, Discord.GatewayIntentBits.DirectMessages, Discord.GatewayIntentBits.MessageContent, Discord.GatewayIntentBits.Guilds, Discord.GatewayIntentBits.GuildBans, Discord.GatewayIntentBits.GuildEmojisAndStickers, Discord.GatewayIntentBits.GuildIntegrations, Discord.GatewayIntentBits.GuildInvites, Discord.GatewayIntentBits.GuildMembers, Discord.GatewayIntentBits.GuildMessages, Discord.GatewayIntentBits.GuildMessageReactions, Discord.GatewayIntentBits.GuildMessageTyping, Discord.GatewayIntentBits.GuildPresences, Discord.GatewayIntentBits.GuildScheduledEvents, Discord.GatewayIntentBits.GuildVoiceStates, Discord.GatewayIntentBits.GuildWebhooks]
    };

    _classCallCheck(this, bot);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(bot).call(this, options));
    _this.db = {
      settings: new Table("settings"),
      snipe: new Table("snipe"),
      owner: new Table("owner"),
      protect: new Table("protect"),
      strike: new Table("strike"),
      soutien: new Table("soutien"),
      punish: new Table("punish"),
      logs: new Table("logs"),
      badword: new Table("badword"),
      whitelist: new Table("whitelist"),
      captcha: new Table("captcha"),
      economy: new Table("economy"),
      autorole: new Table("autorole"),
      ticket: new Table("ticket"),
      custom: new Table("custom"),
      invites: new Table("invites"),
      perm: new Table('perm'),
      system: new Table('system'),
      color: new Table('color'),
      levels: new Table('levels'),
      blacklist: new Table('blacklist')
    }; //this.discordModals = discordModals(this)

    _this.config = config;
    _this.database = {};
    _this.bdd = db;
    _this.commands = new Discord.Collection();
    _this.events = new Discord.Collection();
    _this.aliases = new Discord.Collection();
    _this.slashCommands = new Discord.Collection();
    _this.cooldowns = new Discord.Collection();
    _this.slashCommands_All = [];
    /*this.giveawaysManager = new GiveawaysManager(this, {
        storage: "./giveaways.json",
        default: {
          botsCanWin: false,
          embedColor: "#2F3136",
          lastChance: {
                enabled: false,
                reaction: '🛑',
                content: `🛑 **Dernière chance d'entrer !** 🛑`,
                threshold: 5000,
                embedColor: '#E74C3C'
            }
        }
    });*/

    _this.initCommands();

    _this.initEvents();

    _this.slashCommand();

    _this.setMaxListeners(15);

    var res_color = '[';
    var res_ephemeral = "[";
    var my_owner = "[";
    config.bot.owners.forEach(function (o) {
      return my_owner += "\"".concat(o, "\",");
    });
    my_owner = my_owner.slice(0, -1);
    my_owner += "]";

    _this.commands.forEach(function (cmd) {
      res_color += "{\"name\": \"".concat(cmd.name, "\", \"value\": \"BLUE\"},");
      res_ephemeral += "{\"name\": \"".concat(cmd.name, "\", \"value\": false},");
    });

    res_color = res_color.slice(0, -1);
    res_ephemeral = res_ephemeral.slice(0, -1);
    res_color += "]";
    res_ephemeral += "]";
    console.log();
    var sequelize = new Sequelize('fuzar', 'fuzar', 'password', {
      host: 'localhost',
      dialect: 'mariadb',
      logging: false // SQLite only
      //storage: 'database.sqlite',

    });

    function run(client) {
      var Permissions, Settings, cc;
      return regeneratorRuntime.async(function run$(_context) {
        while (1) {
          switch (_context.prev = _context.next) {
            case 0:
              _context.prev = 0;
              _context.next = 3;
              return regeneratorRuntime.awrap(sequelize.authenticate());

            case 3:
              //sequelize.drop()
              console.log('Connection has been established successfully.');
              Permissions = sequelize.define("permissions", {
                guild_id: {
                  type: Sequelize.DataTypes.STRING,
                  allowNull: false
                },
                perm1: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[{\"roles\": [], \"users\": []}]"
                },
                perm1_cmd: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[\"ping\", \"avatar\", \"banner\", \"calcul\", \"google\", \"ping\", \"serverinfo\", \"uptime\", \"userinfo\", \"vocal\", \"youtube\"]"
                },
                perm2: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[{\"roles\": [], \"users\": []}]"
                },
                perm2_cmd: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[]"
                },
                perm3: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[{\"roles\": [], \"users\": []}]"
                },
                perm3_cmd: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[]"
                },
                perm4: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[{\"roles\": [], \"users\": []}]"
                },
                perm4_cmd: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[]"
                },
                perm5: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[{\"roles\": [], \"users\": []}]"
                },
                perm5_cmd: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[\"color\", \"ephemeral\", \"setperm\"]"
                },
                permGw: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[{\"roles\": [], \"users\": []}]"
                },
                permGw_cmd: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[]"
                },
                permBan: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[{\"roles\": [], \"users\": []}]"
                },
                permBan_cmd: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[]"
                },
                permKick: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[{\"roles\": [], \"users\": []}]"
                },
                permKick_cmd: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[]"
                },
                wl: {
                  type: Sequelize.DataTypes.TEXT,
                  allowNull: false,
                  defaultValue: "[{\"roles\": [], \"users\": []}]"
                }
              }, {});
              Settings = sequelize.define('my_settings', {
                // Model attributes are defined here
                prefix: {
                  type: Sequelize.DataTypes.STRING,
                  allowNull: false,
                  defaultValue: "+"
                },
                guild_id: {
                  type: Sequelize.DataTypes.STRING,
                  allowNull: false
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
                  type: Sequelize.DataTypes.STRING,
                  allowNull: false,
                  defaultValue: String(my_owner)
                }
              }, {}); //sequelize.sync({force: true}) // A ENLEVER (LE "//") POUR FORCER LA RECONSTRUCTION DE LA DB MAIS ENLEVER LA LIGNE DESSOUS ET ENELVER "//" DE squelize.drop() PUIS PING KIRA PUIS STOP LE TERMINAL RE FAIRE COMME AVANT ET RELANCER LE BOT

              sequelize.sync();
              client.database.Settings = Settings;
              client.database.Permissions = Permissions;
              _context.next = 11;
              return regeneratorRuntime.awrap(Settings.findAll());

            case 11:
              cc = _context.sent;
              console.log(cc);
              _context.next = 18;
              break;

            case 15:
              _context.prev = 15;
              _context.t0 = _context["catch"](0);
              console.error('Unable to connect to the database:', _context.t0);

            case 18:
            case "end":
              return _context.stop();
          }
        }
      }, null, null, [[0, 15]]);
    }

    run(_assertThisInitialized(_this));
    /*this.myDb = new Database({
        name: this.config.database.name, 
        password: this.config.database.password, 
        tables: [this.db["settings"], this.db["snipe"], this.db["owner"], this.db["protect"], this.db["strike"], this.db["soutien"], this.db["punish"], this.db["logs"], this.db["badword"], this.db["whitelist"], this.db["captcha"], this.db["economy"], this.db["autorole"], this.db["ticket"], this.db["custom"], this.db["invites"], this.db["perm"], this.db["system"], this.db["color"], this.db["levels"], this.db["blacklist"]]
    }); */
    //this.levels = Levels;

    _this.login(config.bot.token);
    /*const { Lyrics } = require("@discord-player/extractor");
    const { Player } = require('discord-player');
    const config_music = require('../music/config_music');
    this.lyrics = Lyrics.init("https://genius.codes");
    global.player = new Player(this, config_music.discordPlayer);*/


    return _this;
  }

  _createClass(bot, [{
    key: "initCommands",
    value: function initCommands() {
      var _this2 = this;

      print("[Handler] - Chargement des commandes...".green);
      var subFolders = fs.readdirSync('./commands');
      var _iteratorNormalCompletion = true;
      var _didIteratorError = false;
      var _iteratorError = undefined;

      try {
        for (var _iterator = subFolders[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
          var category = _step.value;
          var commandsFiles = fs.readdirSync("./commands/".concat(category)).filter(function (file) {
            return file.endsWith('.js');
          });
          var _iteratorNormalCompletion2 = true;
          var _didIteratorError2 = false;
          var _iteratorError2 = undefined;

          try {
            var _loop = function _loop() {
              var commandFile = _step2.value;

              var command = require("../../commands/".concat(category, "/").concat(commandFile));

              _this2.commands.set(command.name, command);

              if (command.aliases && command.aliases.length > 0) {
                command.aliases.forEach(function (alias) {
                  return _this2.aliases.set(alias, command);
                });
              }
            };

            for (var _iterator2 = commandsFiles[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true) {
              _loop();
            }
          } catch (err) {
            _didIteratorError2 = true;
            _iteratorError2 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion2 && _iterator2["return"] != null) {
                _iterator2["return"]();
              }
            } finally {
              if (_didIteratorError2) {
                throw _iteratorError2;
              }
            }
          }
        }
      } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
      } finally {
        try {
          if (!_iteratorNormalCompletion && _iterator["return"] != null) {
            _iterator["return"]();
          }
        } finally {
          if (_didIteratorError) {
            throw _iteratorError;
          }
        }
      }
    }
  }, {
    key: "initEvents",
    value: function initEvents() {
      var _this3 = this;

      var subFolders = fs.readdirSync("./events");
      var _iteratorNormalCompletion3 = true;
      var _didIteratorError3 = false;
      var _iteratorError3 = undefined;

      try {
        for (var _iterator3 = subFolders[Symbol.iterator](), _step3; !(_iteratorNormalCompletion3 = (_step3 = _iterator3.next()).done); _iteratorNormalCompletion3 = true) {
          var category = _step3.value;
          var eventsFiles = fs.readdirSync("./events/".concat(category)).filter(function (file) {
            return file.endsWith(".js");
          });
          var _iteratorNormalCompletion4 = true;
          var _didIteratorError4 = false;
          var _iteratorError4 = undefined;

          try {
            var _loop2 = function _loop2() {
              var eventFile = _step4.value;

              var event = require("../../events/".concat(category, "/").concat(eventFile));

              console.log(event.name);

              if (event.once) {
                _this3.once(event.name, function () {
                  for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
                    args[_key] = arguments[_key];
                  }

                  return event.run.apply(event, [_this3].concat(args));
                });
              } else {
                _this3.on(event.name, function () {
                  for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
                    args[_key2] = arguments[_key2];
                  }

                  return event.run.apply(event, [_this3].concat(args));
                });
              }

              _this3.events.set(event.name, event);

              if (category === 'anticrash') process.on(event.name, function () {
                for (var _len3 = arguments.length, args = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
                  args[_key3] = arguments[_key3];
                }

                return event.execute.apply(event, [_this3].concat(args));
              });
            };

            for (var _iterator4 = eventsFiles[Symbol.iterator](), _step4; !(_iteratorNormalCompletion4 = (_step4 = _iterator4.next()).done); _iteratorNormalCompletion4 = true) {
              _loop2();
            }
          } catch (err) {
            _didIteratorError4 = true;
            _iteratorError4 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion4 && _iterator4["return"] != null) {
                _iterator4["return"]();
              }
            } finally {
              if (_didIteratorError4) {
                throw _iteratorError4;
              }
            }
          }
        }
      } catch (err) {
        _didIteratorError3 = true;
        _iteratorError3 = err;
      } finally {
        try {
          if (!_iteratorNormalCompletion3 && _iterator3["return"] != null) {
            _iterator3["return"]();
          }
        } finally {
          if (_didIteratorError3) {
            throw _iteratorError3;
          }
        }
      }
    }
  }, {
    key: "slashCommand",
    value: function slashCommand() {
      var subFolders = fs.readdirSync('./slashCommands');
      var _iteratorNormalCompletion5 = true;
      var _didIteratorError5 = false;
      var _iteratorError5 = undefined;

      try {
        for (var _iterator5 = subFolders[Symbol.iterator](), _step5; !(_iteratorNormalCompletion5 = (_step5 = _iterator5.next()).done); _iteratorNormalCompletion5 = true) {
          var category = _step5.value;
          var commandsFiles = fs.readdirSync("./slashCommands/".concat(category)).filter(function (file) {
            return file.endsWith('.js');
          });
          var _iteratorNormalCompletion6 = true;
          var _didIteratorError6 = false;
          var _iteratorError6 = undefined;

          try {
            for (var _iterator6 = commandsFiles[Symbol.iterator](), _step6; !(_iteratorNormalCompletion6 = (_step6 = _iterator6.next()).done); _iteratorNormalCompletion6 = true) {
              var commandFile = _step6.value;

              var command = require("../../slashCommands/".concat(category, "/").concat(commandFile));

              this.slashCommands.set(command.name.toLowerCase(), command);
              var Command = new Discord.SlashCommandBuilder().setName(command.name).setDescription(command.description);

              if (command.options && command.options.length > 0) {
                var _iteratorNormalCompletion7 = true;
                var _didIteratorError7 = false;
                var _iteratorError7 = undefined;

                try {
                  var _loop3 = function _loop3() {
                    var option = _step7.value;

                    if (option.User && option.User.name && option.User.description) {
                      Command.addUserOption(function (op) {
                        return op.setName(String(option.User.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.User.description).setRequired(option.User.required);
                      });
                    } else if (option.Integer && option.Integer.name && option.Integer.description) {
                      Command.addIntegerOption(function (op) {
                        return op.setName(String(option.Integer.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.Integer.description).setRequired(option.Integer.required);
                      });
                    } else if (option.String && option.String.name && option.String.description) {
                      Command.addStringOption(function (op) {
                        return op.setName(String(option.String.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.String.description).setRequired(option.String.required);
                      });
                    } else if (option.Channel && option.Channel.name && option.Channel.description) {
                      Command.addChannelOption(function (op) {
                        return op.setName(String(option.Channel.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.Channel.description).setRequired(option.Channel.required);
                      });
                    } else if (option.Role && option.Role.name && option.Role.description) {
                      Command.addRoleOption(function (op) {
                        return op.setName(String(option.Role.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.Role.description).setRequired(option.Role.required);
                      });
                    } else if (option.StringChoices && option.StringChoices.name && option.StringChoices.description && option.StringChoices.choices && option.StringChoices.choices.length > 0) {
                      console.log(option.StringChoices.choices.map(function (c) {
                        return c.name;
                      }));
                      Command.addStringOption(function (op) {
                        return op.setName(String(option.StringChoices.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.StringChoices.description).setRequired(option.StringChoices.required).addChoices(option.StringChoices.choices.map(function (c) {
                          return [String(c[0]).replace(/\s+/g, '_').toLowerCase(), String(c[1])];
                        }));
                      });
                    } else if (option.IntChoices && option.IntChoices.name && option.IntChoices.description && option.IntChoices.choices && option.IntChoices.choices.length > 0) {
                      Command.addStringOption(function (op) {
                        return op.setName(String(option.IntChoices.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.IntChoices.description).setRequired(option.IntChoices.required).addChoices(option.IntChoices.choices.map(function (c) {
                          return [String(c[0]).replace(/\s+/g, '_').toLowerCase(), parseInt(c[1])];
                        }));
                      });
                    } else {
                      console.log("A Option is missing the Name or/and the Description of ".concat(pull.name));
                    }
                  };

                  for (var _iterator7 = command.options[Symbol.iterator](), _step7; !(_iteratorNormalCompletion7 = (_step7 = _iterator7.next()).done); _iteratorNormalCompletion7 = true) {
                    _loop3();
                  }
                } catch (err) {
                  _didIteratorError7 = true;
                  _iteratorError7 = err;
                } finally {
                  try {
                    if (!_iteratorNormalCompletion7 && _iterator7["return"] != null) {
                      _iterator7["return"]();
                    }
                  } finally {
                    if (_didIteratorError7) {
                      throw _iteratorError7;
                    }
                  }
                }
              }

              console.log(Command.toJSON());
              this.slashCommands_All.push(Command.toJSON());
            }
          } catch (err) {
            _didIteratorError6 = true;
            _iteratorError6 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion6 && _iterator6["return"] != null) {
                _iterator6["return"]();
              }
            } finally {
              if (_didIteratorError6) {
                throw _iteratorError6;
              }
            }
          }
        }
      } catch (err) {
        _didIteratorError5 = true;
        _iteratorError5 = err;
      } finally {
        try {
          if (!_iteratorNormalCompletion5 && _iterator5["return"] != null) {
            _iterator5["return"]();
          }
        } finally {
          if (_didIteratorError5) {
            throw _iteratorError5;
          }
        }
      }

      console.log(this.slashCommands_All);
    }
    /*slashCommand() {
        const { readdirSync, lstatSync } = require("fs");
        const { SlashCommandBuilder } = require('discord.js');
        const config = require("../../config.js");
        const dirSetup = config.slashCommandsDirs;
        try {
        console.log("slash commands")
            let allCommands = [];
            readdirSync("./slashCommands/").forEach((dir) => {
                if(lstatSync(`./slashCommands/${dir}`).isDirectory()) {
                    const groupName = dir;
                    const cmdSetup = dirSetup.find(d=>d.Folder == dir);
                    console.log(cmdSetup)
                    //If its a valid cmdsetup
                    if(cmdSetup && cmdSetup.Folder) {
                        //Set the SubCommand as a Slash Builder
                        const subCommand = new SlashCommandBuilder().setName(String(cmdSetup.CmdName).replace(/\s+/g, '_').toLowerCase()).setDescription(String(cmdSetup.CmdDescription));
                        //Now for each file in that subcommand, add a command!
                        const slashCommands = readdirSync(`./slashCommands/${dir}/`).filter((file) => file.endsWith(".js"));
                        for (let file of slashCommands) {
                            let pull = require(`../../slashCommands/${dir}/${file}`);
                            if (pull.name && pull.description) {
                                subCommand
                                .addSubcommand((subcommand) => {
                                    subcommand.setName(String(pull.name).toLowerCase()).setDescription(pull.description)
                                    if(pull.options && pull.options.length > 0){
                                        for(const option of pull.options){
                                            if(option.User && option.User.name && option.User.description){
                                                subcommand.addUserOption((op) =>
                                                    op.setName(String(option.User.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.User.description).setRequired(option.User.required)
                                                )
                                            } else if(option.Integer && option.Integer.name && option.Integer.description){
                                                subcommand.addIntegerOption((op) =>
                                                    op.setName(String(option.Integer.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.Integer.description).setRequired(option.Integer.required)
                                                )
                                            } else if(option.String && option.String.name && option.String.description){
                                                subcommand.addStringOption((op) =>
                                                    op.setName(String(option.String.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.String.description).setRequired(option.String.required)
                                                )
                                            } else if(option.Channel && option.Channel.name && option.Channel.description){
                                                subcommand.addChannelOption((op) =>
                                                    op.setName(String(option.Channel.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.Channel.description).setRequired(option.Channel.required)
                                                )
                                            } else if(option.Role && option.Role.name && option.Role.description){
                                                subcommand.addRoleOption((op) =>
                                                    op.setName(String(option.Role.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.Role.description).setRequired(option.Role.required)
                                                )
                                            } else if(option.StringChoices && option.StringChoices.name && option.StringChoices.description && option.StringChoices.choices && option.StringChoices.choices.length > 0){
                                                subcommand.addStringOption((op) =>
                                                    op.setName(String(option.StringChoices.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.StringChoices.description).setRequired(option.StringChoices.required)
                                                    .addChoices(option.StringChoices.choices.map(c=> [String(c[0]).replace(/\s+/g, '_').toLowerCase(),String(c[1])] )),
                                                )
                                            } else if(option.IntChoices && option.IntChoices.name && option.IntChoices.description && option.IntChoices.choices && option.IntChoices.choices.length > 0){
                                                subcommand.addStringOption((op) =>
                                                    op.setName(String(option.IntChoices.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.IntChoices.description).setRequired(option.IntChoices.required)
                                                    .addChoices(option.IntChoices.choices.map(c=> [String(c[0]).replace(/\s+/g, '_').toLowerCase(),parseInt(c[1])] )),
                                                )
                                            } else {
                                                console.log(`A Option is missing the Name or/and the Description of ${pull.name}`)
                                            }
                                        }
                                    }
                                    return subcommand;
                                })
                                this.slashCommands.set(String(cmdSetup.CmdName).replace(/\s+/g, '_').toLowerCase() + pull.name, pull)
                            } else {
                                console.log(file, `error -> missing a help.name, or help.name is not a string.`.brightRed);
                                continue;
                            }
                        }
                        //add the subcommand to the array
                        allCommands.push(subCommand.toJSON());
                    } 
                    else {
                        return console.log(`The Subcommand-Folder ${dir} is not in the dirSetup Configuration!`);
                    }
                } else {
                    let pull = require(`../../slashCommands/${dir}`);
                    if (pull.name && pull.description) {
                        let Command = new SlashCommandBuilder().setName(String(pull.name).toLowerCase()).setDescription(pull.description);
                            if(pull.options && pull.options.length > 0){
                                for(const option of pull.options){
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
                                    } else if(option.StringChoices && option.StringChoices.name && option.StringChoices.description && option.StringChoices.choices && option.StringChoices.choices.length > 0){
                                        Command.addStringOption((op) =>
                                            op.setName(String(option.StringChoices.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.StringChoices.description).setRequired(option.StringChoices.required)
                                            .addChoices(option.StringChoices.choices.map(c=> [String(c[0]).replace(/\s+/g, '_').toLowerCase(),String(c[1])] )),
                                        )
                                    } else if(option.IntChoices && option.IntChoices.name && option.IntChoices.description && option.IntChoices.choices && option.IntChoices.choices.length > 0){
                                        Command.addStringOption((op) =>
                                            op.setName(String(option.IntChoices.name).replace(/\s+/g, '_').toLowerCase()).setDescription(option.IntChoices.description).setRequired(option.IntChoices.required)
                                            .addChoices(option.IntChoices.choices.map(c=> [String(c[0]).replace(/\s+/g, '_').toLowerCase(),parseInt(c[1])] )),
                                        )
                                    } else {
                                        console.log(`A Option is missing the Name or/and the Description of ${pull.name}`)
                                    }
                                }
                            }
                            allCommands.push(Command.toJSON());
                            this.slashCommands.set("normal" + pull.name, pull)
                    } 
                    else {
                        console.log(file, `error -> missing a help.name, or help.name is not a string.`.brightRed);
                    }
                }
            });
            
            //Once the Bot is ready, add all Slas Commands to each guild
            this.on("ready", () => {
                if(config.loadSlashsGlobal){
                    this.application.commands.set(allCommands)
                    .then(slashCommandsData => {
                        console.log(`${slashCommandsData.size} slashCommands ${`(With ${slashCommandsData.map(d => d.options).flat().length} Subcommands)`} Loaded for all: ${`All possible Guilds`}`); 
                        console.log(`Because u are Using Global Settings, it can take up to 1 hour until the Commands are changed!`)
                    }).catch(console.error);
                } else {
                    this.guilds.cache.map(g => g).forEach((guild) => {
                        try{
                            guild.commands.set(allCommands)
                            .then(slashCommandsData => {
                                console.log(`${slashCommandsData.size} slashCommands ${`(With ${slashCommandsData.map(d => d.options).flat().length} Subcommands)`} Loaded for: ${`${guild.name}`}`); 
                            }).catch((e)=>console.log(e));
                        }catch (e){
                            console.log(String(e).grey)
                        }
                    });
                }
            })
            //DISABLE WHEN USING GLOBAL!
            this.on("guildCreate", (guild) => {
                try{
                    if(!config.loadSlashsGlobal){
                        guild.commands.set(allCommands)
                            .then(slashCommandsData => {
                                console.log(`${slashCommandsData.size} slashCommands ${`(With ${slashCommandsData.map(d => d.options).flat().length} Subcommands)`} Loaded for: ${`${guild.name}`}`); 
                            }).catch((e)=>console.log(e));
                    }
                }catch (e){
                    console.log(e)
                }
            })
            
        } catch (e) {
            console.log(e)
        }
    }*/

  }]);

  return bot;
}(Client);

exports.bot = bot;