const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
    name: {
        type : String,
        required : [true, "name must be required"]
    },
    email : {
        type : String,
        required : [true, "email must be required"],
        trim : true,
        unique : true,
        lowercase : true
    },
    password : {
        type : String,
        required : [true, "password must be required"],
        select : false
    },
    role : {
        type : String,
        enum : ["user", "admin"],
        default : "user"
    }
}, {timestamps : true})

module.exports = mongoose.model("User",userSchema)
