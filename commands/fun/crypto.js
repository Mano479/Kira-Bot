const Discord = require('discord.js')
const util = require('../../util/index')
const { Convert } = require("easy-currencies");
const fs = require('fs')
const CoinGecko = require('coingecko-api');
const axios = require('axios');
const CoinGeckoClient = new CoinGecko();

const liste = [
    "bitcoin",
    "ethernum",
    "litecoin",
    "dogecoin",
    "solana",
    "tether"
]

module.exports = {
    name: "crypto",
    default_perm: "1",
    aliases: ["cryptos"],
    description: "Permet de voir les crypto actuel",
    usage: "-crypto [bitcoin/ethernum/tether/solana/litecoin/dogecoin]",
    run: async(client, message, args, lang) => {
        if(await util.permissions(client, message, message.member, module.exports.name) == false) return message.reply({content: `${lang == 'fr' ? "Tu ne peux pas utilisé cette commande !" : "You can't use this command !"}`})
        if(!args[0]) {
            let embed1 = new Discord.EmbedBuilder()
            .setTitle("Crypto")
            .setColor(await util.color(client, message, module.exports.name))
            .setDescription(`Récupération des données crypto...`)
            let msg = await message.reply({embeds:[embed1]})
            let bitcoin = 'Donnée invalide';
            let ethernum = 'Donnée invalide';
            let tether = 'Donnée invalide';
            let solana = 'Donnée invalide';
            let litecoin = 'Donnée invalide';
            let dogecoin = 'Donnée invalide';
            let data = await CoinGeckoClient.ping();
            if(data.code == 200) {
                let maxNumberOfCoins = 2000;
                let markets = [];
                for (let p = 0; p < maxNumberOfCoins / 250; p++) {
                    let partialMarket = await CoinGeckoClient.coins.markets({
                        per_page: 250,
                        page: p,
                        vs_currency: "usd"
                    });
                    if (partialMarket && partialMarket.success) {
                        markets = markets.concat(partialMarket.data);
                    }
                }
                markets.forEach(market => {
                    if(market.symbol.toLowerCase() == 'btc') bitcoin = market.current_price.toFixed(2)
                    else if(market.symbol.toLowerCase() == 'eth') ethernum = market.current_price.toFixed(2)
                    else if(market.symbol.toLowerCase() == "usdt") tether = market.current_price.toFixed(2)
                    else if(market.symbol.toLowerCase() == "bnb") binance = market.current_price.toFixed(2)
                    else if(market.symbol.toLowerCase() == "sol") solana = market.current_price.toFixed(2)
                    else if(market.symbol.toLowerCase() == "ltc") litecoin = market.current_price.toFixed(2)
                    else if(market.symbol.toLowerCase() == "doge") dogecoin = market.current_price.toFixed(2)
                })
                let embed2 = new Discord.EmbedBuilder()
                .setTitle("Crypto")
                .setColor(await util.color(client, message, module.exports.name))
                .setDescription(`Bitcoin: ${bitcoin}$\nEthernum: ${ethernum}$\nTether: ${tether}$\nBinance Coin: ${binance}$\nSolana: ${solana}$\nLitecoin: ${litecoin}$\nDogecoin: ${dogecoin}$`)
                msg.edit({embeds: [embed2]})
            }
        }
        else {
            if(liste.includes(args[0].toLowerCase())) {
                let data = await CoinGeckoClient.ping();
                if(data.code == 200) {
                    let data2 = await CoinGeckoClient.coins.fetch(args[0].toLowerCase(), {});
                    let data3 = await CoinGeckoClient.coins.fetchMarketChart(args[0].toLowerCase(), {days: 0, vs_currency: "usd", interval: "daily"});//axios(`https://api.coingecko.com/api/v3/coins/${args[0].toLowerCase()}/market_chart?vs_currency=usd&days=0&interval=daily`)
                    console.log(data3)
                    if(data2.success) {
                        let embed = new Discord.EmbedBuilder()
                        .setTitle(args[0].toLowerCase())
                        .setColor(await util.color(client, message, module.exports.name))
                        .setDescription(`Prix: ${(Number(data3.data.prices[0][1]).toFixed(2)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")}$\nChangement 24h: ${data2.data.market_data.price_change_percentage_24h}%\nChangement 14 jours: ${data2.data.market_data.price_change_percentage_14d}%\nChangement 1 ans: ${data2.data.market_data.price_change_percentage_1y}%\nVolume: ${(Number(data3.data.total_volumes[0][1]).toFixed(2)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")}$\nMarket cap: ${(Number(data3.data.market_caps[0][1]).toFixed(2)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")}$`)
                        .setTimestamp()
                        message.reply({embeds: [embed]})
                    }
                    let maxNumberOfCoins = 2000;
                    let markets = [];
                    for (let p = 0; p < maxNumberOfCoins / 250; p++) {
                        let partialMarket = await CoinGeckoClient.coins.markets({
                            per_page: 250,
                            page: p,
                            vs_currency: "usd"
                        });
                        if (partialMarket && partialMarket.success) {
                            markets = markets.concat(partialMarket.data);
                        }
                    }
                    markets.forEach(market => {
                    
                    })
                }
            }
            else return message.reply({content: `${lang == 'fr' ? "Veuillez mettre \`bitcoin / ethernum / tether / solana / litecoin / dogecoin\`" : "Please put \`bitcoin / ethernum / tether / solana / litecoin / dogecoin\`"}`})
        }

    }
}