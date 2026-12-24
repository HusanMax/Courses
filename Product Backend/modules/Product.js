const mongoose = require("mongoose")

const ProductSchema = new mongoose.Schema({
    nom: String,
    narx: Number,
    sotuvdaBor:Boolean,
    sotuvchi: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Seller"
    }
})

module.exports = mongoose.model("Product", ProductSchema)