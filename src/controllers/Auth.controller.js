const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const userModel = require("../models/User.Model")

exports.register = async (req, res) => {
    const { name, email, password } = req.body

    try {
        const isExist = await userModel.findOne({ email })
        if (isExist) {
            return res.status(400).json(
                { message: "Email already exists. Please use another email." }
            )
        }

        const hashedpassword = await bcrypt.hash(password, 10)

        const user = await userModel.create({
            name,
            email,
            password: hashedpassword
        })

        //token Generated
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_TOKEN,
            {
                expiresIn: "1d"
            }
        )
        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000
        })

        return res.status(201).json({
            message: "Account created",
            user
        })
    }
    catch(error){
        return res.status(500).json({
            message: "something went wrong",
            error: error.message
        })
    }
}

exports.login = async (req, res) => {

    const { email, password } = req.body
    try {
        //check if user exist
        const user = await userModel.findOne({ email }).select("+password")
        if (!user) {
            return res.status(404).json("your email or password are invalid")
        }

        // compare password
        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(400).json("your email or password are invalid")
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_TOKEN,
            {
                expiresIn: "1d"
            }
        )
        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000,
        })


        return res.status(200).json({
            message: "Login Successfully",
            user
        })
    }
    catch(error){
        return res.status(500).json({
            message: "Something went wrong",
            error: error.message,
        })
    }
}

exports.profile = (req, res) => {
    return res.status(200).json({
        message : "profile fetch successfully",
        user: req.user
    })
}

exports.logout = (req, res) => {
    try {
         res.clearCookie("token", {
            httpOnly: true
        })
        return res.status(200).json({
            message: "Logout successfully"
        })
    }
    catch(error){
        catch (error) {
        return res.status(500).json({
            message: "Something went wrong",
            error: error.meessage
        })
    }
}