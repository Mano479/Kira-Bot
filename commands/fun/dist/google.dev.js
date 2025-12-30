"use strict";

var Discord = require('discord.js');

var color_convert = require('color-convert');

var googleIt = require('google-it');

var util = require('../../util/index');

module.exports = {
  name: 'google',
  aliases: ['recherche'],
  description: "permet de faire une recherche google",
  usage: "-google <ta recherche>",
  run: function run(client, message, args, lang, commandName) {
    var la_db, color, my_embed, msg;
    return regeneratorRuntime.async(function run$(_context2) {
      while (1) {
        switch (_context2.prev = _context2.next) {
          case 0:
            _context2.next = 2;
            return regeneratorRuntime.awrap(util.permissions(client, message, message.member, module.exports.name));

          case 2:
            _context2.t0 = _context2.sent;

            if (!(_context2.t0 == false)) {
              _context2.next = 5;
              break;
            }

            return _context2.abrupt("return", message.reply({
              content: "".concat(lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !")
            }));

          case 5:
            _context2.next = 7;
            return regeneratorRuntime.awrap(client.database.Settings.findOne({
              where: {
                guild_id: message.guild.id
              }
            }));

          case 7:
            la_db = _context2.sent;
            color = la_db.get("color");
            if (color === null || color === undefined) color = "BLURPLE";

            if (args[0]) {
              _context2.next = 12;
              break;
            }

            return _context2.abrupt("return", message.reply("".concat(lang == "fr" ? "Tu dois mettre quelque chose à rechercher !" : "You have to put something to look for !")));

          case 12:
            _context2.t1 = new Discord.EmbedBuilder().setTitle("Goolge");
            _context2.next = 15;
            return regeneratorRuntime.awrap(util.color(client, message, module.exports.name));

          case 15:
            _context2.t2 = _context2.sent;
            _context2.t3 = "Recherche de `".concat(args.join(" "), "` en cours...");
            my_embed = _context2.t1.setColor.call(_context2.t1, _context2.t2).setTimestamp().setDescription(_context2.t3);
            _context2.next = 20;
            return regeneratorRuntime.awrap(message.reply({
              embeds: [my_embed]
            }));

          case 20:
            msg = _context2.sent;
            googleIt({
              'query': args.join(" "),
              "disableConsole": true
            }).then(function _callee(results) {
              var embed;
              return regeneratorRuntime.async(function _callee$(_context) {
                while (1) {
                  switch (_context.prev = _context.next) {
                    case 0:
                      _context.next = 2;
                      return regeneratorRuntime.awrap(util.color(client, message, module.exports.name));

                    case 2:
                      _context.t0 = _context.sent;
                      _context.t1 = new Date().toISOString();
                      _context.t2 = [];
                      _context.t3 = "".concat(lang == 'fr' ? "Voici les résultats: " : "Here is the results: ");
                      embed = {
                        color: _context.t0,
                        title: "Google",
                        timestamp: _context.t1,
                        fields: _context.t2,
                        description: _context.t3
                      };
                      results.length = 5;
                      results.forEach(function (element) {
                        embed["description"] += "\n**[".concat(element.title, "](").concat(element.link, ")**\n\n").concat(element.snippet, "\n");
                      });
                      msg.edit({
                        embeds: [embed]
                      });

                    case 10:
                    case "end":
                      return _context.stop();
                  }
                }
              });
            })["catch"](function (e) {
              console.error(e);
            });

          case 22:
          case "end":
            return _context2.stop();
        }
      }
    });
  }
};