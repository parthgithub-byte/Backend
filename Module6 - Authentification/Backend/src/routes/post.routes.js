// test route, so we are not creating an extra controller here
const express = require("express");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const router = express.Router();

// POST route template
router.post("/create", async (req, res) => {
  console.log(req.body);
  
  const token = req.cookies.token;

  if (!token){
    return res.status(401).json({
      message: "Unauthorized"
    })
  }

  try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log(decoded);

    const user = await userModel.findOne({
      _id:decoded.id
    })

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    console.log(user);

    res.send("Post created successfully")
  }
  catch(error){
    console.log(error);
    res.status(404).json({
      error: "Token invalid"
    })
  }
});

module.exports = router;
