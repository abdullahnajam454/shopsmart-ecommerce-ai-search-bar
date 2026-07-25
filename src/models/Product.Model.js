const mongoose = require("mongoose")

const productSchema = mongoose.Schema({
    title: {
        type: String,
    },
    description: {
        type: String
    },
    price: {
        type: Number,
        required: [true, "price must be required"],
        min: 0
    },
    category: {
        type: String,
        required: true
    },
    stock: {
        type: Number,
        default: 0
    },
    image: {
        type: String,
    }
}, {timestamps :true})

module.exports = mongoose.model("Product",productSchema )