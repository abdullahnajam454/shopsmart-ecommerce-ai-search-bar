const express = require("express")
const app = express()
const cookieParser = require("cookie-parser")
const authRouter = require("./routes/Auth.Router")
const productRouter = require("./routes/Product.Router")
const cartRoutes = require("./routes/Cart.Router")

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth", authRouter)
app.use("/api/products", productRouter)
app.use("/api/cart", cartRoutes)

module.exports = app;