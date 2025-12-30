module.exports = {
    name: "error",
    run: async(client, err) => {
        console.log("Erreur détecté !")
        console.log(err)
    }
}