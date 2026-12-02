const { authenticate } = require("@google-cloud/local-auth");
const fs = require("fs");
const path = require("path");

const SCOPES = [
    "https://www.googleapis.com/auth/gmail.send"
];

async function main() {
    try {
        const auth = await authenticate({
            scopes: SCOPES,
            keyfilePath: path.join(__dirname, "credentials.json")
        });

        const tokens = auth.credentials;

        if (!tokens.refresh_token) {
            throw new Error("Refresh token was not returned. Authorization must be repeated with consent.");
        }

        fs.writeFileSync(
            path.join(__dirname, "token.json"),
            JSON.stringify(tokens, null, 2)
        );

        console.log("Gmail authorization successful!");
        console.log("Token saved to token.json");

    } catch (error) {
        console.error("Authorization failed:", error.message);
    }
}

main();