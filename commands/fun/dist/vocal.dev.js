"use strict";

var Discord = require('discord.js');

var _require = require('../../structure/client'),
    bot = _require.bot;

var color_convert = require('color-convert');

var util = require('../../util/index');

module.exports = {
  name: "vocal",
  aliases: ["vocstat", "vocstats", "vc"],
  description: "Voir le nombre de personnes qui sont en vocal",

  /**
   * 
   * @param {bot} client 
   * @param {Discord.Message} message 
   * @param {String[]} args 
   * @param {*} lang 
   */
  run: function run(client, message, args, lang, commandName) {
    var la_db, color, all, vocmute, vocdeaf, embed;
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
            all = message.guild.members.cache.filter(function (m) {
              return m.voice.channel;
            }).size;
            vocmute = message.guild.members.cache.filter(function (m) {
              return m.voice.mute;
            }).size;
            vocdeaf = message.guild.members.cache.filter(function (m) {
              return m.voice.deaf;
            }).size;
            _context.t1 = new Discord.EmbedBuilder().setTitle("Vocal").setDescription("**".concat(lang == 'fr' ? "En vocal" : "In voice", " :** ").concat(all, "\n**").concat(lang == "fr" ? "Mute micro" : "Mute micro", " :** ").concat(vocmute, "\n**").concat(lang == "fr" ? "Mute casque" : "Headphones mute", " :** ").concat(vocdeaf)).setTimestamp();
            _context.next = 16;
            return regeneratorRuntime.awrap(util.color(client, message, module.exports.name));

          case 16:
            _context.t2 = _context.sent;
            embed = _context.t1.setColor.call(_context.t1, _context.t2);
            message.channel.send({
              embeds: [embed]
            });

          case 19:
          case "end":
            return _context.stop();
        }
      }
    });
  }
};