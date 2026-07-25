const express = require("express")
const router = express.Router()
const authController = require("../controllers/Auth.controller")
const {isLoggedIn} = require("../middlewares/isLoggedIn")

router.post("/register", authController.register)
router.post("/login", authController.login)

module.exports = router