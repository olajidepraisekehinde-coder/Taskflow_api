const { User } = require("../models");
const EmailService = require("../service/email.service");
const OtpService = require("../utilis/otp");

class UserController {
    static async userRegistration(req, res) {
        try {
            const { firstName, lastName, email, password, gender } = req.body;

            if (!firstName || !lastName || !email || !password) {
                return res.status(400).json({
                    success: false,
                    message: "First name, last name, email and password are required"
                });
            }

            if (password.length < 8) {
                return res.status(400).json({
                    success: false,
                    message: "Password must be at least 8 characters"
                });
            }

            const normalizedEmail = email.trim().toLowerCase();

            const existingEmail = await User.findOne({
                where: { email: normalizedEmail }
            });

            if (existingEmail) {
                return res.status(409).json({
                    success: false,
                    message: "Email already exists"
                });
            }

            const user = await User.create({
                firstName,
                lastName,
                email: normalizedEmail,
                password,
                gender
            });

            const otp = await OtpService.generateOTP(
                user.id,
                "email_verification"
            );

            await EmailService.sendVerificationEmail(user, otp);

            return res.status(201).json({
                success: true,
                message: "User account created successfully",
                data: {
                    id: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    gender: user.gender,
                    status: user.status
                }
            });

        } catch (error) {
            console.error("Registration error:", error.message);

            return res.status(500).json({
                success: false,
                message: "Unable to complete registration. Please try again."
            });
        }
    }

    // VERIFY EMAIL
    static async verifyEmail(req, res) {
        try {
            const { email, otp } = req.body;

            if (!email || !otp) {
                return res.status(400).json({
                    success: false,
                    message: "Email and verification otp are required"
                });
            }

            const normalizedEmail = email.trim().toLowerCase();

            const user = await User.findOne({
                where: { email: normalizedEmail }
            });

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }

            if (user.status === "active") {
                return res.status(200).json({
                    success: true,
                    message: "Email has already been verified"
                });
            }

            const verification = await OtpService.verifyOTP(
                user.id,
                otp,
                "email_verification"
            );

            if (!verification.success) {
                return res.status(400).json({
                    success: false,
                    message: verification.message
                });
            }

            await user.update({ status: "active" });

            return res.status(200).json({
                success: true,
                message: "Email verified successfully. Your account is now active."
            });

        } catch (error) {
            console.error("Email verification error:", error.message);

            return res.status(500).json({
                success: false,
                message: "Internal server error"
            });
        }
    }

    // RESEND OTP
    static async resendEmailVerification(req, res) {
        try {
            const { email } = req.body;

            if (!email) {
                return res.status(400).json({
                    success: false,
                    message: "Email is required"
                });
            }

            const user = await User.findOne({
                where: {
                    email: email.trim().toLowerCase()
                }
            });

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }

            if (user.status !== "pending") {
                return res.status(409).json({
                    success: false,
                    message: "This account cannot request email verification"
                });
            }

            const otp = await OtpService.generateOTP(
                user.id,
                "email_verification"
            );

            await EmailService.sendVerificationEmail(user, otp);

            return res.status(200).json({
                success: true,
                message: "A new verification OTP has been sent"
            });

        } catch (error) {
            console.error("Resend verification OTP error:", error.message);

            return res.status(500).json({
                success: false,
                message: "Unable to resend verification OTP"
            });
        }
    }

    // Get All user(Admin)
    static async getAllUsers(req, res) {
        return res.status(403).json({
            success: false,
            message: "Access denied. This feature is not available."
        });
    }

    static async getMyProfile(req, res) { //The backend gets the ID directly from the JWT: The user doesn't need to provide an ID.
        try {
            console.log("GET MY PROFILE CONTROLLER REACHED");
            console.log("Authenticated User ID:", req.user.id);
            const user = await User.findByPk(req.user.id, {
                attributes: { exclude: ["password"] }
            });

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }

            return res.status(200).json({
                success: true,
                message: "Profile retrieved successfully",
                data: user
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Internal server error"
            });
        }
    }

    // static async getAllUsers(req, res) {
    //     try {
    //         const user = await User.findAll({
    //             attributes: {
    //                 exclude: ["password"]
    //             }
    //         })

    //         return res.status(200).json({
    //             message: "User retrieved successfully",
    //             data: user,
    //             success: true,
    //             count: user.length
    //         })
    //     } catch (error) {
    //         return res.status(500).json({
    //             message: "Unable to retrieve user",
    //             success: false,
    //             error: error.message
    //         })
    //     }
    // }

    // Get user By Ib -- Ownership Check
    static async getUserById(req, res) { // It then checks whether that ID matches the authenticated user's ID.
        try {
            const { id } = req.params;

            if (String(id) !== String(req.user.id)) {
                return res.status(403).json({
                    success: false,
                    message: "You are not authorized to access this account"
                });
            }

            const user = await User.findByPk(id, {
                attributes: {
                    exclude: ["password"]
                }
            });

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }

            return res.status(200).json({
                success: true,
                message: "User retrieved successfully",
                data: user
            });

        } catch (error) {
            console.error("Get user error:", error.message);

            return res.status(500).json({
                success: false,
                message: "Internal server error"
            });
        }
    }

    // UPDATE USER - OWNERSHIP CHECK
    static async updateUser(req, res) {
        try {
            const { id } = req.params;
            const { firstName, lastName, email } = req.body;

            if (String(id) !== String(req.user.id)) {
                return res.status(403).json({
                    success: false,
                    message: "You are not authorized to update this account"
                });
            }

            const user = await User.findByPk(id);

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }

            await user.update({
                firstName,
                lastName,
                email: email ? email.trim().toLowerCase() : user.email
            });

            return res.status(200).json({
                success: true,
                message: "User updated successfully",
                data: {
                    id: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    gender: user.gender,
                    status: user.status
                }
            });

        } catch (error) {
            console.error("Update user error:", error.message);

            return res.status(500).json({
                success: false,
                message: "Internal server error"
            });
        }
    }

    // DELETE USER - OWNERSHIP CHECK
    static async deleteUsers(req, res) {
        try {
            const { id } = req.params;

            if (String(id) !== String(req.user.id)) {
                return res.status(403).json({
                    success: false,
                    message: "You are not authorized to delete this account"
                });
            }

            const user = await User.findByPk(id);

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }

            await user.destroy();

            return res.status(200).json({
                success: true,
                message: "Your account has been successfully deleted"
            });

        } catch (error) {
            console.error("Delete user error:", error.message);

            return res.status(500).json({
                success: false,
                message: "Failed to delete user"
            });
        }
    }
}

module.exports = UserController;