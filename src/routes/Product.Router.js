const express = require("express")
const router = express.Router()
const {isAdmin} = require("../middlewares/isAdmin")
const {isLoggedIn} = require("../middlewares/isLoggedIn")
const productController = require("../controllers/product.controller")

router.post("/", isLoggedIn, isAdmin, productController.createProduct);

router.get("/", productController.getProducts);

router.get("/:id", productController.getProductById);

router.put("/:id", isLoggedIn, isAdmin, productController.updateProduct);

router.delete("/:id", isLoggedIn, isAdmin, productController.deleteProduct);

module.exports = router