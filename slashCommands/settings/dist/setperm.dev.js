"use strict";

var _require = require('lodash'),
    inRange = _require.inRange;

var util = require('../../util/index');

var liste = {
  "1": "perm1",
  "2": "perm2",
  "3": "perm3",
  "4": "perm4",
  "5": "perm5",
  "gw": "permGw",
  "ban": "permBan",
  "kick": "permKick",
  "giveaway": "permGw"
};
module.exports = {
  name: 'setperm',
  aliases: ["setpermissions", "setpermission"],
  description: "Changer une permission",
  usage: "-setperm <add/remove> <permissions> <role/user>",
  options: [{
    StringChoices: {
      name: "choix",
      description: "Ajoute ou supprime une permission a un rôle / utilisateur",
      choices: [{
        name: "add",
        value: "add"
      }, {
        name: "remove",
        value: "remove"
      }],
      required: true
    }
  }],
  run: function run(client, interaction, args, lang) {
    var la_db_settings, la_db_permissions, role, user, perm, res, _perm, _res, _perm2, _res2, _perm3, _res3, _perm4, _res4, _perm5, _res5, _perm6, _res6, _perm7, _res7, _perm8, _res8, _perm9, _res9, _perm10, _res10, _perm11, _res11, _perm12, _res12, _perm13, _res13, _perm14, _res14, _perm15, _res15, _perm16, _res16, _perm17, _res17, _role, _user, _perm18, _res18, _perm19, _res19, _perm20, _res20, _perm21, _res21, _perm22, _res22, _perm23, _res23, _perm24, _res24, _perm25, _res25, _perm26, _res26, _perm27, _res27, _perm28, _res28, _perm29, _res29, _perm30, _res30, _perm31, _res31, _perm32, _res32, _perm33, _res33, _perm34, _res34, _perm35, _res35;

    return regeneratorRuntime.async(function run$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            _context.next = 2;
            return regeneratorRuntime.awrap(client.database.Settings.findOne({
              where: {
                guild_id: interaction.guild.id
              }
            }));

          case 2:
            la_db_settings = _context.sent;

            if (!JSON.parse(la_db_settings.get("owner")).includes(interaction.author.id)) {
              _context.next = 610;
              break;
            }

            _context.next = 6;
            return regeneratorRuntime.awrap(client.database.Permissions.findOne({
              wher: {
                guild_id: interaction.guild.id
              }
            }));

          case 6:
            la_db_permissions = _context.sent;

            if (!(args[0] == "add")) {
              _context.next = 307;
              break;
            }

            if (!liste[args[1]]) {
              _context.next = 304;
              break;
            }

            role = interaction.mentions.roles.first() || interaction.guild.roles.cache.get(args[2]);

            if (role) {
              _context.next = 160;
              break;
            }

            user = interaction.mentions.members.first() || interaction.guild.members.cache.get(args[2]);

            if (user) {
              _context.next = 16;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "Mauvaise utilisation: " + la_db_settings.prefix + "setperm <add/remove> <1/2/3/4/5/giveaway/kick/ban> <role/user>" : "Bad use: " + la_db_settings.prefix + "setperm <1/2/3/4/5/giveaway/kick/ban> <role/user>")
            }));

          case 16:
            if (!(args[1] == "1")) {
              _context.next = 32;
              break;
            }

            perm = JSON.parse(la_db_permissions.get("perm1"));

            if (!perm[0].users.includes(user.id)) {
              _context.next = 20;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user.user.username, " a d\xE9j\xE0 cette permission") : "".concat(user.user.username, " already has this permission"))
            }));

          case 20:
            res = "[{\"roles\": [";
            perm[0].roles.forEach(function (element) {
              res += "\"".concat(element, "\",");
            });
            if (res.charAt(res.length - 1) == ",") res = res.slice(0, -1);
            res += "], \"users\": [";
            perm[0].users.forEach(function (element) {
              res += "\"".concat(element, "\",");
            });
            res += "\"".concat(user.id, "\"]");
            res += '}]';
            console.log(res);
            client.database.Permissions.update({
              perm1: res
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 1") : "".concat(user, " successfully added to permission 1"))
            }));

          case 32:
            if (!(args[1] == "2")) {
              _context.next = 48;
              break;
            }

            _perm = JSON.parse(la_db_permissions.get("perm2"));

            if (!_perm[0].users.includes(user.id)) {
              _context.next = 36;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user.user.username, " a d\xE9j\xE0 cette permission") : "".concat(user.user.username, " already has this permission"))
            }));

          case 36:
            _res = "[{\"roles\": [";

            _perm[0].roles.forEach(function (element) {
              _res += "\"".concat(element, "\",");
            });

            if (_res.charAt(_res.length - 1) == ",") _res = _res.slice(0, -1);
            _res += "], \"users\": [";

            _perm[0].users.forEach(function (element) {
              _res += "\"".concat(element, "\",");
            });

            _res += "\"".concat(user.id, "\"]");
            _res += '}]';
            console.log(_res);
            client.database.Permissions.update({
              perm2: _res
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 2") : "".concat(user, " successfully added to permission 2"))
            }));

          case 48:
            if (!(args[1] == "3")) {
              _context.next = 64;
              break;
            }

            _perm2 = JSON.parse(la_db_permissions.get("perm3"));

            if (!_perm2[0].users.includes(user.id)) {
              _context.next = 52;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user.user.username, " a d\xE9j\xE0 cette permission") : "".concat(user.user.username, " already has this permission"))
            }));

          case 52:
            _res2 = "[{\"roles\": [";

            _perm2[0].roles.forEach(function (element) {
              _res2 += "\"".concat(element, "\",");
            });

            if (_res2.charAt(_res2.length - 1) == ",") _res2 = _res2.slice(0, -1);
            _res2 += "], \"users\": [";

            _perm2[0].users.forEach(function (element) {
              _res2 += "\"".concat(element, "\",");
            });

            _res2 += "\"".concat(user.id, "\"]");
            _res2 += '}]';
            console.log(_res2);
            client.database.Permissions.update({
              perm3: _res2
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 3") : "".concat(user, " successfully added to permission 3"))
            }));

          case 64:
            if (!(args[1] == "4")) {
              _context.next = 80;
              break;
            }

            _perm3 = JSON.parse(la_db_permissions.get("perm4"));

            if (!_perm3[0].users.includes(user.id)) {
              _context.next = 68;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user.user.username, " a d\xE9j\xE0 cette permission") : "".concat(user.user.username, " already has this permission"))
            }));

          case 68:
            _res3 = "[{\"roles\": [";

            _perm3[0].roles.forEach(function (element) {
              _res3 += "\"".concat(element, "\",");
            });

            if (_res3.charAt(_res3.length - 1) == ",") _res3 = _res3.slice(0, -1);
            _res3 += "], \"users\": [";

            _perm3[0].users.forEach(function (element) {
              _res3 += "\"".concat(element, "\",");
            });

            _res3 += "\"".concat(user.id, "\"]");
            _res3 += '}]';
            console.log(_res3);
            client.database.Permissions.update({
              perm4: _res3
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 4") : "".concat(user, " successfully added to permission 4"))
            }));

          case 80:
            if (!(args[1] == '5')) {
              _context.next = 96;
              break;
            }

            _perm4 = JSON.parse(la_db_permissions.get("perm5"));

            if (!_perm4[0].users.includes(user.id)) {
              _context.next = 84;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user.user.username, " a d\xE9j\xE0 cette permission") : "".concat(user.user.username, " already has this permission"))
            }));

          case 84:
            _res4 = "[{\"roles\": [";

            _perm4[0].roles.forEach(function (element) {
              _res4 += "\"".concat(element, "\",");
            });

            if (_res4.charAt(_res4.length - 1) == ",") _res4 = _res4.slice(0, -1);
            _res4 += "], \"users\": [";

            _perm4[0].users.forEach(function (element) {
              _res4 += "\"".concat(element, "\",");
            });

            _res4 += "\"".concat(user.id, "\"]");
            _res4 += '}]';
            console.log(_res4);
            client.database.Permissions.update({
              perm5: _res4
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 5") : "".concat(user, " successfully added to permission 5"))
            }));

          case 96:
            if (!(args[1].toLowerCase() == "giveaway")) {
              _context.next = 112;
              break;
            }

            _perm5 = JSON.parse(la_db_permissions.get("permGw"));

            if (!_perm5[0].users.includes(user.id)) {
              _context.next = 100;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user.user.username, " a d\xE9j\xE0 cette permission") : "".concat(user.user.username, " already has this permission"))
            }));

          case 100:
            _res5 = "[{\"roles\": [";

            _perm5[0].roles.forEach(function (element) {
              _res5 += "\"".concat(element, "\",");
            });

            if (_res5.charAt(_res5.length - 1) == ",") _res5 = _res5.slice(0, -1);
            _res5 += "], \"users\": [";

            _perm5[0].users.forEach(function (element) {
              _res5 += "\"".concat(element, "\",");
            });

            _res5 += "\"".concat(user.id, "\"]");
            _res5 += '}]';
            console.log(_res5);
            client.database.Permissions.update({
              permGw: _res5
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission giveaway") : "".concat(user, " successfully added to permission giveaway"))
            }));

          case 112:
            if (!(args[1].toLowerCase() == "gw")) {
              _context.next = 128;
              break;
            }

            _perm6 = JSON.parse(la_db_permissions.get("permGw"));

            if (!_perm6[0].users.includes(user.id)) {
              _context.next = 116;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user.user.username, " a d\xE9j\xE0 cette permission") : "".concat(user.user.username, " already has this permission"))
            }));

          case 116:
            _res6 = "[{\"roles\": [";

            _perm6[0].roles.forEach(function (element) {
              _res6 += "\"".concat(element, "\",");
            });

            if (_res6.charAt(_res6.length - 1) == ",") _res6 = _res6.slice(0, -1);
            _res6 += "], \"users\": [";

            _perm6[0].users.forEach(function (element) {
              _res6 += "\"".concat(element, "\",");
            });

            _res6 += "\"".concat(user.id, "\"]");
            _res6 += '}]';
            console.log(_res6);
            client.database.Permissions.update({
              permGw: _res6
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission giveaway") : "".concat(user, " successfully added to permission giveaway"))
            }));

          case 128:
            if (!(args[1].toLowerCase() == "kick")) {
              _context.next = 144;
              break;
            }

            _perm7 = JSON.parse(la_db_permissions.get("permKick"));

            if (!_perm7[0].users.includes(user.id)) {
              _context.next = 132;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user.user.username, " a d\xE9j\xE0 cette permission") : "".concat(user.user.username, " already has this permission"))
            }));

          case 132:
            _res7 = "[{\"roles\": [";

            _perm7[0].roles.forEach(function (element) {
              _res7 += "\"".concat(element, "\",");
            });

            if (_res7.charAt(_res7.length - 1) == ",") _res7 = _res7.slice(0, -1);
            _res7 += "], \"users\": [";

            _perm7[0].users.forEach(function (element) {
              _res7 += "\"".concat(element, "\",");
            });

            _res7 += "\"".concat(user.id, "\"]");
            _res7 += '}]';
            console.log(_res7);
            client.database.Permissions.update({
              permKick: _res7
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission kick") : "".concat(user, " successfully added to permission kick"))
            }));

          case 144:
            if (!(args[1].toLowerCase() == 'ban')) {
              _context.next = 158;
              break;
            }

            _perm8 = JSON.parse(la_db_permissions.get("permBan"));

            if (!_perm8[0].users.includes(user.id)) {
              _context.next = 148;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user.user.username, " a d\xE9j\xE0 cette permission") : "".concat(user.user.username, " already has this permission"))
            }));

          case 148:
            _res8 = "[{\"roles\": [";

            _perm8[0].roles.forEach(function (element) {
              _res8 += "\"".concat(element, "\",");
            });

            if (_res8.charAt(_res8.length - 1) == ",") _res8 = _res8.slice(0, -1);
            _res8 += "], \"users\": [";

            _perm8[0].users.forEach(function (element) {
              _res8 += "\"".concat(element, "\",");
            });

            _res8 += "\"".concat(user.id, "\"]");
            _res8 += '}]';
            console.log(_res8);
            client.database.Permissions.update({
              permBan: _res8
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission ban") : "".concat(user, " successfully added to permission ban"))
            }));

          case 158:
            _context.next = 302;
            break;

          case 160:
            if (!(args[1] == "1")) {
              _context.next = 176;
              break;
            }

            _perm9 = JSON.parse(la_db_permissions.get("perm1"));

            if (!_perm9[0].roles.includes(role.id)) {
              _context.next = 164;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role.name, " a d\xE9j\xE0 cette permission") : "".concat(role.name, " already has this permission"))
            }));

          case 164:
            _res9 = "[{\"roles\": [";

            _perm9[0].roles.forEach(function (element) {
              _res9 += "\"".concat(element, "\",");
            });

            _res9 += "\"".concat(role.id, "\"");
            _res9 += "], \"users\": [";

            _perm9[0].users.forEach(function (element) {
              _res9 += "\"".concat(element, "\",");
            });

            if (_res9.charAt(_res9.length - 1) == ",") _res9 = _res9.slice(0, -1);
            _res9 += ']}]';
            console.log(_res9);
            client.database.Permissions.update({
              perm1: _res9
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 1") : "".concat(role, " successfully added to permission 1"))
            }));

          case 176:
            if (!(args[1] == "2")) {
              _context.next = 192;
              break;
            }

            _perm10 = JSON.parse(la_db_permissions.get("perm2"));

            if (!_perm10[0].roles.includes(role.id)) {
              _context.next = 180;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role.name, " a d\xE9j\xE0 cette permission") : "".concat(role.name, " already has this permission"))
            }));

          case 180:
            _res10 = "[{\"roles\": [";

            _perm10[0].roles.forEach(function (element) {
              _res10 += "\"".concat(element, "\",");
            });

            _res10 += "\"".concat(role.id, "\"");
            _res10 += "], \"users\": [";

            _perm10[0].users.forEach(function (element) {
              _res10 += "\"".concat(element, "\",");
            });

            if (_res10.charAt(_res10.length - 1) == ",") _res10 = _res10.slice(0, -1);
            _res10 += ']}]';
            console.log(_res10);
            client.database.Permissions.update({
              perm2: _res10
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 2") : "".concat(role, " successfully added to permission 2"))
            }));

          case 192:
            if (!(args[1] == "3")) {
              _context.next = 208;
              break;
            }

            _perm11 = JSON.parse(la_db_permissions.get("perm3"));

            if (!_perm11[0].roles.includes(role.id)) {
              _context.next = 196;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role.name, " a d\xE9j\xE0 cette permission") : "".concat(role.name, " already has this permission"))
            }));

          case 196:
            _res11 = "[{\"roles\": [";

            _perm11[0].roles.forEach(function (element) {
              _res11 += "\"".concat(element, "\",");
            });

            _res11 += "\"".concat(role.id, "\"");
            _res11 += "], \"users\": [";

            _perm11[0].users.forEach(function (element) {
              _res11 += "\"".concat(element, "\",");
            });

            if (_res11.charAt(_res11.length - 1) == ",") _res11 = _res11.slice(0, -1);
            _res11 += ']}]';
            console.log(_res11);
            client.database.Permissions.update({
              perm3: _res11
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 3") : "".concat(role, " successfully added to permission 3"))
            }));

          case 208:
            if (!(args[1] == "4")) {
              _context.next = 224;
              break;
            }

            _perm12 = JSON.parse(la_db_permissions.get("perm4"));

            if (!_perm12[0].roles.includes(role.id)) {
              _context.next = 212;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role.name, " a d\xE9j\xE0 cette permission") : "".concat(role.name, " already has this permission"))
            }));

          case 212:
            _res12 = "[{\"roles\": [";

            _perm12[0].roles.forEach(function (element) {
              _res12 += "\"".concat(element, "\",");
            });

            _res12 += "\"".concat(role.id, "\"");
            _res12 += "], \"users\": [";

            _perm12[0].users.forEach(function (element) {
              _res12 += "\"".concat(element, "\",");
            });

            if (_res12.charAt(_res12.length - 1) == ",") _res12 = _res12.slice(0, -1);
            _res12 += ']}]';
            console.log(_res12);
            client.database.Permissions.update({
              perm4: _res12
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 4") : "".concat(role, " successfully added to permission 4"))
            }));

          case 224:
            if (!(args[1] == "5")) {
              _context.next = 240;
              break;
            }

            _perm13 = JSON.parse(la_db_permissions.get("perm5"));

            if (!_perm13[0].roles.includes(role.id)) {
              _context.next = 228;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role.name, " a d\xE9j\xE0 cette permission") : "".concat(role.name, " already has this permission"))
            }));

          case 228:
            _res13 = "[{\"roles\": [";

            _perm13[0].roles.forEach(function (element) {
              _res13 += "\"".concat(element, "\",");
            });

            _res13 += "\"".concat(role.id, "\"");
            _res13 += "], \"users\": [";

            _perm13[0].users.forEach(function (element) {
              _res13 += "\"".concat(element, "\",");
            });

            if (_res13.charAt(_res13.length - 1) == ",") _res13 = _res13.slice(0, -1);
            _res13 += ']}]';
            console.log(_res13);
            client.database.Permissions.update({
              perm5: _res13
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 5") : "".concat(role, " successfully added to permission 5"))
            }));

          case 240:
            if (!(args[1].toLowerCase() == "giveaway")) {
              _context.next = 256;
              break;
            }

            _perm14 = JSON.parse(la_db_permissions.get("permGw"));

            if (!_perm14[0].roles.includes(role.id)) {
              _context.next = 244;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role.name, " a d\xE9j\xE0 cette permission") : "".concat(role.name, " already has this permission"))
            }));

          case 244:
            _res14 = "[{\"roles\": [";

            _perm14[0].roles.forEach(function (element) {
              _res14 += "\"".concat(element, "\",");
            });

            _res14 += "\"".concat(role.id, "\"");
            _res14 += "], \"users\": [";

            _perm14[0].users.forEach(function (element) {
              _res14 += "\"".concat(element, "\",");
            });

            if (_res14.charAt(_res14.length - 1) == ",") _res14 = _res14.slice(0, -1);
            _res14 += ']}]';
            console.log(_res14);
            client.database.Permissions.update({
              permGw: _res14
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission giveaway") : "".concat(role, " successfully added to permission giveaway"))
            }));

          case 256:
            if (!(args[1].toLowerCase() == "gw")) {
              _context.next = 272;
              break;
            }

            _perm15 = JSON.parse(la_db_permissions.get("permGw"));

            if (!_perm15[0].roles.includes(role.id)) {
              _context.next = 260;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role.name, " a d\xE9j\xE0 cette permission") : "".concat(role.name, " already has this permission"))
            }));

          case 260:
            _res15 = "[{\"roles\": [";

            _perm15[0].roles.forEach(function (element) {
              _res15 += "\"".concat(element, "\",");
            });

            _res15 += "\"".concat(role.id, "\"");
            _res15 += "], \"users\": [";

            _perm15[0].users.forEach(function (element) {
              _res15 += "\"".concat(element, "\",");
            });

            if (_res15.charAt(_res15.length - 1) == ",") _res15 = _res15.slice(0, -1);
            _res15 += ']}]';
            console.log(_res15);
            client.database.Permissions.update({
              permGw: _res15
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission giveaway") : "".concat(role, " successfully added to permission giveaway"))
            }));

          case 272:
            if (!(args[1].toLowerCase() == "kick")) {
              _context.next = 288;
              break;
            }

            _perm16 = JSON.parse(la_db_permissions.get("permKick"));

            if (!_perm16[0].roles.includes(role.id)) {
              _context.next = 276;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role.name, " a d\xE9j\xE0 cette permission") : "".concat(role.name, " already has this permission"))
            }));

          case 276:
            _res16 = "[{\"roles\": [";

            _perm16[0].roles.forEach(function (element) {
              _res16 += "\"".concat(element, "\",");
            });

            _res16 += "\"".concat(role.id, "\"");
            _res16 += "], \"users\": [";

            _perm16[0].users.forEach(function (element) {
              _res16 += "\"".concat(element, "\",");
            });

            if (_res16.charAt(_res16.length - 1) == ",") _res16 = _res16.slice(0, -1);
            _res16 += ']}]';
            console.log(_res16);
            client.database.Permissions.update({
              permKick: _res16
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission kick") : "".concat(role, " successfully added to permission kick"))
            }));

          case 288:
            if (!(args[1].toLowerCase() == "ban")) {
              _context.next = 302;
              break;
            }

            _perm17 = JSON.parse(la_db_permissions.get("permBan"));

            if (!_perm17[0].roles.includes(role.id)) {
              _context.next = 292;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role.name, " a d\xE9j\xE0 cette permission") : "".concat(role.name, " already has this permission"))
            }));

          case 292:
            _res17 = "[{\"roles\": [";

            _perm17[0].roles.forEach(function (element) {
              _res17 += "\"".concat(element, "\",");
            });

            _res17 += "\"".concat(role.id, "\"");
            _res17 += "], \"users\": [";

            _perm17[0].users.forEach(function (element) {
              _res17 += "\"".concat(element, "\",");
            });

            if (_res17.charAt(_res17.length - 1) == ",") _res17 = _res17.slice(0, -1);
            _res17 += ']}]';
            console.log(_res17);
            client.database.Permissions.update({
              permBan: _res17
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission ban") : "".concat(role, " successfully added to permission ban"))
            }));

          case 302:
            _context.next = 305;
            break;

          case 304:
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "Mauvaise utilisation: " + la_db_settings.prefix + "setperm <add/remove> <1/2/3/4/5/giveaway/kick/ban> <role/utilisateur>" : "Bad use: " + la_db_settings.prefix + "setperm <add/remove> <1/2/3/4/5/giveaway/kick/ban> <role/user>")
            }));

          case 305:
            _context.next = 608;
            break;

          case 307:
            if (!(args[0] == "remove")) {
              _context.next = 607;
              break;
            }

            if (!liste[args[1]]) {
              _context.next = 604;
              break;
            }

            _role = interaction.mentions.roles.first() || interaction.guild.roles.cache.get(args[2]);

            if (_role) {
              _context.next = 460;
              break;
            }

            _user = interaction.mentions.members.first() || interaction.guild.members.cache.get(args[2]);

            if (_user) {
              _context.next = 316;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "Mauvaise utilisation: " + la_db_settings.prefix + "setperm <add/remove> <1/2/3/4/5/giveaway/kick/ban> <role/user>" : "Bad use: " + la_db_settings.prefix + "setperm <1/2/3/4/5/giveaway/kick/ban> <role/user>")
            }));

          case 316:
            if (!(args[1] == "1")) {
              _context.next = 332;
              break;
            }

            _perm18 = JSON.parse(la_db_permissions.get("perm1"));

            if (_perm18[0].users.includes(_user.id)) {
              _context.next = 320;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user.user.username, " n'a pas cette permission") : "".concat(_user.user.username, " hasn't this permission"))
            }));

          case 320:
            _res18 = "[{\"roles\": [";

            _perm18[0].roles.forEach(function (element) {
              _res18 += "\"".concat(element, "\",");
            });

            if (_res18.charAt(_res18.length - 1) == ",") _res18 = _res18.slice(0, -1);
            _res18 += "], \"users\": [";

            _perm18[0].users.forEach(function (element) {
              if (element == _user.id) {} else _res18 += "\"".concat(element, "\",");
            });

            if (_res18.charAt(_res18.length - 1) == ",") _res18 = _res18.slice(0, -1);
            _res18 += ']}]';
            console.log(_res18);
            client.database.Permissions.update({
              perm1: _res18
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 1") : "".concat(_user, " successfully added to permission 1"))
            }));

          case 332:
            if (!(args[1] == "2")) {
              _context.next = 348;
              break;
            }

            _perm19 = JSON.parse(la_db_permissions.get("perm2"));

            if (_perm19[0].users.includes(_user.id)) {
              _context.next = 336;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user.user.username, " n'a pas cette permission") : "".concat(_user.user.username, " hasn't this permission"))
            }));

          case 336:
            _res19 = "[{\"roles\": [";

            _perm19[0].roles.forEach(function (element) {
              _res19 += "\"".concat(element, "\",");
            });

            if (_res19.charAt(_res19.length - 1) == ",") _res19 = _res19.slice(0, -1);
            _res19 += "], \"users\": [";

            _perm19[0].users.forEach(function (element) {
              if (element == _user.id) {} else _res19 += "\"".concat(element, "\",");
            });

            if (_res19.charAt(_res19.length - 1) == ",") _res19 = _res19.slice(0, -1);
            _res19 += ']}]';
            console.log(_res19);
            client.database.Permissions.update({
              perm2: _res19
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 2") : "".concat(_user, " successfully added to permission 2"))
            }));

          case 348:
            if (!(args[1] == "3")) {
              _context.next = 364;
              break;
            }

            _perm20 = JSON.parse(la_db_permissions.get("perm3"));

            if (_perm20[0].users.includes(_user.id)) {
              _context.next = 352;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user.user.username, " n'a pas cette permission") : "".concat(_user.user.username, " hasn't this permission"))
            }));

          case 352:
            _res20 = "[{\"roles\": [";

            _perm20[0].roles.forEach(function (element) {
              _res20 += "\"".concat(element, "\",");
            });

            if (_res20.charAt(_res20.length - 1) == ",") _res20 = _res20.slice(0, -1);
            _res20 += "], \"users\": [";

            _perm20[0].users.forEach(function (element) {
              if (element == _user.id) {} else _res20 += "\"".concat(element, "\",");
            });

            if (_res20.charAt(_res20.length - 1) == ",") _res20 = _res20.slice(0, -1);
            _res20 += ']}]';
            console.log(_res20);
            client.database.Permissions.update({
              perm3: _res20
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 3") : "".concat(_user, " successfully added to permission 3"))
            }));

          case 364:
            if (!(args[1] == "4")) {
              _context.next = 380;
              break;
            }

            _perm21 = JSON.parse(la_db_permissions.get("perm4"));

            if (_perm21[0].users.includes(_user.id)) {
              _context.next = 368;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user.user.username, " n'a pas cette permission") : "".concat(_user.user.username, " hasn't this permission"))
            }));

          case 368:
            _res21 = "[{\"roles\": [";

            _perm21[0].roles.forEach(function (element) {
              _res21 += "\"".concat(element, "\",");
            });

            if (_res21.charAt(_res21.length - 1) == ",") _res21 = _res21.slice(0, -1);
            _res21 += "], \"users\": [";

            _perm21[0].users.forEach(function (element) {
              if (element == _user.id) {} else _res21 += "\"".concat(element, "\",");
            });

            if (_res21.charAt(_res21.length - 1) == ",") _res21 = _res21.slice(0, -1);
            _res21 += ']}]';
            console.log(_res21);
            client.database.Permissions.update({
              perm4: _res21
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 4") : "".concat(_user, " successfully added to permission 4"))
            }));

          case 380:
            if (!(args[1] == "5")) {
              _context.next = 396;
              break;
            }

            _perm22 = JSON.parse(la_db_permissions.get("perm5"));

            if (_perm22[0].users.includes(_user.id)) {
              _context.next = 384;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user.user.username, " n'a pas cette permission") : "".concat(_user.user.username, " hasn't this permission"))
            }));

          case 384:
            _res22 = "[{\"roles\": [";

            _perm22[0].roles.forEach(function (element) {
              _res22 += "\"".concat(element, "\",");
            });

            if (_res22.charAt(_res22.length - 1) == ",") _res22 = _res22.slice(0, -1);
            _res22 += "], \"users\": [";

            _perm22[0].users.forEach(function (element) {
              if (element == _user.id) {} else _res22 += "\"".concat(element, "\",");
            });

            if (_res22.charAt(_res22.length - 1) == ",") _res22 = _res22.slice(0, -1);
            _res22 += ']}]';
            console.log(_res22);
            client.database.Permissions.update({
              perm5: _res22
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 5") : "".concat(_user, " successfully added to permission 5"))
            }));

          case 396:
            if (!(args[1].toLowerCase() == "giveaway")) {
              _context.next = 412;
              break;
            }

            _perm23 = JSON.parse(la_db_permissions.get("permGw"));

            if (_perm23[0].users.includes(_user.id)) {
              _context.next = 400;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user.user.username, " n'a pas cette permission") : "".concat(_user.user.username, " hasn't this permission"))
            }));

          case 400:
            _res23 = "[{\"roles\": [";

            _perm23[0].roles.forEach(function (element) {
              _res23 += "\"".concat(element, "\",");
            });

            if (_res23.charAt(_res23.length - 1) == ",") _res23 = _res23.slice(0, -1);
            _res23 += "], \"users\": [";

            _perm23[0].users.forEach(function (element) {
              if (element == _user.id) {} else _res23 += "\"".concat(element, "\",");
            });

            if (_res23.charAt(_res23.length - 1) == ",") _res23 = _res23.slice(0, -1);
            _res23 += ']}]';
            console.log(_res23);
            client.database.Permissions.update({
              permGw: _res23
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission giveaway") : "".concat(_user, " successfully added to permission giveaway"))
            }));

          case 412:
            if (!(args[1].toLowerCase() == "gw")) {
              _context.next = 428;
              break;
            }

            _perm24 = JSON.parse(la_db_permissions.get("permGw"));

            if (_perm24[0].users.includes(_user.id)) {
              _context.next = 416;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user.user.username, " n'a pas cette permission") : "".concat(_user.user.username, " hasn't this permission"))
            }));

          case 416:
            _res24 = "[{\"roles\": [";

            _perm24[0].roles.forEach(function (element) {
              _res24 += "\"".concat(element, "\",");
            });

            if (_res24.charAt(_res24.length - 1) == ",") _res24 = _res24.slice(0, -1);
            _res24 += "], \"users\": [";

            _perm24[0].users.forEach(function (element) {
              if (element == _user.id) {} else _res24 += "\"".concat(element, "\",");
            });

            if (_res24.charAt(_res24.length - 1) == ",") _res24 = _res24.slice(0, -1);
            _res24 += ']}]';
            console.log(_res24);
            client.database.Permissions.update({
              permGw: _res24
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission giveaway") : "".concat(_user, " successfully added to permission giveaway"))
            }));

          case 428:
            if (!(args[1].toLowerCase() == "Kick")) {
              _context.next = 444;
              break;
            }

            _perm25 = JSON.parse(la_db_permissions.get("permKick"));

            if (_perm25[0].users.includes(_user.id)) {
              _context.next = 432;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user.user.username, " n'a pas cette permission") : "".concat(_user.user.username, " hasn't this permission"))
            }));

          case 432:
            _res25 = "[{\"roles\": [";

            _perm25[0].roles.forEach(function (element) {
              _res25 += "\"".concat(element, "\",");
            });

            if (_res25.charAt(_res25.length - 1) == ",") _res25 = _res25.slice(0, -1);
            _res25 += "], \"users\": [";

            _perm25[0].users.forEach(function (element) {
              if (element == _user.id) {} else _res25 += "\"".concat(element, "\",");
            });

            if (_res25.charAt(_res25.length - 1) == ",") _res25 = _res25.slice(0, -1);
            _res25 += ']}]';
            console.log(_res25);
            client.database.Permissions.update({
              permKick: _res25
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission kick") : "".concat(_user, " successfully added to permission kick"))
            }));

          case 444:
            if (!(args[1].toLowerCase() == "ban")) {
              _context.next = 458;
              break;
            }

            _perm26 = JSON.parse(la_db_permissions.get("permBan"));

            if (_perm26[0].users.includes(_user.id)) {
              _context.next = 448;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user.user.username, " n'a pas cette permission") : "".concat(_user.user.username, " hasn't this permission"))
            }));

          case 448:
            _res26 = "[{\"roles\": [";

            _perm26[0].roles.forEach(function (element) {
              _res26 += "\"".concat(element, "\",");
            });

            if (_res26.charAt(_res26.length - 1) == ",") _res26 = _res26.slice(0, -1);
            _res26 += "], \"users\": [";

            _perm26[0].users.forEach(function (element) {
              if (element == _user.id) {} else _res26 += "\"".concat(element, "\",");
            });

            if (_res26.charAt(_res26.length - 1) == ",") _res26 = _res26.slice(0, -1);
            _res26 += ']}]';
            console.log(_res26);
            client.database.Permissions.update({
              permBan: _res26
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_user, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission ban") : "".concat(_user, " successfully added to permission ban"))
            }));

          case 458:
            _context.next = 602;
            break;

          case 460:
            if (!(args[1] == "1")) {
              _context.next = 476;
              break;
            }

            _perm27 = JSON.parse(la_db_permissions.get("perm1"));

            if (_perm27[0].roles.includes(_role.id)) {
              _context.next = 464;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role.name, " n'a pas cette permission") : "".concat(_role.name, " hasn't this permission"))
            }));

          case 464:
            _res27 = "[{\"roles\": [";

            _perm27[0].roles.forEach(function (element) {
              if (element == _role.id) {} else _res27 += "\"".concat(element, "\",");
            });

            if (_res27.charAt(_res27.length - 1) == ",") _res27 = _res27.slice(0, -1);
            _res27 += "], \"users\": [";

            _perm27[0].users.forEach(function (element) {
              _res27 += "\"".concat(element, "\",");
            });

            if (_res27.charAt(_res27.length - 1) == ",") _res27 = _res27.slice(0, -1);
            _res27 += ']}]';
            console.log(_res27);
            client.database.Permissions.update({
              perm1: _res27
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 1") : "".concat(_role, " successfully added to permission 1"))
            }));

          case 476:
            if (!(args[1] == "2")) {
              _context.next = 492;
              break;
            }

            _perm28 = JSON.parse(la_db_permissions.get("perm2"));

            if (_perm28[0].roles.includes(_role.id)) {
              _context.next = 480;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role.name, " n'a pas cette permission") : "".concat(_role.name, " hasn't this permission"))
            }));

          case 480:
            _res28 = "[{\"roles\": [";

            _perm28[0].roles.forEach(function (element) {
              if (element == _role.id) {} else _res28 += "\"".concat(element, "\",");
            });

            if (_res28.charAt(_res28.length - 1) == ",") _res28 = _res28.slice(0, -1);
            _res28 += "], \"users\": [";

            _perm28[0].users.forEach(function (element) {
              _res28 += "\"".concat(element, "\",");
            });

            if (_res28.charAt(_res28.length - 1) == ",") _res28 = _res28.slice(0, -1);
            _res28 += ']}]';
            console.log(_res28);
            client.database.Permissions.update({
              perm2: _res28
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 2") : "".concat(_role, " successfully added to permission 2"))
            }));

          case 492:
            if (!(args[1] == "3")) {
              _context.next = 508;
              break;
            }

            _perm29 = JSON.parse(la_db_permissions.get("perm3"));

            if (_perm29[0].roles.includes(_role.id)) {
              _context.next = 496;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role.name, " n'a pas cette permission") : "".concat(_role.name, " hasn't this permission"))
            }));

          case 496:
            _res29 = "[{\"roles\": [";

            _perm29[0].roles.forEach(function (element) {
              if (element == _role.id) {} else _res29 += "\"".concat(element, "\",");
            });

            if (_res29.charAt(_res29.length - 1) == ",") _res29 = _res29.slice(0, -1);
            _res29 += "], \"users\": [";

            _perm29[0].users.forEach(function (element) {
              _res29 += "\"".concat(element, "\",");
            });

            if (_res29.charAt(_res29.length - 1) == ",") _res29 = _res29.slice(0, -1);
            _res29 += ']}]';
            console.log(_res29);
            client.database.Permissions.update({
              perm3: _res29
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 3") : "".concat(_role, " successfully added to permission 3"))
            }));

          case 508:
            if (!(args[1] == "4")) {
              _context.next = 524;
              break;
            }

            _perm30 = JSON.parse(la_db_permissions.get("perm4"));

            if (_perm30[0].roles.includes(_role.id)) {
              _context.next = 512;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role.name, " n'a pas cette permission") : "".concat(_role.name, " hasn't this permission"))
            }));

          case 512:
            _res30 = "[{\"roles\": [";

            _perm30[0].roles.forEach(function (element) {
              if (element == _role.id) {} else _res30 += "\"".concat(element, "\",");
            });

            if (_res30.charAt(_res30.length - 1) == ",") _res30 = _res30.slice(0, -1);
            _res30 += "], \"users\": [";

            _perm30[0].users.forEach(function (element) {
              _res30 += "\"".concat(element, "\",");
            });

            if (_res30.charAt(_res30.length - 1) == ",") _res30 = _res30.slice(0, -1);
            _res30 += ']}]';
            console.log(_res30);
            client.database.Permissions.update({
              perm4: _res30
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 4") : "".concat(_role, " successfully added to permission 4"))
            }));

          case 524:
            if (!(args[1] == "5")) {
              _context.next = 540;
              break;
            }

            _perm31 = JSON.parse(la_db_permissions.get("perm5"));

            if (_perm31[0].roles.includes(_role.id)) {
              _context.next = 528;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role.name, " n'a pas cette permission") : "".concat(_role.name, " hasn't this permission"))
            }));

          case 528:
            _res31 = "[{\"roles\": [";

            _perm31[0].roles.forEach(function (element) {
              if (element == _role.id) {} else _res31 += "\"".concat(element, "\",");
            });

            if (_res31.charAt(_res31.length - 1) == ",") _res31 = _res31.slice(0, -1);
            _res31 += "], \"users\": [";

            _perm31[0].users.forEach(function (element) {
              _res31 += "\"".concat(element, "\",");
            });

            if (_res31.charAt(_res31.length - 1) == ",") _res31 = _res31.slice(0, -1);
            _res31 += ']}]';
            console.log(_res31);
            client.database.Permissions.update({
              perm5: _res31
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission 5") : "".concat(_role, " successfully added to permission 5"))
            }));

          case 540:
            if (!(args[1].toLowerCase() == "gw")) {
              _context.next = 556;
              break;
            }

            _perm32 = JSON.parse(la_db_permissions.get("permGw"));

            if (_perm32[0].roles.includes(_role.id)) {
              _context.next = 544;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role.name, " n'a pas cette permission") : "".concat(_role.name, " hasn't this permission"))
            }));

          case 544:
            _res32 = "[{\"roles\": [";

            _perm32[0].roles.forEach(function (element) {
              if (element == _role.id) {} else _res32 += "\"".concat(element, "\",");
            });

            if (_res32.charAt(_res32.length - 1) == ",") _res32 = _res32.slice(0, -1);
            _res32 += "], \"users\": [";

            _perm32[0].users.forEach(function (element) {
              _res32 += "\"".concat(element, "\",");
            });

            if (_res32.charAt(_res32.length - 1) == ",") _res32 = _res32.slice(0, -1);
            _res32 += ']}]';
            console.log(_res32);
            client.database.Permissions.update({
              permGw: _res32
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission giveaway") : "".concat(_role, " successfully added to permission giveaway"))
            }));

          case 556:
            if (!(args[1].toLowerCase() == "giveaway")) {
              _context.next = 572;
              break;
            }

            _perm33 = JSON.parse(la_db_permissions.get("permGw"));

            if (_perm33[0].roles.includes(_role.id)) {
              _context.next = 560;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role.name, " n'a pas cette permission") : "".concat(_role.name, " hasn't this permission"))
            }));

          case 560:
            _res33 = "[{\"roles\": [";

            _perm33[0].roles.forEach(function (element) {
              if (element == _role.id) {} else _res33 += "\"".concat(element, "\",");
            });

            if (_res33.charAt(_res33.length - 1) == ",") _res33 = _res33.slice(0, -1);
            _res33 += "], \"users\": [";

            _perm33[0].users.forEach(function (element) {
              _res33 += "\"".concat(element, "\",");
            });

            if (_res33.charAt(_res33.length - 1) == ",") _res33 = _res33.slice(0, -1);
            _res33 += ']}]';
            console.log(_res33);
            client.database.Permissions.update({
              permGw: _res33
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission giveaway") : "".concat(_role, " successfully added to permission giveaway"))
            }));

          case 572:
            if (!(args[1].toLowerCase() == "kick")) {
              _context.next = 588;
              break;
            }

            _perm34 = JSON.parse(la_db_permissions.get("permKick"));

            if (_perm34[0].roles.includes(_role.id)) {
              _context.next = 576;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role.name, " n'a pas cette permission") : "".concat(_role.name, " hasn't this permission"))
            }));

          case 576:
            _res34 = "[{\"roles\": [";

            _perm34[0].roles.forEach(function (element) {
              if (element == _role.id) {} else _res34 += "\"".concat(element, "\",");
            });

            if (_res34.charAt(_res34.length - 1) == ",") _res34 = _res34.slice(0, -1);
            _res34 += "], \"users\": [";

            _perm34[0].users.forEach(function (element) {
              _res34 += "\"".concat(element, "\",");
            });

            if (_res34.charAt(_res34.length - 1) == ",") _res34 = _res34.slice(0, -1);
            _res34 += ']}]';
            console.log(_res34);
            client.database.Permissions.update({
              perm1: _res34
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission kick") : "".concat(_role, " successfully added to permission kick"))
            }));

          case 588:
            if (!(args[1].toLowerCase() == "ban")) {
              _context.next = 602;
              break;
            }

            _perm35 = JSON.parse(la_db_permissions.get("permBan"));

            if (_perm35[0].roles.includes(_role.id)) {
              _context.next = 592;
              break;
            }

            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role.name, " n'a pas cette permission") : "".concat(_role.name, " hasn't this permission"))
            }));

          case 592:
            _res35 = "[{\"roles\": [";

            _perm35[0].roles.forEach(function (element) {
              if (element == _role.id) {} else _res35 += "\"".concat(element, "\",");
            });

            if (_res35.charAt(_res35.length - 1) == ",") _res35 = _res35.slice(0, -1);
            _res35 += "], \"users\": [";

            _perm35[0].users.forEach(function (element) {
              _res35 += "\"".concat(element, "\",");
            });

            if (_res35.charAt(_res35.length - 1) == ",") _res35 = _res35.slice(0, -1);
            _res35 += ']}]';
            console.log(_res35);
            client.database.Permissions.update({
              permBan: _res35
            }, {
              where: {
                guild_id: interaction.guild.id
              }
            });
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "".concat(_role, " a bien \xE9t\xE9 ajout\xE9 \xE0 la permission ban") : "".concat(_role, " successfully added to permission ban"))
            }));

          case 602:
            _context.next = 605;
            break;

          case 604:
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "Mauvaise utilisation: " + la_db_settings.prefix + "setperm <add/remove> <1/2/3/4/5/giveaway/kick/ban> <role/utilisateur>" : "Bad use: " + la_db_settings.prefix + "setperm <add/remove> <1/2/3/4/5/giveaway/kick/ban> <role/user>")
            }));

          case 605:
            _context.next = 608;
            break;

          case 607:
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == "fr" ? "Mauvaise utilisation: " + la_db_settings.prefix + "setperm <add/remove> <1/2/3/4/5/giveaway/kick/ban> <role/utilisateur>" : "Bad use: " + la_db_settings.prefix + "setperm <add/remove> <1/2/3/4/5/giveaway/kick/ban> <role/user>")
            }));

          case 608:
            _context.next = 611;
            break;

          case 610:
            return _context.abrupt("return", interaction.reply({
              content: "".concat(lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !")
            }));

          case 611:
          case "end":
            return _context.stop();
        }
      }
    });
  }
};