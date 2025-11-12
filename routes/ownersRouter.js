import express from "express";
import Owner from "../models/owner.model.js";

const router = express.Router();


// ✅ Only allow creation in development
if (process.env.NODE_ENV === "development") {
  router.post("/create", async (req, res) => {
    try {
      // ✅ Check if any owner already exists
      const owners = await Owner.find();
      if (owners.length > 0) {
        return res
          .status(503) 
          .send("You don't have permission to create a new owner.");
      }

      const { fullname, email, password } = req.body;

      const createdOwner = await Owner.create({
        fullname,
        email,
        password,
      });

      res.status(201).send(createdOwner);
    } catch (err) {
      console.error("❌ Error creating owner:", err);
      res.status(500).send("Internal Server Error");
    }
  });
}

router.get("/admin", (req, res) => {
  const error = req.flash('error');
    const success = req.flash('success');
    res.render('createproducts', { error, success });
});




export default router;
