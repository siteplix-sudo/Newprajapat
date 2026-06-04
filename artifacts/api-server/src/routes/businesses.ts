import { Router } from "express";
import { db, businessesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";

const router = Router();

function formatBusiness(b: typeof businessesTable.$inferSelect) {
  return { ...b, createdAt: b.createdAt.toISOString() };
}

router.get("/categories", async (_req, res) => {
  const all = await db.select().from(businessesTable).where(eq(businessesTable.isActive, true));
  const counts: Record<string, number> = {};
  for (const b of all) {
    counts[b.category] = (counts[b.category] ?? 0) + 1;
  }
  return res.json(Object.entries(counts).map(([category, count]) => ({ category, count })));
});

router.get("/", async (req, res) => {
  const { category, page = "1", limit = "12" } = req.query as Record<string, string>;
  const pageNum = parseInt(page) || 1;
  const limitNum = parseInt(limit) || 12;
  const offset = (pageNum - 1) * limitNum;

  let all = await db.select().from(businessesTable).where(eq(businessesTable.isActive, true)).orderBy(desc(businessesTable.planTier), desc(businessesTable.createdAt));
  if (category) all = all.filter(b => b.category === category);

  const total = all.length;
  return res.json({
    businesses: all.slice(offset, offset + limitNum).map(formatBusiness),
    total,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum),
  });
});

router.get("/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const [b] = await db.select().from(businessesTable).where(eq(businessesTable.id, id)).limit(1);
  if (!b) return res.status(404).json({ error: "Business not found" });
  return res.json(formatBusiness(b));
});

router.post("/", requireAuth, async (req, res) => {
  const user = (req as any).user;
  const { name, category, description, logoUrl, phone, whatsapp, website, address, city, planTier } = req.body;
  if (!name || !category) return res.status(400).json({ error: "Name and category required" });
  const [b] = await db.insert(businessesTable).values({
    userId: user.id,
    name,
    category,
    description: description ?? null,
    logoUrl: logoUrl ?? null,
    phone: phone ?? null,
    whatsapp: whatsapp ?? null,
    website: website ?? null,
    address: address ?? null,
    city: city ?? null,
    planTier: planTier ?? 1,
    isActive: true,
  }).returning();
  return res.status(201).json(formatBusiness(b));
});

export default router;
