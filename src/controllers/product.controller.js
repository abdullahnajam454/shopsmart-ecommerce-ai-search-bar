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
    try {
        const products = await productModel.find();

        return res.status(200).json({
            success: true,
            count: products.length,
            products
        });
    }
    catch(error){

        return res.status(500).json({
            message: error.message
        });
    }
}

exports.getProductById = async (req, res) => {
    try {
        const product = await productModel.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        return res.status(200).json(product);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const updatedProduct = await productModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        return res.status(200).json({
            message: "Product updated successfully",
            updatedProduct
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const deletedProduct = await productModel.findByIdAndDelete(req.params.id);

        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        return res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
