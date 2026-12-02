const express = require("express")
const UserController = require("../controllers/user.controller")
const { authenticate } = require("../middlewares/auth.middleware")
const router = express.Router()

router.post("/register", UserController.userRegistration);
router.post("/verify-email", UserController.verifyEmail);
router.post("/resend-otp", UserController.resendEmailVerification);

router.use(authenticate)
router.get("/", UserController.getAllUsers);
router.get("/:id", UserController.getUserById);
router.put("/:id", UserController.updateUser);
router.delete("/:id", UserController.deleteUsers);


module.exports = router