"use strict";

var Discord = require('discord.js');

var _require = require('../../structure/client'),
    bot = _require.bot;

var color_convert = require('color-convert');

var util = require('../../util/index');

module.exports = {
  name: "avatar",
  aliases: ["pic"],
  description: "Voir la photo de profil d'un utilisateur ou de soi-même",
  usage: "-avatar [user]",

  /**
   * 
   * @param {bot} client 
   * @param {Discord.Message} message 
   * @param {String[]} args 
   */
  run: function run(client, message, args, lang, commandName) {
    var la_db, color, user, embed;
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
            user = message.mentions.members.first() || message.guild.members.cache.get(args[0]) || message.member;
            _context.t1 = new Discord.EmbedBuilder().setTitle("".concat(lang == "fr" ? "Voici l'avatar de ".concat(user.user.username) : "Here is the avatar of ".concat(user.user.username))).setImage(user.user.displayAvatarURL({
              dynamic: true,
              size: 4096
            })).setTimestamp();
            _context.next = 14;
            return regeneratorRuntime.awrap(util.color(client, message, module.exports.name));

          case 14:
            _context.t2 = _context.sent;
            embed = _context.t1.setColor.call(_context.t1, _context.t2);
            message.channel.send({
              embeds: [embed]
            });

          case 17:
          case "end":
            return _context.stop();
        }
      }
    });
  }
};