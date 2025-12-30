const Discord = require('discord.js');
const {bot} = require('../../structure/client');
const util = require('../../util/index')

module.exports = {
    name: "badword", 
    description: "Ajouter/retirer/voir la liste des mots interdits", 
    usage:"-badword <add/remove/list> [mot interdit]",
    default_perm: "5",
    /**
     * 
     * @param {bot} client 
     * @param {Discord.Message} message 
     * @param {String[]} args 
     * @param {*} lang 
     */
    run: async(client, message, args, lang, commandName) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})

        if(!args.length) return message.channel.send(`${lang == 'fr' ? "Veuillez mettre add/remove/list":"Please put add/remove/list"}`); 

        if(args[0] === "add"){
            let badword = args[1]; 
            if(!badword) return message.channel.send(`${lang.util == 'fr' ? "Veuillez donner un mot": "Please put a word"}`); 

            //client.database.Badword.push(`badword_${message.guild.id}`, badword)
            message.channel.send(`${badword} ${lang =='fr'?"a été ajouté à la liste des mots interdits": "has been added to the badwords list"}`)
        }
        if(args[0] === "remove"){
            let badword = args[1]; 
            if(!badword) return message.channel.send(`${lang.util == 'fr' ? "Veuillez donner un mot": "Please put a word"}`); 

            //client.db["badword"].remove(`badword_${message.guild.id}`, badword)
            message.channel.send(`${badword} ${lang =='fr'?"a été enlevé à la liste des mots interdits": "has been rempved to the badwords list"}`); 
        }
        if(args[0] === "list"){
            /*let bad = client.db["badword"].get(`badword_${message.guild.id}`);
            let color = await client.db["color"].get(`theme`); 
            if(color === null || color === undefined) color = "BLURPLE";
            let embed = new Discord.MessageEmbed()
            .setTitle("Badword")
            .setDescription(`${!bad ? `${lang.util.empty}` : bad.map(function(b) {return `${b}`}).join("\n")}`)
            .setColor(color || "BLURPLE"); 

            message.channel.send({embeds: [embed]}); */
        }
    }
}