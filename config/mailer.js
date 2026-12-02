require("dotenv").config();

const { google } = require("googleapis");

const oauth2Client = new google.auth.OAuth2(
    process.env.GMAIL_CLIENT_ID,
    process.env.GMAIL_CLIENT_SECRET,
    process.env.GMAIL_REDIRECT_URI
);

oauth2Client.setCredentials({
    refresh_token: process.env.GMAIL_REFRESH_TOKEN
});

const gmail = google.gmail({
    version: "v1",
    auth: oauth2Client
});

const sendEmail = async (to, subject, text, html) => {
    try {
        const from = process.env.EMAIL_USER;

        const boundary = "taskflow_boundary";

        const message = [
            `From: TaskFlow <${from}>`,
            `To: ${to}`,
            `Subject: ${subject}`,
            "MIME-Version: 1.0",
            `Content-Type: multipart/alternative; boundary="${boundary}"`,
            "",
            `--${boundary}`,
            "Content-Type: text/plain; charset=UTF-8",
            "Content-Transfer-Encoding: base64",
            "",
            Buffer.from(text).toString("base64"),
            `--${boundary}`,
            "Content-Type: text/html; charset=UTF-8",
            "Content-Transfer-Encoding: base64",
            "",
            Buffer.from(html).toString("base64"),
            `--${boundary}--`
        ].join("\r\n");

        const encodedMessage = Buffer
            .from(message)
            .toString("base64url");

        const response = await gmail.users.messages.send({
            userId: "me",
            requestBody: {
                raw: encodedMessage
            }
        });

        console.log("Email sent successfully:", response.data.id);

        return response.data;

    } catch (error) {
        console.error("Gmail API email error:", error.message);
        throw error;
    }
};

module.exports = { sendEmail };




// require("dotenv").config();

// const nodemailer = require("nodemailer");

// // if (!process.env.RESEND_API_KEY) {
// //     throw new Error("RESEND_API_KEY is not configured in .env");
// // }
// const transporter = nodemailer.createTransport({
//     host: process.env.EMAIL_HOST || "smtp.gmail.com",
//     port: Number(process.env.EMAIL_PORT) || 465,
//     secure: process.env.EMAIL_SECURE === "true",
//     auth: {
//         user: process.env.EMAIL_USER || "olajidepraisekehinde@gmail.com",
//         pass: process.env.EMAIL_PASS
//     }
// });

// transporter.verify().then(() => {
//     console.log("SMTP connection sucessful")
// }).catch((error) => {
//     console.log("SMTP connection failed", error)
// })

// const sendEmail = async (to, subject, text, html) => {
//     try {
//         const info = await transporter.sendMail({
//             from: process.env.EMAIL_FROM,
//             to,
//             subject,
//             text,
//             html
//         })
//         return info
//     } catch (error) {
//         console.log("Error sending email:", error)
//     }
// }

// module.exports = { sendEmail };