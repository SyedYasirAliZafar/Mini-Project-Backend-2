import mongoose, { model } from "mongoose";

const ownerSchema = mongoose.Schema({
    fullname: String,
    email: String,
    password: String,
    products:{
        type: Array,
        default:[]
    },
    gstin: String,
    picture: String
})

export const Owner = mongoose.model("Owner",ownerSchema)