import express from 'express'
import isLoggedIn from '../middleware/isLoggedIn.js'
import Product from '../models/product.model.js'

const router = express.Router()


router.get('/', (req, res) => {
  const error = req.flash("error");
  const success = req.flash("success");
  res.render("index", { error, success });
});


router.get('/shop', isLoggedIn, async function (req, res) {
  try {
    const products = await Product.find()
    res.render("shop", {products})
  } catch (error) {
    req.flash("error", "Failed to load products")
    res.redirect("/")
  }
})


export default router;

