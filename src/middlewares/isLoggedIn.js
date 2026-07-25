const jwt = require("jsonwebtoken")
const userModel = require("../models/User.Model")

exports.isLoggedIn = async (req, res, next) => {
    try {
        const token = req.cookies.token
        if(!token) {
            return res.status(401).json({
                message : "please login first"
            })
        }
        const decoded = jwt.verify(token, process.env.JWT_TOKEN)

        const user = await userModel.findById(decoded.id).select("-password")

        if(!user){
            return res.status(404).json({
                message : "user not found"
            })
        }
        req.user = user
        next()
    }
    catch(error) {
        return res.status(401).json({
            message: "Invalid token"
        })

    }
}