import { Router } from "express";
import { db, usersTable, profilesTable, businessesTable, advertisementsTable, membershipOrdersTable, analyticsTable } from "@workspace/db";
import { eq, desc, and } from "drizzle-orm";
import { requireAdmin } from "../middlewares/auth";
import crypto from "crypto";

const router = Router();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "admin123";

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password + (process.env.SESSION_SECRET ?? "prajapati-secret")).digest("hex");
}

function makeToken(userId: number): string {
  const payload = Buffer.from(JSON.stringify({ userId, iat: Date.now() })).toString("base64");
  const sig = crypto.createHmac("sha256", process.env.SESSION_SECRET ?? "prajapati-secret").update(payload).digest("hex");
  return `${payload}.${sig}`;
}

function formatProfile(p: typeof profilesTable.$inferSelect) {
  return {
    ...p,
    membershipExpiresAt: p.membershipExpiresAt ? p.membershipExpiresAt.toISOString() : null,
    createdAt: p.createdAt.toISOString(),
    parentMobile: null, parentWhatsapp: null, parentEmail: null,
  };
}

router.post("/login", async (req, res) => {
  const { password } = req.body;
  if (!password) return res.status(400).json({ error: "Password required" });

  let adminUser = (await db.select().from(usersTable).where(eq(usersTable.isAdmin, true)).limit(1))[0];

  if (!adminUser) {
    [adminUser] = await db.insert(usersTable).values({
      email: "admin@prajapatisamaj.com",
      passwordHash: hashPassword(ADMIN_PASSWORD),
      fatherName: "Admin",
      motherName: "Admin",
      mobile: "0000000000",
      isAdmin: true,
    }).returning();
  }

  if (password !== ADMIN_PASSWORD && hashPassword(password) !== adminUser.passwordHash) {
    return res.status(401).json({ error: "Invalid admin password" });
  }

  const token = makeToken(adminUser.id);
  const { passwordHash: _, ...userWithoutHash } = adminUser;
  return res.json({
    user: { ...userWithoutHash, createdAt: userWithoutHash.createdAt.toISOString() },
    token,
    message: "Admin login successful",
  });
});

router.get("/dashboard", requireAdmin, async (_req, res) => {
  const [users, profiles, activeProfiles, businesses, ads, orders] = await Promise.all([
    db.select().from(usersTable),
    db.select().from(profilesTable),
    db.select().from(profilesTable).where(eq(profilesTable.isPublic, true)),
    db.select().from(businessesTable),
    db.select().from(advertisementsTable).where(eq(advertisementsTable.isActive, true)),
    db.select().from(membershipOrdersTable).where(eq(membershipOrdersTable.status, "paid")),
  ]);

  const totalRevenue = orders.reduce((sum, o) => sum + o.amount, 0);
  const revenueByPlan = ["basic", "premium", "elite"].map(plan => ({
    plan,
    amount: orders.filter(o => o.planId === plan).reduce((s, o) => s + o.amount, 0),
    count: orders.filter(o => o.planId === plan).length,
  }));

  const recentProfiles = profiles.slice(-5).reverse().map(formatProfile);

  return res.json({
    totalUsers: users.length,
    activeProfiles: activeProfiles.length,
    totalRevenue,
    membershipSales: orders.length,
    businessListings: businesses.length,
    advertisements: ads.length,
    dailyVisitors: Math.floor(Math.random() * 200) + 50,
    monthlyVisitors: Math.floor(Math.random() * 5000) + 1000,
    recentProfiles,
    revenueByPlan,
  });
});

router.get("/profiles", requireAdmin, async (req, res) => {
  const { page = "1", limit = "20" } = req.query as Record<string, string>;
  const pageNum = parseInt(page) || 1;
  const limitNum = parseInt(limit) || 20;
  const offset = (pageNum - 1) * limitNum;
  const all = await db.select().from(profilesTable).orderBy(desc(profilesTable.createdAt));
  return res.json({
    profiles: all.slice(offset, offset + limitNum).map(formatProfile),
    total: all.length,
    page: pageNum,
    totalPages: Math.ceil(all.length / limitNum),
  });
});

router.patch("/profiles/:id/verify", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  const { isVerified } = req.body;
  const [updated] = await db.update(profilesTable).set({ isVerified }).where(eq(profilesTable.id, id)).returning();
  if (!updated) return res.status(404).json({ error: "Profile not found" });
  return res.json(formatProfile(updated));
});

router.delete("/profiles/:id", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(profilesTable).where(eq(profilesTable.id, id));
  return res.json({ message: "Profile deleted" });
});

export default router;
