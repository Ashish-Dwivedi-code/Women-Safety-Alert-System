import client from "./twilio.js";

const sendSMS = async (
    phone,
    message
) => {

    try {

        const sms =
            await client.messages.create({
                body: message,
                from:
                    process.env.TWILIO_PHONE_NUMBER,
                to: phone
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

export { sendSMS };