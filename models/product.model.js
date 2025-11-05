import mongoose, { model } from "mongoose";

const productSchema = mongoose.Schema({
    name: String,
    bgcolor: String,
    pannelcolor: String,
    textcolor: String,
    discount:{
        type: Number,
        default: 0
    },
    price: Number,
    image: String
})

const Product = mongoose.model("Product",productSchema)

export default Product