const crypto = require('crypto');

const WAYL_API_KEY = process.env.WAYL_API_KEY || "WWI2LZxl51giAqxffsl4Dw==:8wTmnJpGrBt8vrpeAmqerVpmWplcYXp58fIanNs1Iv7c7dPBgyR/Pz5pp4Oh99F9RrwDHRQmzEjCVYAoNVuWE0oDrmPXGXbhsJM0C97ooJiHWiyhhS01146entAjMOqHchxkBJxjfOuFJCLwlEwd1VycObwtDrw9nNWJ38nHero=";
const WAYL_API_BASE = "https://api.thewayl.com";

async function createPaymentLink(requestBody) {
    try {
        const response = await fetch(`${WAYL_API_BASE}/api/v1/links`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'X-WAYL-AUTHENTICATION': WAYL_API_KEY
            },
            body: JSON.stringify(requestBody)
        });

        const data = await response.json();

        if (response.ok) {
            return { success: true, data };
        } else {
            return { success: false, status: response.status, data };
        }
    } catch (e) {
        return {
            success: false,
            status: 500,
            data: { message: "Internal Server Error", error: e.message }
        };
    }
}

function verifyWebhookSignature(payload, signature, secret) {
    if (!signature) return false;
    
    const payloadString = JSON.stringify(payload);
    const expectedSignature = crypto
        .createHmac("sha256", secret)
        .update(payloadString)
        .digest("hex");

    return signature === expectedSignature;
}

function processWebhook(webhookBody) {
    const { referenceId, status, data } = webhookBody;
    const isComplete = status === "Complete" || (data && data.status === 'Complete');
    const refID = referenceId || (data && data.referenceId);

    return {
        isComplete,
        referenceId: refID,
        status: status || (data && data.status),
        data: data || {}
    };
}

module.exports = {
    createPaymentLink,
    verifyWebhookSignature,
    processWebhook
};