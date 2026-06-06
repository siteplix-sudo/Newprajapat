import { Router } from "express";
import { db, membershipOrdersTable, profilesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";
import crypto from "crypto";
import { sendPaymentSuccessWhatsApp, sendProfileLiveWhatsApp } from "../lib/whatsapp";

const router = Router();

const PLANS = [
  {
    id: "basic",
    name: "Basic Plan",
    nameHi: "बेसिक योजना",
    price: 999,
    durationDays: 365,
    features: ["Profile listing for 1 year", "Send up to 10 interests", "View contact on acceptance", "Basic search access"],
    featuresHi: ["1 साल के लिए प्रोफ़ाइल लिस्टिंग", "10 तक रुचि भेजें", "स्वीकृति पर संपर्क देखें", "बेसिक सर्च एक्सेस"],
  },
  {
    id: "premium",
    name: "Premium Plan",
    nameHi: "प्रीमियम योजना",
    price: 1999,
    durationDays: 365,
    features: ["Featured profile listing", "Unlimited interests", "Priority in search results", "Photo gallery (5 photos)", "Dedicated support"],
    featuresHi: ["फ़ीचर्ड प्रोफ़ाइल लिस्टिंग", "असीमित रुचि", "सर्च में प्राथमिकता", "फोटो गैलरी (5 फोटो)", "समर्पित सहायता"],
  },
  {
    id: "elite",
    name: "Elite Plan",
    nameHi: "एलीट योजना",
    price: 4999,
    durationDays: 365,
    features: ["Top featured profile", "Unlimited interests", "First in search results", "Verified badge", "Personal matchmaking assistance", "Priority contact visibility"],
    featuresHi: ["टॉप फ़ीचर्ड प्रोफ़ाइल", "असीमित रुचि", "सर्च में सबसे पहले", "वेरिफाइड बैज", "व्यक्तिगत मैचमेकिंग सहायता", "प्राथमिक संपर्क दृश्यता"],
  },
];

router.get("/plans", (_req, res) => {
  return res.json(PLANS);
});

router.post("/create-order", requireAuth, async (req, res) => {
  const { planId } = req.body;
  const plan = PLANS.find(p => p.id === planId);
  if (!plan) return res.status(400).json({ error: "Invalid plan" });

  const razorpayKeyId = process.env.RAZORPAY_KEY_ID ?? "rzp_test_placeholder";
  const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET ?? "";

  let orderId: string;
  
  if (razorpayKeySecret) {
    try {
      const response = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          "Authorization": "Basic " + Buffer.from(`${razorpayKeyId}:${razorpayKeySecret}`).toString("base64"),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: plan.price * 100,
          currency: "INR",
          receipt: `order_${Date.now()}`,
        }),
      });
      const data = await response.json() as any;
      orderId = data.id;
    } catch {
      orderId = `order_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    }
  } else {
    orderId = `order_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  }

  return res.json({
    orderId,
    amount: plan.price * 100,
    currency: "INR",
    keyId: razorpayKeyId,
  });
});

router.post("/verify-payment", requireAuth, async (req, res) => {
  const user = (req as any).user;
  const { razorpayOrderId, razorpayPaymentId, razorpaySignature, planId } = req.body;
  const plan = PLANS.find(p => p.id === planId);
  if (!plan) return res.status(400).json({ error: "Invalid plan" });

  const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET ?? "";
  
  if (razorpayKeySecret) {
    const expectedSig = crypto.createHmac("sha256", razorpayKeySecret)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest("hex");
    if (expectedSig !== razorpaySignature) {
      return res.status(400).json({ error: "Payment verification failed" });
    }
  }

  const [profile] = await db.select().from(profilesTable).where(eq(profilesTable.userId, user.id)).limit(1);
  if (profile) {
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + plan.durationDays);
    await db.update(profilesTable).set({
      membershipPlan: planId,
      membershipExpiresAt: expiresAt,
      isPublic: true,
    }).where(eq(profilesTable.id, profile.id));
  }

  await db.insert(membershipOrdersTable).values({
    userId: user.id,
    profileId: profile?.id ?? 0,
    planId,
    amount: plan.price,
    razorpayOrderId,
    razorpayPaymentId,
    status: "paid",
  });

  const mobile = user.whatsapp ?? user.mobile;
  if (mobile) {
    const displayName = user.fatherName ?? user.email;
    sendPaymentSuccessWhatsApp({
      to: mobile,
      name: displayName,
      planName: plan.name,
      planPrice: plan.price,
      paymentId: razorpayPaymentId,
    }).catch(() => {});

    if (profile) {
      sendProfileLiveWhatsApp({ to: mobile, name: displayName }).catch(() => {});
    }
  }

  return res.json({ message: "Payment verified and membership activated!" });
});

export default router;
