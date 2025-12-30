"use strict";

var Discord = require('discord.js');

var _require = require('../../structure/client'),
    bot = _require.bot;

var color_convert = require('color-convert');

var util = require('../../util/index');

module.exports = {
  name: "uptime",
  aliases: ["up", "ut"],
  description: "Voir depuis quand le bot est en ligne",
  usage: "-uptime",

  /**
   * 
   * @param {bot} client 
   * @param {Discord.Message} message 
   * @param {String[]} args 
   * @param {*} lang 
   */
  run: function run(client, message, args, lang, commandName) {
    var la_db, color, embed;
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
            _context.t1 = new Discord.EmbedBuilder().setTitle("Uptime").setDescription("".concat(lang == "fr" ? "Ma dernière connexion était" : "My last login was", " <t:").concat(parseInt(client.readyTimestamp / 1000), ":R>")).setTimestamp();
            _context.next = 13;
            return regeneratorRuntime.awrap(util.color(client, message, module.exports.name));

          case 13:
            _context.t2 = _context.sent;
            embed = _context.t1.setColor.call(_context.t1, _context.t2);
            message.channel.send({
              embeds: [embed]
            });

          case 16:
          case "end":
            return _context.stop();
        }
      }
    });
  }
};