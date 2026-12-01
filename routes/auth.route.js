const express = require("express");
const router = express()
const AuthController = require("../controllers/auth.controller");
const { authenticate } = require("../middlewares/auth.middleware");

router.post("/login", AuthController.login)
router.post("/logout", authenticate, AuthController.logout)

module.exports = router