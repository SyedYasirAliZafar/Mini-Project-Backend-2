import mongoose, { model } from "mongoose";

const ownerSchema = mongoose.Schema({
    fullname: {
        type: String,
        minLength: 3,
        trim: true,
    },
    email: String,
    password: String,
    products:{
        type: Array,
        default:[]
    },
    gstin: String,
    picture: String
})

const Owner = mongoose.model("Owner",ownerSchema)
export default Owner