"use strict";

var Discord = require('discord.js');

var color_convert = require('color-convert');

var util = require('../../util/index');

module.exports = {
  name: "ping",
  aliases: ["speed", "latency"],
  description: "Voir la latence du bot",
  usage: "-ping",

  /**
   * 
   * @param {bot} client 
   * @param {Discord.Message} message 
   * @param {String[]} args 
   * @param {*} lang 
   */
  run: function run(client, message, args, lang) {
    var la_db, color, embed1, msg, embed;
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
            _context.t1 = new Discord.EmbedBuilder().setTitle("Calcul").setDescription("Veuillez patientez...");
            _context.next = 13;
            return regeneratorRuntime.awrap(util.color(client, message, module.exports.name));

          case 13:
            _context.t2 = _context.sent;
            embed1 = _context.t1.setColor.call(_context.t1, _context.t2);
            msg = message.channel.send({
              embeds: [embed1]
            });
            _context.t4 = new Discord.EmbedBuilder();
            _context.t5 = {
              name: "API",
              value: "".concat(client.ws.ping, "ms"),
              inline: true
            };
            _context.t6 = "";
            _context.next = 21;
            return regeneratorRuntime.awrap(msg);

          case 21:
            _context.t7 = _context.sent.createdAt;
            _context.t8 = message.createdAt;
            _context.t9 = _context.t7 - _context.t8;
            _context.t10 = _context.t6.concat.call(_context.t6, _context.t9, "ms");
            _context.t11 = {
              name: "Bot",
              value: _context.t10,
              inline: true
            };
            _context.t3 = _context.t4.setFields.call(_context.t4, _context.t5, _context.t11);
            _context.next = 29;
            return regeneratorRuntime.awrap(util.color(client, message, module.exports.name));

          case 29:
            _context.t12 = _context.sent;
            embed = _context.t3.setColor.call(_context.t3, _context.t12);
            _context.next = 33;
            return regeneratorRuntime.awrap(msg);

          case 33:
            _context.t13 = {
              embeds: [embed]
            };

            _context.sent.edit(_context.t13);

          case 35:
          case "end":
            return _context.stop();
        }
      }
    });
  }
};