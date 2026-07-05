const express = require('express')
const app = express()


app.get("/greetings/:name", function (req, res) {
    const name = req.params.name
    res.send("Yo, " + name + "!")
})


app.get("/roll/:number", function (req, res) {
    const number = req.params.number
    if (isNaN(number)) {
        return res.send("You must specify a number.")
    }
    const randomNumber = Math.floor(Math.random() * (Number(number) + 1))
    res.send("You rolled a " + randomNumber + ".")
})


const collectibles = [
    { name: "shiny ball", price: 5.95 },
    { name: "autographed picture of a dog", price: 10 },
    { name: "vintage 1970s yogurt SOLD AS-IS", price: 0.99 }
]
app.get("/collectibles/:index", function (req, res) {
    const index = req.params.index
    const item = collectibles[index]
    if (!item) {
        return res.send("This item is not yet in stock. Check back soon!")
    }
    res.send("So, you want the " + item.name + "? For " + item.price + ", it can be yours!")
})


const shoes = [
    { name: "Birkenstocks", price: 50, type: "sandal" },
    { name: "Air Jordans", price: 500, type: "sneaker" },
    { name: "Air Mahomeses", price: 501, type: "sneaker" },
    { name: "Utility Boots", price: 20, type: "boot" },
    { name: "Velcro Sandals", price: 15, type: "sandal" },
    { name: "Jet Boots", price: 1000, type: "boot" },
    { name: "Fifty-Inch Heels", price: 175, type: "heel" }
]
app.get("/shoes", function (req, res) {
    const minPrice = req.query["min-price"]
    const maxPrice = req.query["max-price"]
    const type = req.query.type
    let filteredShoes = shoes
    if (minPrice) {
        filteredShoes = filteredShoes.filter(function (shoe) {
            return shoe.price >= Number(minPrice)
        })
    }
    if (maxPrice) {
        filteredShoes = filteredShoes.filter(function (shoe) {
            return shoe.price <= Number(maxPrice)
        })
    }
    if (type) {
        filteredShoes = filteredShoes.filter(function (shoe) {
            return shoe.type === type
        })
    }
    res.send(filteredShoes)
})
app.listen(3000, function () {
    console.log("listening")
})