import express from "express";
import upload from "../config/multer-config.js";
import Product from "../models/product.model.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("Product route working ✅");
});

router.post("/create", upload.single("image") , async (req, res) => {

try{let { price, discount, textcolor, bgcolor, name, pannelcolor} = req.body

let products =  await Product.create({
  image: req.file.buffer,
  name,
  price,
  discount,
  bgcolor,
  textcolor,
  pannelcolor

})
  req.flash("success", "Product created successfully")
  res.redirect("/owners/admin")}

  catch(err){
    res.send(err.message)
  }

});

export default router;
