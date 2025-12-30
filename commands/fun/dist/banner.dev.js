"use strict";

var Discord = require('discord.js');

var _require = require('../../structure/client'),
    bot = _require.bot;

var color_convert = require('color-convert');

var util = require('../../util/index');

module.exports = {
  name: "banner",
  description: "Avoir la bannière d'un utilisateur",
  usage: "-banner [user]",

  /**
   * 
   * @param {bot} client 
   * @param {Discord.Message} message 
   * @param {String[]} args 
   */
  run: function run(client, message, args, lang, commandName) {
    var la_db, color, user;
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
            user = message.mentions.members.first() || message.guild.members.cache.get(args[0]) || message.member;

            if (user) {
              _context2.next = 13;
              break;
            }

            return _context2.abrupt("return", message.reply("".concat(lang === "fr" ? "Veuillez me donner un utilisateur valide" : "Please give me a valid user")));

          case 13:
            user.user.fetch().then(function _callee(u) {
              var banner, embed;
              return regeneratorRuntime.async(function _callee$(_context) {
                while (1) {
                  switch (_context.prev = _context.next) {
                    case 0:
                      banner = u.bannerURL({
                        dynamic: true
                      });
                      _context.t0 = new Discord.EmbedBuilder().setTitle("".concat(u.tag)).setImage(banner);
                      _context.next = 4;
                      return regeneratorRuntime.awrap(util.color(client, message, module.exports.name));

                    case 4:
                      _context.t1 = _context.sent;
                      embed = _context.t0.setColor.call(_context.t0, _context.t1);
                      if (!banner) embed.setDescription("".concat(user, " n'a pas de banni\xE8re !"));
                      message.reply({
                        embeds: [embed]
                      });

                    case 8:
                    case "end":
                      return _context.stop();
                  }
                }
              });
            });

          case 14:
          case "end":
            return _context2.stop();
        }
      }
    });
  }
};