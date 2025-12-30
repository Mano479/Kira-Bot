const util = require('../../util/index');
const Discord = require('discord.js');
const {bot} = require('../../structure/client');

module.exports = {
    name: "interactionCreate", 

    /**
     * 
     * @param {bot} client 
     * @param {Discord.Interaction} interaction 
     */
    run: async(client, interaction) => {
        if(!interaction.isButton()) return;
        let db = await client.database.Ticket.findOne({where: {guild_id: `${interaction.guild.id}_${client.user.id}`}})
        let la_db_settings = await client.database.Settings.findOne({where: {guild_id: `${interaction.guild.id}_${client.user.id}`}})
        let logs = await client.database.Logs.findOne({where: {guild_id: `${interaction.guild.id}_${client.user.id}`}})
        let lang = la_db_settings.get("lang")
        if(interaction.customId === "ticketbutton"){
            let categ = await db.get(`categticket`)?.id;
            if(categ === null || categ === undefined) categ = interaction.channel.parentId;
            interaction.guild.channels.create({
                name: `ticket-${interaction.member.user.username}`,
                parent: categ, 
                reason: `Ticket ouvert par ${interaction.member.user.tag}`
            }).then(async(ch) => {
                ch.permissionOverwrites.edit(interaction.guild.roles.everyone, {
                    ViewChannel: false,
                    SendMessages: false,
                });
                ch.permissionOverwrites.edit(interaction.member.user.id, {
                    ViewChannel: true, 
                    SendMessages: true,
                }); 
                if(logs?.get("ticketlogs")) {
                    let le_salon_mgl = interaction.guild.channels.cache.get(logs.get("ticketlogs"))
                    if(le_salon_mgl) {
                        let embed_logs = new Discord.EmbedBuilder()
                        .setTitle("Ticket créé")
                        .setColor(await util.color(client, interaction, "logs"))
                        .setTimestamp()
                        .setDescription(`<@${interaction.member.user.id}> viens de créer un ticket (<#${ch.id}>)`)
                        le_salon_mgl.send({embeds: [embed_logs]})
                    }
                }
                
                let row = new Discord.ActionRowBuilder()
                .addComponents(
                    new Discord.ButtonBuilder()
                    .setCustomId("buttonclose")
                    .setLabel("Close")
                    .setStyle(Discord.ButtonStyle.Danger)
                );
                
                ch.send({content: `${db.get(`msgbvnticket`)?.replace("{memberMention}", `<@${interaction.member.user.id}>`)?.replace(`{memberName}`, interaction.member.user.username)?.replace(`{memberTag}`, interaction.member.user.tag)?.replace(";", "")}`, components: [row]}); 
                interaction.reply({content: `${lang == 'fr' ? `Ton ticket a été créé: ${ch}` : `Your ticket has been created: ${ch}`}`, ephemeral: true})
            })
        }
        
        if(interaction.customId === "buttonclose"){
            interaction.reply({content: `${lang == 'fr' ? "Le salon va se supprimé..." : "The channel will be deleted..."}`, ephemeral: true})
            interaction.channel.delete();

            if(logs?.get("ticketlogs")) {
                let le_salon_mgl = interaction.guild.channels.cache.get(logs.get("ticketlogs"))
                if(le_salon_mgl) {
                    let embed_logs = new Discord.EmbedBuilder()
                    .setTitle("Ticket fermé")
                    .setColor(await util.color(client, interaction, "logs"))
                    .setTimestamp()
                    .setDescription(`Le ticket \`${interaction.channel.name}\` a été fermé par <@${interaction.member.user.id}>`)
                    le_salon_mgl.send({embeds: [embed_logs]})
                }
            }
        }
    }
}