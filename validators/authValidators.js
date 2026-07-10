const { body } = require('express-validator');
const registerValidator = [
  body("name")
        .notEmpty()
        .withMessage("Name is required"),

    body("email")
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Enter a valid email"),

    body("password")
        .notEmpty()
        .withMessage("Password is required")
        .isLength({min:6})
        .withMessage("Password should be of at least 6 characters")
        .matches(/[!@#$%^&*(),.?":{}|<>]/)
        .withMessage("Password must contain at least one special character"),

    body("role")
        .notEmpty()
        .withMessage("Role can not be empty")
        .isIn(["candidate", "recruiter"])
        .withMessage("Enter a valid role")
];

const loginValidator = [
    body("email")
        .notEmpty()
        .withMessage("email is required")
        .isEmail()
        .withMessage("Enter a valid email"),


    body("password")
        .notEmpty()
        .withMessage("Password is required")
        
];

module.exports={registerValidator,loginValidator};