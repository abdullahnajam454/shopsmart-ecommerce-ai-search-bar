const express = require("express")
const router = express.Router()

const cartController = require("../controllers/Cart.controller")
const { isLoggedIn } = require("../middlewares/isLoggedIn")

// Add Product
router.post("/", isLoggedIn, cartController.addToCart);

// Get Cart
router.get("/", isLoggedIn, cartController.getCart);

module.exports = router;