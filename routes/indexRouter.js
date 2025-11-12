import express from 'express'
import isLoggedIn from '../middleware/isLoggedIn.js'
import Product from '../models/product.model.js'
import User from '../models/user.model.js';

const router = express.Router()


router.get('/', (req, res) => {
  const error = req.flash("error");
  const success = req.flash("success");
  res.render("index", { error, success, isLoggedIn: false });
});


router.get('/shop', isLoggedIn, async function (req, res) {
  try {
    const products = await Product.find()
    let success = req.flash("success")
    res.render("shop", {products, success})
  } catch (error) {
    req.flash("error", "Failed to load products")
    res.redirect("/")
  }
})

router.get('/addtocart/:id', isLoggedIn, async function (req, res) {
 let user = await User.findOne({email: req.user.email})
 user.cart.push(req.params.id)
 await user.save()
 req.flash("success","Added to Cart")
 res.redirect("/shop")
});

router.get('/cart', isLoggedIn, async function (req, res) {
  try {
    const products = await Product.find()
    res.render("cart", {products})
  } catch (error) {
    req.flash("error", "Failed to load products")
    res.redirect("/")
  }
})



export default router;

