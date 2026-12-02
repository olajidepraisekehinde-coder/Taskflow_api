const express = require("express");
const router = express.Router();

const UserController = require("../controllers/user.controller");
const { authenticate } = require("../middlewares/auth.middleware");

const { otpLimiter, registrationLimiter } = require("../rateLimiter");
const { registrationValidation, verifyOtpValidation, resendOtpValidation, handleValidationErrors } = require("../validators/user.validator");


// Public routes

router.post("/register", registrationLimiter, registrationValidation, handleValidationErrors, UserController.userRegistration);
router.post("/verify-email", otpLimiter, verifyOtpValidation, handleValidationErrors, UserController.verifyEmail);
router.post("/resend-otp", otpLimiter, resendOtpValidation, handleValidationErrors, UserController.resendEmailVerification);

// Protected routes
router.use(authenticate);
router.get("/me", UserController.getMyProfile);
router.get("/", UserController.getAllUsers);
router.get("/:id", UserController.getUserById);
router.put("/:id", UserController.updateUser);
router.delete("/:id", UserController.deleteUsers);


module.exports = router;