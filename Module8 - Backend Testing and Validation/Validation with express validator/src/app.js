const express = require('express');

const validationRules = require('./middlewares/validation.middleware');

const app = express();
app.use(express.json());

app.post("/register", validationRules.registerUserValidationRules, (req, res)=>{
    const {email, username, password} = req.body;
    // consider the steps that save the user registeration data
    res.status(201).json({message: "User registered successfully", user: {username, email}});
})

module.exports = app;