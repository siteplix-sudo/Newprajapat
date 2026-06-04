import { Router } from "express";
import { db, advertisementsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAdmin } from "../middlewares/auth";

const router = Router();

function formatAd(a: typeof advertisementsTable.$inferSelect) {
  return { ...a, createdAt: a.createdAt.toISOString() };
}

router.get("/", async (req, res) => {
  const { placement } = req.query as Record<string, string>;
  let all = await db.select().from(advertisementsTable).where(eq(advertisementsTable.isActive, true)).orderBy(desc(advertisementsTable.createdAt));
  if (placement) all = all.filter(a => a.placement === placement);
  return res.json(all.map(formatAd));
});

router.post("/", requireAdmin, async (req, res) => {
  const { title, imageUrl, linkUrl, placement } = req.body;
  if (!title || !imageUrl || !placement) return res.status(400).json({ error: "Missing required fields" });
  const [ad] = await db.insert(advertisementsTable).values({
    title, imageUrl, linkUrl: linkUrl ?? null, placement, isActive: true,
  }).returning();
  return res.status(201).json(formatAd(ad));
});

router.delete("/:id", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  await db.update(advertisementsTable).set({ isActive: false }).where(eq(advertisementsTable.id, id));
  return res.json({ message: "Advertisement removed" });
});

export default router;
