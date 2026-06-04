import { Router } from "express";
import { db, storiesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAdmin } from "../middlewares/auth";

const router = Router();

function formatStory(s: typeof storiesTable.$inferSelect) {
  return { ...s, createdAt: s.createdAt.toISOString() };
}

router.get("/", async (_req, res) => {
  const all = await db.select().from(storiesTable).orderBy(desc(storiesTable.createdAt));
  return res.json(all.map(formatStory));
});

router.post("/", requireAdmin, async (req, res) => {
  const { groomName, brideName, marriageYear, photoUrl, description, descriptionHi } = req.body;
  if (!groomName || !brideName || !marriageYear) return res.status(400).json({ error: "Missing required fields" });
  const [s] = await db.insert(storiesTable).values({
    groomName, brideName, marriageYear: parseInt(marriageYear),
    photoUrl: photoUrl ?? null, description: description ?? null, descriptionHi: descriptionHi ?? null,
  }).returning();
  return res.status(201).json(formatStory(s));
});

router.delete("/:id", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(storiesTable).where(eq(storiesTable.id, id));
  return res.json({ message: "Story deleted" });
});

export default router;
