const express = require("express")
const router = express.Router()
const authController = require("../controllers/Auth.controller")
const {isLoggedIn} = require("../middlewares/isLoggedIn")

router.post("/register", authController.register)
router.post("/login", authController.login)
router.post("/logout", isLoggedIn, authController.logout)
router.get("/profile", isLoggedIn, authController.profile)

module.exports = router