const { sendEmail } = require("./config/mailer");

async function testGmail() {
    try {
        await sendEmail(
            process.env.EMAIL_USER,
            "TaskFlow Gmail API Test",
            "Your Gmail API integration is working!",
            "<h2>TaskFlow Gmail API is working!</h2><p>Email delivery test successful.</p>"
        );

        console.log("Test email sent successfully!");

    } catch (error) {
        console.error("Test failed:", error.message);
    }
}

testGmail();