"use strict";

var Discord = require('discord.js');

var color_convert = require('color-convert');

var yt = require('youtube-search-without-api-key');

var util = require('../../util/index');

module.exports = {
  name: 'youtube',
  aliases: ['ytbrecherche'],
  description: "permet de faire une recherche youtube",
  usage: "-youtube <ta recherche>",
  run: function run(client, message, args, lang, commandName) {
    var la_db, color, my_embed, msg, videos, embed;
    return regeneratorRuntime.async(function run$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            _context.next = 2;
            return regeneratorRuntime.awrap(util.permissions(client, message, message.member, module.exports.name));

          case 2:
            _context.t0 = _context.sent;

            if (!(_context.t0 == false)) {
              _context.next = 5;
              break;
            }

            return _context.abrupt("return", message.reply({
              content: "".concat(lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !")
            }));

          case 5:
            _context.next = 7;
            return regeneratorRuntime.awrap(client.database.Settings.findOne({
              where: {
                guild_id: message.guild.id
              }
            }));

          case 7:
            la_db = _context.sent;
            color = la_db.get("color");
            if (color === null || color === undefined) color = "BLURPLE";

            if (args[0]) {
              _context.next = 12;
              break;
            }

            return _context.abrupt("return", message.reply("".concat(lang == "fr" ? "Tu dois mettre quelque chose à rechercher !" : "You have to put something to look for !")));

          case 12:
            _context.t1 = new Discord.EmbedBuilder().setTitle("Youtube");
            _context.next = 15;
            return regeneratorRuntime.awrap(util.color(client, message, module.exports.name));

          case 15:
            _context.t2 = _context.sent;
            _context.t3 = "Recherche de `".concat(args.join(" "), "` en cours...");
            my_embed = _context.t1.setColor.call(_context.t1, _context.t2).setTimestamp().setDescription(_context.t3);
            _context.next = 20;
            return regeneratorRuntime.awrap(message.reply({
              embeds: [my_embed]
            }));

          case 20:
            msg = _context.sent;
            _context.next = 23;
            return regeneratorRuntime.awrap(yt.search(args.join(" ")));

          case 23:
            videos = _context.sent;
            videos.length = 5;
            _context.t4 = Discord;
            _context.next = 28;
            return regeneratorRuntime.awrap(util.color(client, message, module.exports.name));

          case 28:
            _context.t5 = _context.sent;
            _context.t6 = _context.t4.resolveColor.call(_context.t4, _context.t5);
            _context.t7 = new Date().toISOString();
            _context.t8 = [];
            _context.t9 = "".concat(lang == 'fr' ? "Voici les résultats: " : "Here is the results: ");
            embed = {
              color: _context.t6,
              title: "Youtube",
              timestamp: _context.t7,
              fields: _context.t8,
              description: _context.t9
            };
            videos.forEach(function (element) {
              embed["description"] += "\n**[".concat(element.title, "](").concat(element.url, ")**\n").concat(lang == "fr" ? "Durée:" : "Time:", " ").concat(element.duration_raw, "\n").concat(lang == "fr" ? "Vues:" : "Views:", " ").concat(element.views, "\n");
            });
            msg.edit({
              embeds: [embed]
            });

          case 36:
          case "end":
            return _context.stop();
        }
      }
    });
  }
};