"use strict";

var Discord = require('discord.js');

var _require = require("mathjs"),
    evaluate = _require.evaluate;

module.exports = {
  name: 'calcul',
  aliases: ['calcul'],
  description: "permet de faire un calcul",
  usage: "-calc <ton calcul>",
  run: function run(client, message, args, lang, commandName) {
    var result;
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
            if (args[0]) {
              _context.next = 7;
              break;
            }

            return _context.abrupt("return", message.reply("".concat(lang == "fr" ? "Veuillez mettre un calcul" : "Please put a calcul")));

          case 7:
            try {
              result = evaluate(args);
            } catch (error) {
              result = "".concat(lang == "fr" ? "Calcul invalide" : "Invalid calcul");
            }

            message.reply("".concat(result))["catch"](console.error);

          case 9:
          case "end":
            return _context.stop();
        }
      }
    });
  }
};