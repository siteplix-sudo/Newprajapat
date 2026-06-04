import { Router } from "express";
import { db, eventsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAdmin } from "../middlewares/auth";

const router = Router();

function formatEvent(e: typeof eventsTable.$inferSelect) {
  return { ...e, createdAt: e.createdAt.toISOString() };
}

router.get("/", async (_req, res) => {
  const all = await db.select().from(eventsTable).orderBy(eventsTable.eventDate);
  return res.json(all.map(formatEvent));
});

router.post("/", requireAdmin, async (req, res) => {
  const { title, titleHi, description, descriptionHi, location, eventDate } = req.body;
  if (!title || !titleHi || !eventDate) return res.status(400).json({ error: "Missing required fields" });
  const [e] = await db.insert(eventsTable).values({
    title, titleHi, description: description ?? null, descriptionHi: descriptionHi ?? null,
    location: location ?? null, eventDate,
  }).returning();
  return res.status(201).json(formatEvent(e));
});

router.delete("/:id", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(eventsTable).where(eq(eventsTable.id, id));
  return res.json({ message: "Event deleted" });
});

export default router;
