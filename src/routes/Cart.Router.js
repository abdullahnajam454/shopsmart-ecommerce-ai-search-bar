const express = require("express")
const router = express.Router()

const cartController = require("../controllers/Cart.controller")
const { isLoggedIn } = require("../middlewares/isLoggedIn")

// Add Product
router.post("/", isLoggedIn, cartController.addToCart);


module.exports = router;