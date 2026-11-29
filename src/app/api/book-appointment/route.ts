import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, doctor, preferredDate, preferredTime, message, token } = body;

    const appointmentToken = token || "MP-OPD-" + Math.floor(100000 + Math.random() * 900000);

    // Clean formatting for WhatsApp
    const textMessage = [
      `🏥 *New OPD Appointment - MP Hospital*`,
      `━━━━━━━━━━━━━━━━━━━`,
      `🎫 *Token:* ${appointmentToken}`,
      `👤 *Patient:* ${name || "N/A"}`,
      `📞 *Phone:* +91 ${phone || "N/A"}`,
      `👨‍⚕️ *Doctor:* ${doctor || "General OPD"}`,
      `📅 *Date:* ${preferredDate || "Earliest"}`,
      `⏰ *Time Slot:* ${preferredTime || "Morning"}`,
      message ? `📝 *Notes:* ${message}` : null,
      `━━━━━━━━━━━━━━━━━━━`,
      `_Sent directly from Hospital Website_`,
    ]
      .filter(Boolean)
      .join("\n");

    const receptionPhone = process.env.WHATSAPP_RECEPTION_PHONE || "917648998668";
    const metaToken = process.env.META_WHATSAPP_TOKEN;
    const metaPhoneNumberId = process.env.META_PHONE_NUMBER_ID;

    let whatsappSent = false;
    let errorDetail: string | null = null;

    // 1. Meta Official WhatsApp Cloud API
    if (metaToken && metaPhoneNumberId) {
      try {
        const metaApiUrl = `https://graph.facebook.com/v21.0/${metaPhoneNumberId}/messages`;

        const res = await fetch(metaApiUrl, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${metaToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            recipient_type: "individual",
            to: receptionPhone.replace(/[^0-9]/g, ""),
            type: "text",
            text: {
              preview_url: false,
              body: textMessage,
            },
          }),
        });

        const resData = await res.json();

        if (res.ok && resData.messages) {
          whatsappSent = true;
        } else {
          errorDetail = `Meta API Error: ${JSON.stringify(resData)}`;
          console.error("Meta WhatsApp Cloud API Error:", resData);
        }
      } catch (err: unknown) {
        errorDetail = err instanceof Error ? err.message : String(err);
        console.error("Meta WhatsApp dispatch exception:", err);
      }
    } else {
      console.log("[INFO] Meta WhatsApp credentials pending in .env.local:");
      console.log(`- META_PHONE_NUMBER_ID: ${metaPhoneNumberId ? "Set" : "Missing"}`);
      console.log(`- META_WHATSAPP_TOKEN: ${metaToken ? "Set" : "Missing"}`);
      console.log("Prepared Message:\n" + textMessage);
    }

    return NextResponse.json({
      success: true,
      token: appointmentToken,
      whatsappSent,
      errorDetail: metaToken && metaPhoneNumberId ? errorDetail : "Meta Cloud API credentials pending in .env.local",
    });
  } catch (error) {
    console.error("Error processing appointment:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process appointment" },
      { status: 500 }
    );
  }
}
