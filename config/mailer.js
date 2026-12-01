require("dotenv").config();

const nodemailer = require("nodemailer");

// if (!process.env.RESEND_API_KEY) {
//     throw new Error("RESEND_API_KEY is not configured in .env");
// }
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: Number(process.env.EMAIL_PORT) || 465,
    secure: process.env.EMAIL_SECURE === "true",
    auth: {
        user: process.env.EMAIL_USER || "olajidepraisekehinde@gmail.com",
        pass: process.env.EMAIL_PASS
    }
});

transporter.verify().then(() => {
    console.log("SMTP connection sucessful")
}).catch((error) => {
    console.log("SMTP connection failed", error)
})

const sendEmail = async (to, subject, text, html) => {
    try {
        const info = await transporter.sendMail({
            from: process.env.EMAIL_FROM,
            to,
            subject,
            text,
            html
        })
        return info
    } catch (error) {
        console.log("Error sending email:", error)
    }
}

module.exports = { sendEmail };