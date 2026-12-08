const {body, validationResult} = require('express-validator');

function validateResult(req, res, next){
    const errors = validationResult(req);

    if (!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()})
    }

    next();
}

const registerUserValidationRules = [
    body("username")
        .isString()
        .withMessage("Username must be a string")
        .isLength({min: 3, max: 20})
        .withMessage("Username must have atleast 3 characters and at most 20 characters"),
    
    body("email")
        .isEmail()
        .withMessage("Invalid email address"),

    body("password")
        .isStrongPassword()
        .withMessage(
            'Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a symbol.'
        ),
    
    validateResult

]

module.exports = {registerUserValidationRules}