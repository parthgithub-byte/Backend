const express = require('express');
const authController = require('../controller/auth.controller.js');

const router = express.Router();

// router.post('/register', (req, res)=>{
//     // Handle user registration
//     const {userName, email, password} = req.body;
//     // .....
// })
/*
We do not write the api logics in the router files, we just define them here and write their logic in the controller files instead.
That is why did not require the db model here
*/

// POST /api/auth/register
router.post("/register", authController.registerUser);

module.exports = router;