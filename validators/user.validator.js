const { body, validationResult } = require("express-validator");

const validation = [

    body("firstname")
        .trim()
        .isEmpty()
        .withMessage("First name is require"),

    body("lastname")
        .trim()
        .isEmpty()
        .withMessage("Last name is required"),

    body("email")
        .trim()
        .isEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Invalid email"),


    body("password")
        .notEmpty()
        .withMessage("password is required")
        .isLength({ min: 8 })
        .withMessage("Password must be at least 8 characters"),

    body("gender")
        .optional()
        .isIn(["male", "female", "others"])
        .withMessage("Invalid gender"),
]

const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);

    if (errors.isEmpty()) {
        return next();
    }

    res.status(400).json({
        success: false,
        errors: errors.array()
    });
};


module.exports = { validation, handleValidationErrors }