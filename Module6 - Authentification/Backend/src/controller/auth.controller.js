const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken')

async function registerUser(req, res) {
    const {userName, email, password} = req.body;

    const isEmailAlreadyPresent = await userModel.findOne({
        email
    })

    if (isEmailAlreadyPresent){
        // 409: RESOURCE ALREADY TAKEN
        return res.status(409).json({
            message: "User with the same email already exists"
        })
    }

    const user = await userModel.create({
        userName, email, password
    })

    const token = jwt.sign({
        id: user._id
    }, process.env.JWT_SECRET)

    res.cookie('token', token)

    res.status(201).json({
        message: "User created successfully",
        user,
    })
}

module.exports = {registerUser}