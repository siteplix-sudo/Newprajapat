const WA_TOKEN = process.env.WHATSAPP_TOKEN ?? "";
const WA_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID ?? "";
const WA_API_URL = `https://graph.facebook.com/v19.0/${WA_PHONE_NUMBER_ID}/messages`;

function formatIndianNumber(mobile: string): string {
  const digits = mobile.replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length === 12) return digits;
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export interface WhatsAppPayload {
  to: string;
  name: string;
  planName: string;
  planPrice: number;
  paymentId: string;
}

export async function sendPaymentSuccessWhatsApp(payload: WhatsAppPayload): Promise<boolean> {
  if (!WA_TOKEN || !WA_PHONE_NUMBER_ID) return false;

  const to = formatIndianNumber(payload.to);
  const expiryDate = new Date();
  expiryDate.setFullYear(expiryDate.getFullYear() + 1);
  const expiry = expiryDate.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  const message = [
    `🎉 *भुगतान सफल! | Payment Successful!*`,
    ``,
    `नमस्ते *${payload.name}* जी,`,
    ``,
    `आपका *PrajapatSamaj.com* पर भुगतान सफलतापूर्वक हो गया है।`,
    ``,
    `📋 *विवरण | Details:*`,
    `• योजना | Plan: *${payload.planName}*`,
    `• राशि | Amount: *₹${payload.planPrice}*`,
    `• Payment ID: \`${payload.paymentId}\``,
    `• वैधता | Valid Till: *${expiry}*`,
    ``,
    `✅ आपकी प्रोफ़ाइल अब लाइव है और अन्य सदस्य आपको देख सकते हैं।`,
    ``,
    `🔗 अपनी प्रोफ़ाइल देखें: https://prajapatsamaj.com/profiles`,
    ``,
    `किसी सहायता के लिए संपर्क करें: support@prajapatsamaj.com`,
    ``,
    `— *PrajapatSamaj.com Team*`,
    `प्रजापत समाज – एक परिवार, एक पहचान 🙏`,
  ].join("\n");

  try {
    const response = await fetch(WA_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${WA_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to,
        type: "text",
        text: { body: message, preview_url: false },
      }),
    });

    const data = await response.json() as any;
    if (!response.ok) {
      console.error("[WhatsApp] send failed:", JSON.stringify(data));
      return false;
    }
    return true;
  } catch (err) {
    console.error("[WhatsApp] request error:", err);
    return false;
  }
}

export async function sendProfileLiveWhatsApp(payload: { to: string; name: string }): Promise<boolean> {
  if (!WA_TOKEN || !WA_PHONE_NUMBER_ID) return false;

  const to = formatIndianNumber(payload.to);
  const message = [
    `✨ *आपकी प्रोफ़ाइल लाइव हो गई! | Your Profile is Now Live!*`,
    ``,
    `नमस्ते *${payload.name}* जी,`,
    ``,
    `बधाई हो! 🎊 आपकी PrajapatSamaj.com प्रोफ़ाइल अब सार्वजनिक रूप से दिखाई दे रही है।`,
    ``,
    `अब समाज के अन्य सदस्य आपको खोज सकते हैं और रुचि भेज सकते हैं।`,
    ``,
    `🔗 प्रोफ़ाइल देखें: https://prajapatsamaj.com/profiles`,
    ``,
    `— *PrajapatSamaj.com Team* 🙏`,
  ].join("\n");

  try {
    const response = await fetch(WA_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${WA_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to,
        type: "text",
        text: { body: message, preview_url: false },
      }),
    });

    const data = await response.json() as any;
    if (!response.ok) {
      console.error("[WhatsApp] send failed:", JSON.stringify(data));
      return false;
    }
    return true;
  } catch (err) {
    console.error("[WhatsApp] request error:", err);
    return false;
  }
}
