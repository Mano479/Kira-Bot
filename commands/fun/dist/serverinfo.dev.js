"use strict";

var Discord = require('discord.js');

var _require = require('../../structure/client'),
    bot = _require.bot;

var color_convert = require('color-convert');

var util = require('../../util/index');

module.exports = {
  name: "serverinfo",
  aliases: ["si"],
  description: "Voir plusieurs informations sur un serveur",
  usage: "-serverinfo",

  /**
   * 
   * @param {bot} client 
   * @param {Discord.Message} message 
   * @param {String[]} args 
   * @param {*} lang 
   */
  run: function run(client, message, args, lang, commandName) {
    var la_db, color, vocal, ligne, bots, embed;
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
            vocal = message.guild.members.cache.filter(function (m) {
              return m.voice.channel;
            }).size;
            ligne = message.guild.members.cache.filter(function (m) {
              return m.presence;
            }).size;
            bots = 0;
            message.guild.members.cache.forEach(function (m) {
              if (m.user.bot) bots += 1;
            });
            _context.t1 = new Discord.EmbedBuilder().setTitle("".concat(lang == 'fr' ? "Serveur Info" : "Server Info")).setThumbnail(message.guild.iconURL({
              dynamic: true
            }));
            _context.next = 17;
            return regeneratorRuntime.awrap(util.color(client, message, module.exports.name));

          case 17:
            _context.t2 = _context.sent;
            _context.t3 = {
              name: "".concat(lang == "fr" ? "Nom du serveur" : "Name of the server"),
              value: "".concat(message.guild.name),
              inline: false
            };
            _context.t4 = {
              name: "ID",
              value: "".concat(message.guild.id),
              inline: false
            };
            _context.t5 = {
              name: "Owner",
              value: "<@".concat(message.guild.ownerId, ">"),
              inline: false
            };
            _context.t6 = {
              name: "".concat(lang == "fr" ? "Création le" : "Created at"),
              value: "<t:".concat(parseInt(message.guild.createdTimestamp / 1000), ":f>")
            };
            _context.t7 = {
              name: "".concat(lang == "fr" ? "Nombre de membres" : "Number of members"),
              value: "".concat(message.guild.memberCount, " ").concat(lang == 'fr' ? "membres" : "members", "\n").concat(bots, " bots\n").concat(ligne, " ").concat(lang == 'fr' ? "en ligne" : "online", "\n").concat(vocal, " ").concat(lang == 'fr' ? "en vocal" : "in voice channel"),
              inline: false
            };
            _context.t8 = {
              name: "".concat(lang == "fr" ? "Nombre de salons" : "Number of channels"),
              value: "".concat(message.guild.channels.cache.size),
              inline: false
            };
            _context.t9 = {
              name: "".concat(lang == "fr" ? "Nombre d'émoji" : "Number of emoji"),
              value: "".concat(message.guild.emojis.cache.size),
              inline: false
            };
            _context.t10 = {
              name: "Role(s)",
              value: "".concat(message.guild.roles.cache.map(function (r) {
                return r;
              }).join(" ").replace("@everyone", "") || "Aucun"),
              inline: false
            };
            _context.t11 = {
              name: "".concat(lang == "fr" ? "Nombre de boosts" : "Number of boosts"),
              value: "".concat(message.guild.premiumSubscriptionCount || "".concat(lang == "fr" ? "Aucun" : "No"), " boost(s)"),
              inline: false
            };
            embed = _context.t1.setColor.call(_context.t1, _context.t2).addFields(_context.t3, _context.t4, _context.t5, _context.t6, _context.t7, _context.t8, _context.t9, _context.t10, _context.t11).setTimestamp();
            message.channel.send({
              embeds: [embed]
            });

          case 29:
          case "end":
            return _context.stop();
        }
      }
    });
  }
};