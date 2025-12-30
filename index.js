const {bot} = require('./structure/client/index')
let a = process.argv
a = a.slice(5, process.argv.length)
console.log(a)
if(a.length == 0) a = undefined
new bot({partials: [ 1 ], intents: 131071, client_id: process.argv[3] || "id", token: process.argv[4] || "TOKEN", owners: a || ["id"]})
