const productModel = require("../models/Product.Model")

exports.createProduct = async (req, res) => {
    try {
        const { title, description, price, stock, category, image } = req.body

        const createdProduct = await productModel.create(req.body)
        return res.status(201).json({
            message: "product created successfully",
            createdProduct
        })
    }
    catch (error) {
        return res.status(400).json({
            message: "something went wrong while creating product",
            error: error.message
        })
    }
}

exports.getProducts = async (req, res) => {
    try {}
    catch(error){}
}