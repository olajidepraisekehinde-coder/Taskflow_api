const { body, validationResult } = require("express-validator");

// Registration validation
const registrationValidation = [
    body("firstName")
        .trim()
        .notEmpty()
        .withMessage("First name is required"),

    body("lastName")
        .trim()
        .notEmpty()
        .withMessage("Last name is required"),

    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .bail()
        .isEmail()
        .withMessage("Invalid email")
        .normalizeEmail(),

    body("password")
        .notEmpty()
        .withMessage("Password is required")
        .bail()
        .isLength({ min: 8 })
        .withMessage("Password must be at least 8 characters"),

    body("gender")
        .optional()
        .isIn(["male", "female", "others"])
        .withMessage("Invalid gender")
];

// Login validation
const loginValidation = [
    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .bail()
        .isEmail()
        .withMessage("Invalid email")
        .normalizeEmail(),

    body("password")
        .notEmpty()
        .withMessage("Password is required")
];

// OTP verification validation
const verifyOtpValidation = [
    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .bail()
        .isEmail()
        .withMessage("Invalid email")
        .normalizeEmail(),

    body("otp")
        .trim()
        .notEmpty()
        .withMessage("OTP is required")
        .bail()
        .isLength({ min: 6, max: 6 })
        .withMessage("OTP must contain 6 digits")
        .isNumeric()
        .withMessage("OTP must contain only numbers")
];

// OTP resend validation
const resendOtpValidation = [
    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .bail()
        .isEmail()
        .withMessage("Invalid email")
        .normalizeEmail()
];

// Handle validation errors
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);

    if (errors.isEmpty()) {
        return next();
    }

    return res.status(400).json({
        success: false,
        errors: errors.array()
    });
};

module.exports = {registrationValidation, loginValidation,  verifyOtpValidation,  resendOtpValidation,  handleValidationErrors
};