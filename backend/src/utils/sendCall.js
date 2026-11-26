import client from "./twilio.js";
import { normalizePhone } from "./sendSMS.js";

const escapeXml = (value) => String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const makeCall = async (phone, message) => {

    const to = normalizePhone(phone);
    const from = process.env.TWILIO_PHONE_NUMBER;

    if (!to || !from) {
        console.log("Call Error: phone number is missing");
        return;
    }

    const twiml =
        `<Response><Say>${escapeXml(message)}</Say></Response>`;

    try {
        const call = await client.calls.create({
            to,
            from,
            twiml
        });

        console.log("Call placed:", call.sid);
    } catch (error) {
        console.log("Call Error:", error.message);
    }
};

export { makeCall };
