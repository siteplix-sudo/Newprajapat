import { Router } from "express";
import { db, blogPostsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAdmin } from "../middlewares/auth";

const router = Router();

function formatPost(p: typeof blogPostsTable.$inferSelect) {
  return { ...p, createdAt: p.createdAt.toISOString() };
}

router.get("/", async (req, res) => {
  const { category } = req.query as Record<string, string>;
  let all = await db.select().from(blogPostsTable).orderBy(desc(blogPostsTable.createdAt));
  if (category) all = all.filter(p => p.category === category);
  return res.json(all.map(formatPost));
});

router.get("/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const [p] = await db.select().from(blogPostsTable).where(eq(blogPostsTable.id, id)).limit(1);
  if (!p) return res.status(404).json({ error: "Post not found" });
  return res.json(formatPost(p));
});

router.post("/", requireAdmin, async (req, res) => {
  const { title, titleHi, category, content, contentHi, imageUrl } = req.body;
  if (!title || !titleHi || !category || !content || !contentHi) return res.status(400).json({ error: "Missing required fields" });
  const [p] = await db.insert(blogPostsTable).values({
    title, titleHi, category, content, contentHi, imageUrl: imageUrl ?? null,
  }).returning();
  return res.status(201).json(formatPost(p));
});

router.delete("/:id", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(blogPostsTable).where(eq(blogPostsTable.id, id));
  return res.json({ message: "Post deleted" });
});

export default router;
