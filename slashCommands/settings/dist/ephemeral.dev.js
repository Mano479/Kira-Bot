"use strict";

var Discord = require('discord.js');

var util = require('../../util/index');

var yes = ["yes", "y", "oui", "o"];
var reponses = ["yes", "no", "y", "n", "oui", "non", "o", "n"];
module.exports = {
  name: "ephemeral",
  aliases: [],
  usage: "-ephemeral",
  description: "Permet de changer l'ephemeral des commandes",
  run: function run(client, interaction, lang) {
    var db, my_ephemerals, description, embed, row, msg, collector;
    return regeneratorRuntime.async(function run$(_context5) {
      while (1) {
        switch (_context5.prev = _context5.next) {
          case 0:
            _context5.next = 2;
            return regeneratorRuntime.awrap(client.database.Settings.findOne({
              where: {
                guild_id: interaction.guild.id
              }
            }));

          case 2:
            db = _context5.sent;

            if (!JSON.parse(db.get("owner")).includes(interaction.member.id)) {
              _context5.next = 27;
              break;
            }

            my_ephemerals = JSON.parse(db.get("ephemerals"));
            description = "";
            my_ephemerals.forEach(function (clr) {
              description += "".concat(clr.name, " -> ").concat(clr.value == "true" ? "".concat(lang == "fr" ? "oui" : "yes") : "".concat(lang == 'fr' ? "non" : "no"), "\n");
            });
            _context5.t0 = new Discord.EmbedBuilder().setTitle("".concat(lang == "fr" ? "Éphemeral" : "Ephemeral")).setDescription("".concat(lang == "fr" ? "Voici toutes les des diférentes commandes avec leur ephemeral ou non:\n\n" + "".concat(description) : "Here are all the different commands with their ephemeral or not:\n\n" + "".concat(description)));
            _context5.next = 10;
            return regeneratorRuntime.awrap(util.color(client, interaction, "ephemeral"));

          case 10:
            _context5.t1 = _context5.sent;
            embed = _context5.t0.setColor.call(_context5.t0, _context5.t1);
            row = new Discord.ActionRowBuilder().addComponents(new Discord.SelectMenuBuilder().setCustomId('select').setPlaceholder("".concat(lang == "fr" ? "Choisissez une option" : "Choose an option")).addOptions({
              label: "".concat(lang == "fr" ? "Éphemeral global" : "Global ephemeral"),
              description: "".concat(lang == "fr" ? "Activer / désactiver l'ephemeral global" : "Active or desactive global ephemeral"),
              value: 'all_ephemeral'
            }, {
              label: "".concat(lang == "fr" ? "Éphemeral d'une commande" : "Ephemeral of a command"),
              description: "".concat(lang == "fr" ? "Activer / désactiver l'ephemeral d'une commande" : "Activate / deactivate the ephemeral of a command"),
              value: 'ephemeral'
            }));
            _context5.next = 15;
            return regeneratorRuntime.awrap(interaction.channel.send({
              embeds: [embed],
              components: [row]
            }));

          case 15:
            msg = _context5.sent;
            _context5.t2 = interaction;
            _context5.t3 = "".concat(lang == "fr" ? "Voici le panel pour changer l'éphemeral des commandes" : "Here is the panel to change the ephemeral of command");
            _context5.next = 20;
            return regeneratorRuntime.awrap(util.ephemeral(client, interaction, "ephemeral"));

          case 20:
            _context5.t4 = _context5.sent;
            _context5.t5 = {
              content: _context5.t3,
              ephemeral: _context5.t4
            };

            _context5.t2.reply.call(_context5.t2, _context5.t5);

            collector = msg.createMessageComponentCollector({
              componentType: Discord.ComponentType.SelectMenu,
              time: 0
            });
            collector.on('collect', function _callee4(i) {
              var the_msg, _collector, _the_msg, _collector2;

              return regeneratorRuntime.async(function _callee4$(_context4) {
                while (1) {
                  switch (_context4.prev = _context4.next) {
                    case 0:
                      if (!(i.user.id != interaction.member.user.id)) {
                        _context4.next = 8;
                        break;
                      }

                      _context4.t0 = i;
                      _context4.t1 = "".concat(lang == "fr" ? "Tu ne peux pas changer le menu de sélection" : "You can't change the selection menu");
                      _context4.next = 5;
                      return regeneratorRuntime.awrap(util.ephemeral(client, interaction, "ephemeral"));

                    case 5:
                      _context4.t2 = _context4.sent;
                      _context4.t3 = {
                        content: _context4.t1,
                        ephemeral: _context4.t2
                      };
                      return _context4.abrupt("return", _context4.t0.reply.call(_context4.t0, _context4.t3));

                    case 8:
                      if (!(i.values == "all_ephemeral")) {
                        _context4.next = 22;
                        break;
                      }

                      _context4.t4 = regeneratorRuntime;
                      _context4.t5 = i;
                      _context4.t6 = "".concat(lang == "fr" ? "Veuillez envoyer \`oui\` pour activer l'éphemeral global ou \`non\` pour le désactiver" : "Please send \`yes\` to enable global ephemeral or \`no\` to disable it");
                      _context4.next = 14;
                      return regeneratorRuntime.awrap(util.ephemeral(client, interaction, "ephemeral"));

                    case 14:
                      _context4.t7 = _context4.sent;
                      _context4.t8 = {
                        content: _context4.t6,
                        ephemeral: _context4.t7
                      };
                      _context4.t9 = _context4.t5.reply.call(_context4.t5, _context4.t8);
                      _context4.next = 19;
                      return _context4.t4.awrap.call(_context4.t4, _context4.t9);

                    case 19:
                      the_msg = _context4.sent;
                      _collector = msg.channel.createMessageCollector({
                        time: 0,
                        max: 0
                      });

                      _collector.on('collect', function _callee(m) {
                        var db_1, color, result, rep, db1, color1, description1, embed2;
                        return regeneratorRuntime.async(function _callee$(_context) {
                          while (1) {
                            switch (_context.prev = _context.next) {
                              case 0:
                                if (!m.author.bot) {
                                  _context.next = 2;
                                  break;
                                }

                                return _context.abrupt("return");

                              case 2:
                                if (!(m.author.id != interaction.member.user.id)) {
                                  _context.next = 10;
                                  break;
                                }

                                _context.t0 = m;
                                _context.t1 = "".concat(lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !");
                                _context.next = 7;
                                return regeneratorRuntime.awrap(util.ephemeral(client, interaction, "ephemeral"));

                              case 7:
                                _context.t2 = _context.sent;
                                _context.t3 = {
                                  content: _context.t1,
                                  ephemeral: _context.t2
                                };
                                return _context.abrupt("return", _context.t0.reply.call(_context.t0, _context.t3));

                              case 10:
                                if (!reponses.includes(m.content.toLowerCase())) {
                                  _context.next = 40;
                                  break;
                                }

                                _context.next = 13;
                                return regeneratorRuntime.awrap(client.database.Settings.findOne({
                                  where: {
                                    guild_id: interaction.guild.id
                                  }
                                }));

                              case 13:
                                db_1 = _context.sent;
                                color = JSON.parse(db_1.get("ephemerals"));
                                result = "[";
                                rep = false;
                                if (yes.includes(m.content.toLowerCase())) rep = true;
                                color.forEach(function (clr) {
                                  clr.value = m.content.toUpperCase();
                                  result += "{\"name\": \"".concat(clr.name, "\", \"value\": \"").concat(rep, "\"},");
                                });
                                result = result.slice(0, -1);
                                result += "]";
                                console.log(result);
                                _context.next = 24;
                                return regeneratorRuntime.awrap(client.database.Settings.update({
                                  ephemerals: result
                                }, {
                                  where: {
                                    guild_id: interaction.guild.id
                                  }
                                }));

                              case 24:
                                interaction.channel.send({
                                  content: "".concat(lang == "fr" ? "".concat(rep == true ? "L'éphemeral a bien été activé globalement" : "L'éphemeral a bien été désactivé globalement") : "".concat(rep == true ? "The ephemeral has been activated globally" : "The ephemeral has been deactivated globally"))
                                });
                                _context.next = 27;
                                return regeneratorRuntime.awrap(client.database.Settings.findOne({
                                  where: {
                                    guild_id: interaction.guild.id
                                  }
                                }));

                              case 27:
                                db1 = _context.sent;
                                color1 = JSON.parse(db1.get("ephemerals"));
                                description1 = "";
                                color1.forEach(function (clr) {
                                  description1 += "".concat(clr.name, " -> ").concat(clr.value == "true" ? "".concat(lang == "fr" ? "oui" : "yes") : "".concat(lang == 'fr' ? "non" : "no"), "\n");
                                });
                                _context.t4 = new Discord.EmbedBuilder().setTitle("".concat(lang == "fr" ? "Éphemeral" : "Ephemeral")).setDescription("".concat(lang == "fr" ? "Voici toutes les des diférentes commandes avec leur ephemeral ou non:\n\n" + "".concat(description1) : "Here are all the different commands with their ephemeral or not:\n\n" + "".concat(description1)));
                                _context.next = 34;
                                return regeneratorRuntime.awrap(util.color(client, interaction, "ephemeral"));

                              case 34:
                                _context.t5 = _context.sent;
                                embed2 = _context.t4.setColor.call(_context.t4, _context.t5);
                                msg.edit({
                                  embeds: [embed2],
                                  components: [row]
                                });

                                _collector.stop();

                                _context.next = 42;
                                break;

                              case 40:
                                _collector.stop();

                                return _context.abrupt("return", interaction.channel.send({
                                  content: "".concat(lang == "fr" ? "Couleur invalide..." : "Invalid color...")
                                }));

                              case 42:
                              case "end":
                                return _context.stop();
                            }
                          }
                        });
                      });

                    case 22:
                      if (!(i.values == "ephemeral")) {
                        _context4.next = 36;
                        break;
                      }

                      _context4.t10 = regeneratorRuntime;
                      _context4.t11 = i;
                      _context4.t12 = "".concat(lang == "fr" ? "Veuillez envoyer le nom de la commande pour changer son éphemeral" : "Please send the name of the command to change its ephemeral");
                      _context4.next = 28;
                      return regeneratorRuntime.awrap(util.ephemeral(client, interaction, "ephemeral"));

                    case 28:
                      _context4.t13 = _context4.sent;
                      _context4.t14 = {
                        content: _context4.t12,
                        ephemeral: _context4.t13
                      };
                      _context4.t15 = _context4.t11.reply.call(_context4.t11, _context4.t14);
                      _context4.next = 33;
                      return _context4.t10.awrap.call(_context4.t10, _context4.t15);

                    case 33:
                      _the_msg = _context4.sent;
                      _collector2 = msg.channel.createMessageCollector({
                        time: 0,
                        max: 0
                      });

                      _collector2.on('collect', function _callee3(m) {
                        var msg2, collector2;
                        return regeneratorRuntime.async(function _callee3$(_context3) {
                          while (1) {
                            switch (_context3.prev = _context3.next) {
                              case 0:
                                if (!m.author.bot) {
                                  _context3.next = 2;
                                  break;
                                }

                                return _context3.abrupt("return");

                              case 2:
                                if (!(m.author.id != interaction.member.user.id)) {
                                  _context3.next = 10;
                                  break;
                                }

                                _context3.t0 = m;
                                _context3.t1 = "".concat(lang == "fr" ? "Tu ne pas exécuter cette action !" : "You can't do this !");
                                _context3.next = 7;
                                return regeneratorRuntime.awrap(util.ephemeral(client, interaction, "ephemeral"));

                              case 7:
                                _context3.t2 = _context3.sent;
                                _context3.t3 = {
                                  content: _context3.t1,
                                  ephemeral: _context3.t2
                                };
                                return _context3.abrupt("return", _context3.t0.reply.call(_context3.t0, _context3.t3));

                              case 10:
                                if (!client.commands.has(m.content)) {
                                  _context3.next = 19;
                                  break;
                                }

                                _collector2.stop();

                                _context3.next = 14;
                                return regeneratorRuntime.awrap(interaction.channel.send({
                                  content: "".concat(lang == "fr" ? "D'accord ! Veuillez maintenant envoyer \`oui\` pour activer l'éphemeral ou \`non\` pour désactiver l'ephemeral" : "OK ! Please now send \`yes\` to enable ephemeral or \`no\` to disable ephemeral")
                                }));

                              case 14:
                                msg2 = _context3.sent;
                                collector2 = msg2.channel.createMessageCollector({
                                  time: 0,
                                  max: 0
                                });
                                collector2.on('collect', function _callee2(b) {
                                  var db_2, color, result2, rep, db2, color2, description2, embed2;
                                  return regeneratorRuntime.async(function _callee2$(_context2) {
                                    while (1) {
                                      switch (_context2.prev = _context2.next) {
                                        case 0:
                                          if (!reponses.includes(b.content.toLowerCase())) {
                                            _context2.next = 30;
                                            break;
                                          }

                                          _context2.next = 3;
                                          return regeneratorRuntime.awrap(client.database.Settings.findOne({
                                            where: {
                                              guild_id: interaction.guild.id
                                            }
                                          }));

                                        case 3:
                                          db_2 = _context2.sent;
                                          color = JSON.parse(db_2.get("ephemerals"));
                                          result2 = "[";
                                          rep = false;
                                          if (yes.includes(b.content.toLowerCase())) rep = true;
                                          color.forEach(function (clr) {
                                            console.log(clr.name);
                                            if (clr.name == m.content) clr.value = rep;
                                            result2 += "{\"name\": \"".concat(clr.name, "\", \"value\": \"").concat(clr.value, "\"},");
                                          });
                                          result2 = result2.slice(0, -1);
                                          result2 += "]";
                                          console.log(result2);
                                          _context2.next = 14;
                                          return regeneratorRuntime.awrap(client.database.Settings.update({
                                            ephemerals: result2
                                          }, {
                                            where: {
                                              guild_id: interaction.guild.id
                                            }
                                          }));

                                        case 14:
                                          interaction.channel.send({
                                            content: "".concat(lang == "fr" ? "".concat(rep == true ? "L'éphemeral a bien été activé sur la comande " + m.content.toLowerCase() : "L'éphemeral a bien été désactivé sur la commande " + m.content.toLowerCase()) : "".concat(rep == true ? "The ephemeral has been activated on the command " + m.content.toLowerCase() : "The ephemeral has been deactivated on the order " + m.content.toLowerCase()))
                                          });
                                          _context2.next = 17;
                                          return regeneratorRuntime.awrap(client.database.Settings.findOne({
                                            where: {
                                              guild_id: interaction.guild.id
                                            }
                                          }));

                                        case 17:
                                          db2 = _context2.sent;
                                          color2 = JSON.parse(db2.get("ephemerals"));
                                          description2 = "";
                                          color2.forEach(function (clr) {
                                            description2 += "".concat(clr.name, " -> ").concat(clr.value == "true" ? "".concat(lang == "fr" ? "oui" : "yes") : "".concat(lang == 'fr' ? "non" : "no"), "\n");
                                          });
                                          _context2.t0 = new Discord.EmbedBuilder().setTitle("".concat(lang == "fr" ? "Éphemeral" : "Ephemeral")).setDescription("".concat(lang == "fr" ? "Voici toutes les des diférentes commandes avec leur ephemeral ou non:\n\n" + "".concat(description2) : "Here are all the different commands with their ephemeral or not:\n\n" + "".concat(description2)));
                                          _context2.next = 24;
                                          return regeneratorRuntime.awrap(util.color(client, interaction, "ephemeral"));

                                        case 24:
                                          _context2.t1 = _context2.sent;
                                          embed2 = _context2.t0.setColor.call(_context2.t0, _context2.t1);
                                          msg.edit({
                                            embeds: [embed2],
                                            components: [row]
                                          });
                                          collector2.stop();
                                          _context2.next = 32;
                                          break;

                                        case 30:
                                          collector2.stop();
                                          return _context2.abrupt("return", interaction.channel.send({
                                            content: "".concat(lang == "fr" ? "Réponse invalide..." : "Invalid response...")
                                          }));

                                        case 32:
                                        case "end":
                                          return _context2.stop();
                                      }
                                    }
                                  });
                                });
                                _context3.next = 21;
                                break;

                              case 19:
                                _collector2.stop();

                                return _context3.abrupt("return", interaction.channel.send({
                                  content: "".concat(lang == "fr" ? "Commande invalide" : "Invalid command")
                                }));

                              case 21:
                              case "end":
                                return _context3.stop();
                            }
                          }
                        });
                      });

                    case 36:
                    case "end":
                      return _context4.stop();
                  }
                }
              });
            });
            _context5.next = 33;
            break;

          case 27:
            _context5.t6 = interaction;
            _context5.next = 30;
            return regeneratorRuntime.awrap(util.ephemeral(client, interaction, "ephemeral"));

          case 30:
            _context5.t7 = _context5.sent;
            _context5.t8 = {
              content: "Vous ne pouvez pas exécuter cette commande.",
              ephemeral: _context5.t7
            };
            return _context5.abrupt("return", _context5.t6.reply.call(_context5.t6, _context5.t8));

          case 33:
          case "end":
            return _context5.stop();
        }
      }
    });
  }
};