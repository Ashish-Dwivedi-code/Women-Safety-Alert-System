import client from "./twilio.js";

const normalizePhone = (phone) => {
    const cleaned = String(phone || "").trim();

    if (!cleaned) return "";
    if (cleaned.startsWith("+")) return cleaned;
    if (cleaned.startsWith("00")) return `+${cleaned.slice(2)}`;

    return `+91${cleaned.replace(/\D/g, "")}`;
};

const sendSMS = async (
    phone,
    message
) => {

    const to = normalizePhone(phone);

    if (!to) {
        console.log("SMS Error: phone number is missing");
        return;
    }

    try {

        const sms =
            await client.messages.create({
                body: message,
                from:
                    process.env.TWILIO_PHONE_NUMBER,
                to
            });

        console.log(
            "SMS Sent:",
            sms.sid
        );

    } catch (error) {

        console.log(
            "SMS Error:",
            error.message
        );
    }
};

export { sendSMS, normalizePhone };