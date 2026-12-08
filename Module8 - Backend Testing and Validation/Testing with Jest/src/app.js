const express = require('express');

const app = express();

app.use(express.json());

app.get("/", (req, res)=>{
    res.status(200).json({message: "Hello World!"});
    // res.status(500).json({message: "Hello World!"}); //negative test case
})

app.post("/api/users", (req, res) => {
    const {name, email} = req.body || {};

    if (!name || !email) {
        return res.status(400).json({message: "Name and email are required"});
    }

    if (!email.includes("@")) {
        return res.status(400).json({message: "Invalid email"});
    }

    res.status(201).json({
        message: "User created successfully",
        user: {name, email}
    });
})

module.exports = app;
