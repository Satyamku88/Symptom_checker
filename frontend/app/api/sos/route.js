import twilio from "twilio";

export async function POST(req) {
  try {
    const { phone, lat, lng } = await req.json();

    // Make sure you define TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER
    // inside the frontend/.env.local file.
    const client = twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    );

    const message = `🚨 EMERGENCY ALERT!
    medical Emergency on this location ;
I need help urgently.
Location: https://maps.google.com/?q=${lat},${lng}`;

    // Send SMS
    await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phone, // This maps to +916202361088 as passed from frontend
    });

    // Make Call
    await client.calls.create({
      url: "http://demo.twilio.com/docs/voice.xml",
      to: phone,
      from: process.env.TWILIO_PHONE_NUMBER,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Twilio SOS Error:", error);
    return Response.json({ success: false, error: error.message });
  }
}
