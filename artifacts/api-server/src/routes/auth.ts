import { Router } from "express";
import { db, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import crypto from "crypto";

const router = Router();

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password + process.env.SESSION_SECRET ?? "prajapati-secret").digest("hex");
}

function makeToken(userId: number): string {
  const payload = Buffer.from(JSON.stringify({ userId, iat: Date.now() })).toString("base64");
  const sig = crypto.createHmac("sha256", process.env.SESSION_SECRET ?? "prajapati-secret").update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifyToken(token: string): number | null {
  try {
    const [payload, sig] = token.split(".");
    const expectedSig = crypto.createHmac("sha256", process.env.SESSION_SECRET ?? "prajapati-secret").update(payload).digest("hex");
    if (sig !== expectedSig) return null;
    const { userId } = JSON.parse(Buffer.from(payload, "base64").toString());
    return userId;
  } catch {
    return null;
  }
}

function formatUser(u: typeof usersTable.$inferSelect) {
  const { passwordHash: _, ...rest } = u;
  return {
    ...rest,
    createdAt: rest.createdAt.toISOString(),
  };
}

router.post("/register", async (req, res) => {
  const { email, password, fatherName, motherName, mobile, whatsapp, address } = req.body;
  if (!email || !password || !fatherName || !motherName || !mobile) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  const existing = await db.select().from(usersTable).where(eq(usersTable.email, email)).limit(1);
  if (existing.length > 0) {
    return res.status(400).json({ error: "Email already registered" });
  }
  const [user] = await db.insert(usersTable).values({
    email,
    passwordHash: hashPassword(password),
    fatherName,
    motherName,
    mobile,
    whatsapp: whatsapp ?? null,
    address: address ?? null,
    isAdmin: false,
  }).returning();
  const token = makeToken(user.id);
  return res.status(201).json({ user: formatUser(user), token, message: "Registration successful" });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Missing credentials" });
  }
  const [user] = await db.select().from(usersTable).where(eq(usersTable.email, email)).limit(1);
  if (!user || user.passwordHash !== hashPassword(password)) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  const token = makeToken(user.id);
  return res.json({ user: formatUser(user), token, message: "Login successful" });
});

router.post("/logout", (_req, res) => {
  return res.json({ message: "Logged out" });
});

router.get("/me", async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const token = authHeader.slice(7);
  const userId = verifyToken(token);
  if (!userId) return res.status(401).json({ error: "Invalid token" });
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId)).limit(1);
  if (!user) return res.status(404).json({ error: "User not found" });
  return res.json(formatUser(user));
});

export default router;
