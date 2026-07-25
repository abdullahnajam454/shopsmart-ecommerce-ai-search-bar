const express = require("express")
const router = express.Router()

const cartController = require("../controllers/Cart.controller")
const { isLoggedIn } = require("../middlewares/isLoggedIn")

// Add Product
router.post("/", isLoggedIn, cartController.addToCart);

// Get Cart
router.get("/", isLoggedIn, cartController.getCart);

// Update Quantity
router.put("/:productId", isLoggedIn, cartController.updateCart);

// Delete Product
router.delete("/:productId", isLoggedIn, cartController.deleteCartItem);

// Clear Cart
router.delete("/clear/all", isLoggedIn, cartController.clearCart);

module.exports = router;