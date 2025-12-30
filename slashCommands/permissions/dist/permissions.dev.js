"use strict";

var util = require('../../util/index');

var Discord = require('discord.js');

module.exports = {
  name: "permissions",
  aliases: ["perms", "perm"],
  usage: '-permissions',
  description: "Permet de voir les permissions du serveur",
  run: function run(client, interaction, lang) {
    var db, description, perm1, perm2, perm3, perm4, perm5, perm6, perm7, perm8, embed, perm;
    return regeneratorRuntime.async(function run$(_context2) {
      while (1) {
        switch (_context2.prev = _context2.next) {
          case 0:
            perm = function _ref(la_perm, next) {
              return regeneratorRuntime.async(function perm$(_context) {
                while (1) {
                  switch (_context.prev = _context.next) {
                    case 0:
                      console.log(la_perm[0].roles);
                      la_perm[0].roles.forEach(function (role) {
                        return description += "\n".concat(interaction.guild.roles.cache.get(role));
                      });
                      la_perm[0].users.forEach(function (user) {
                        return description += "\n".concat(interaction.guild.members.cache.get(user));
                      });

                      if (next == "aucun") {} else description += "\n\n**" + next + "**";

                    case 4:
                    case "end":
                      return _context.stop();
                  }
                }
              });
            };

            _context2.next = 3;
            return regeneratorRuntime.awrap(client.database.Permissions.findOne({
              where: {
                guild_id: interaction.guild.id
              }
            }));

          case 3:
            db = _context2.sent;
            console.log(db);
            description = "**Perm 1**";
            perm1 = JSON.parse(db.get("perm1"));
            perm(perm1, "Perm 2");
            perm2 = JSON.parse(db.get("perm2"));
            perm(perm2, "Perm 3");
            perm3 = JSON.parse(db.get("perm3"));
            perm(perm3, "Perm 4");
            perm4 = JSON.parse(db.get("perm4"));
            perm(perm4, "Perm 5");
            perm5 = JSON.parse(db.get("perm5"));
            perm(perm5, "Perm Giveaway");
            perm6 = JSON.parse(db.get("permGw"));
            perm(perm6, "Perm Kick");
            perm7 = JSON.parse(db.get("permKick"));
            perm(perm7, "Perm Ban");
            perm8 = JSON.parse(db.get("permBan"));
            perm(perm8, "aucun");
            /*let wl = JSON.parse(db.get("wl"))
            perm(wl, "owners")
            let owners = JSON.parse((await client.database.Settings.findOne({where: {guild_id: interaction.guild.id}})).get("owner"))
            console.log(owners)
            owners.forEach(owner => {console.log(owner);description += `\n<@${owner}>`})*/

            _context2.t0 = new Discord.EmbedBuilder().setTitle("Permissions");
            _context2.next = 25;
            return regeneratorRuntime.awrap(util.color(client, interaction, "permissions"));

          case 25:
            _context2.t1 = _context2.sent;
            _context2.t2 = "".concat(description);
            embed = _context2.t0.setColor.call(_context2.t0, _context2.t1).setDescription(_context2.t2);
            _context2.t3 = interaction;
            _context2.t4 = [embed];
            _context2.next = 32;
            return regeneratorRuntime.awrap(util.ephemeral(client, interaction, module.exports.name));

          case 32:
            _context2.t5 = _context2.sent;
            _context2.t6 = {
              embeds: _context2.t4,
              ephemeral: _context2.t5
            };

            _context2.t3.reply.call(_context2.t3, _context2.t6);

          case 35:
          case "end":
            return _context2.stop();
        }
      }
    });
  }
};