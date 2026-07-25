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

    }
    catch(error){

    }
}