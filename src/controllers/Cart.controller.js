const cartModel = require("../models/Cart.Model")
const productModel = require("../models/Product.Model")

exports.addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body
        const userId = req.user._id

        const product = await productModel.findById(productId)

        if (!product) {
            return res.status(404).json({ message: "product not found" })
        }

        let cart = await cartModel.findOne({user: userId})

        if (!cart) {
            cart = await cartModel.create({
                user: userId,
                products: [
                    {
                        product: productId,
                        quantity: quantity || 1,
                        price: product.price
                    }
                ],
                total: product.price * (quantity || 1),
            })
            return res.status(201).json({
                success: true,
                message: "Cart created successfully",
                cart
            })
        }

        const existingProduct = cart.products.find(
            (item) => item.product.toString() === productId.toString()
        )

        if (existingProduct) {
            existingProduct.quantity += quantity || 1
        }

        else {
            cart.products.push({
                product: productId,
                quantity: quantity || 1,
                price: product.price
            })
        }

        cart.total = 0

        cart.products.forEach((item) => {
            cart.total += item.price * item.quantity

        });

        await cart.save();

        return res.status(200).json({
            success: true,
            message: "Product added to cart",
            cart
        });
    }
    catch(error) {

         return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

exports.getCart = async (req, res) => {
    try {
        const cart = await cartModel
            .findOne({ user: req.user._id })
            .populate("products.product");

            if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart is empty"
            });
        }
        return res.status(200).json({
            success: true,
            cart
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

exports.deleteCartItem = async (req, res) => {
    try {
        const { productId } = req.params;

        const cart = await cartModel.findOne({
            user: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });
        }

        const existingProduct = cart.products.find(
            (item) => item.product.toString() === productId.toString()
        );

        if (!existingProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found in cart"
            });
        }

        // Remove Product
        cart.products = cart.products.filter(
            (item) => item.product.toString() !== productId.toString()
        )

        // Recalculate Total
        cart.total = 0;

        cart.products.forEach((item) => {
            cart.total += item.price * item.quantity;
        });

        await cart.save();

        return res.status(200).json({
            success: true,
            message: "Product removed successfully",
            cart
        });
    }
    catch(error){

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

exports.updateCart = async (req, res) => {
    try {

        const { quantity } = req.body;
        const { productId } = req.params;

        const cart = await cartModel.findOne({
            user: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });
        }

        const existingProduct = cart.products.find(
            (item) => item.product.toString() === productId.toString()
        );

        if (!existingProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found in cart"
            });
        }
    
        xistingProduct.quantity = quantity;

        // Recalculate Total
        cart.total = 0;

        cart.products.forEach((item) => {
            cart.total += item.price * item.quantity;
        });

        await cart.save();

        return res.status(200).json({
            success: true,
            message: "Cart updated successfully",
            cart
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

exports.clearCart = async (req, res) => {
    try {
        const cart = await cartModel.findOne({
            user: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });
        }

        cart.products = [];
        cart.total = 0;

        await cart.save();

        return res.status(200).json({
            success: true,
            message: "Cart cleared successfully",
            cart
        });
    }
    catch(error){

         return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}