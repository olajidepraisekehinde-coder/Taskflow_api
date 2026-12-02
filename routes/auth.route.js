const express = require("express");
const router = express.Router();

const AuthController = require("../controllers/auth.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const { loginLimiter } = require("../rateLimiter");
const { loginValidation, handleValidationErrors } = require("../validators/user.validator");

router.post("/login", loginLimiter, loginValidation, handleValidationErrors, AuthController.login);
router.post("/logout", authenticate, AuthController.logout);

module.exports = router;