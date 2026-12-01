require("dotenv").config();
console.log("JWT_SECRET exists:", !!process.env.JWT_SECRET);
if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured in .env");
}

module.exports = {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || "20m"
};