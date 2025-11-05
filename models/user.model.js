import mongoose, { model } from "mongoose";

mongoose.connect("mongodb://127.0.0.1.27017/miniProject2")

const userSchema = mongoose.Schema({
    fullname: String,
    email: String,
    password: String,
    cart:{
        type: Array,
        default:[]
    },
    isadmin: Boolean,
    orders:{
        type: Array,
        default:[]
    },
    contact: Number,
    picture: String
})

export const User = mongoose.model("User",userSchema)