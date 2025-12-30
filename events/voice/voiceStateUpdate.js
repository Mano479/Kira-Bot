/////* || [INITIALIZATION] || */////
const Discord = require("discord.js");

var leaved = {};
var alreadyKnow = {};
var timeKnow = {};

/////* || [ACTIONS] || */////
module.exports = {
    name: "voiceStateUpdate",
    run: async(client, oldMember, newMember) => {
        let db = await client.database.Voice.findOne({where: {guild_id: `${newMember.guild.id}_${client.user.id}`}})
        let newUserChannel = newMember.channelId;
        let oldUserChannel = oldMember.channelId;
        let i = 1;
        
        if(newUserChannel != undefined) {
            if(alreadyKnow[newMember.id] == true) return;
            if(newMember.bot) return;
            leaved[newMember.id] = false;
            while(newUserChannel != undefined){
                
                if(leaved[newMember.id] == true){
                    alreadyKnow[newMember.id] = false;
                    break;
                }
                alreadyKnow[newMember.id] = true;
                await sleep(60000);
                if(!client.users.cache.get(newMember.id).bot){
                    
                    let msgauthor = newMember.id;
                    
                    db = await client.database.Voice.findOne({where: {guild_id: `${newMember.guild.id}_${client.user.id}`}})
                    let data = db.get(`users`)
                    if(!data) {
                        await client.database.Voice.create({
                            guild_id: `${newMember.guild.id}_${client.user.id}`
                        })
                        await client.database.Voice.sync()
                        db = await client.database.Voice.findOne({where: {guild_id: `${newMember.guild.id}_${client.user.id}`}})
                    }
                    else {

                    let currentMoney = JSON.parse(data);
                    let res = '['
                    let cc = true
                    currentMoney.forEach(a => {
                        if(a.user == newMember.id) {cc = false;res += `{"user": "${a.user}", "value": "${Number(a.value) + 1}", "value_msg": "${a.value_msg}"},`}
                        else res += `{"user": "${a.user}", "value": "${a.value}", "value_msg": "${a.value_msg}"},`
                    })
                    if(cc) res += `{"user": "${newMember.id}", "value": "1", "value_msg": "0"},`
                    if(res.charAt(res.length - 1) == ",") res = res.slice(0, -1)

                    res += "]"
                    client.database.Voice.update({users: res}, {where: {guild_id: `${newMember.guild.id}_${client.user.id}`}})
                    }
                }
            
            } 
    
        } else {
            timeKnow[newMember.id] = 0;
            leaved[newMember.id] = true;
            alreadyKnow[newMember.id] = false;
        }

    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
