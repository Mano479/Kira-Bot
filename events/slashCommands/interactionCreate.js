const ee = require(`../../config.js`);
const settings = require(`../../config.js`);
const { onCoolDown, replacemsg } = require("../../structure/functions/functions");
const Discord = require("discord.js");
module.exports = {
  name: "interactionCreate", 
  run: async(client, interaction) => {
	const CategoryName = interaction.commandName;
	let command = false;
	if (client.slashCommands.has(CategoryName)) {
      	command = client.slashCommands.get(CategoryName);
   	}
	if(command) {
		let la_db_settings = await client.database.Settings.findOne({where: {guild_id: `${interaction.guild.id}_${client.user.id}`}})
		let la_db_permissions = await client.database.Permissions.findOne({where: {guild_id: `${interaction.guild.id}_${client.user.id}`}})
		let la_db_soutien = await client.database.Soutien.findOne({where: {guild_id: `${interaction.guild.id}_${client.user.id}`}})
            if(la_db_soutien == null) {
                await client.database.Soutien.create({
                    guild_id: `${interaction.guild.id}_${client.user.id}`
                })
                client.database.Soutien.sync()
                la_db_soutien = await client.database.Soutien.findOne({where: {guild_id: `${interaction.guild.id}_${client.user.id}`}})
            }
			if(la_db_settings == null) {
			await client.database.Settings.create({
				guild_id: `${interaction.guild.id}_${client.user.id}`,
				lang: "fr"
			})
			client.database.Settings.sync()
			la_db_settings = await client.database.Settings.findOne({where: {guild_id: `${interaction.guild.id}_${client.user.id}`}})
		}
		if(la_db_permissions == null) {
			await client.database.Permissions.create({
				guild_id: `${interaction.guild.id}_${client.user.id}`
			})
			client.database.Permissions.sync()
			la_db_permissions = await client.database.Permissions.findOne({where: {guild_id: `${interaction.guild.id}_${client.user.id}`}})
		}
		let lang = la_db_settings.get("lang")
		command.run(client, interaction, lang, interaction.member, interaction.guild)
	}
}
}