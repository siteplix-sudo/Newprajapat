import { Router } from "express";
import { db, interestsTable, profilesTable, usersTable } from "@workspace/db";
import { eq, or } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";

const router = Router();

function formatProfile(p: typeof profilesTable.$inferSelect) {
  return {
    ...p,
    membershipExpiresAt: p.membershipExpiresAt ? p.membershipExpiresAt.toISOString() : null,
    createdAt: p.createdAt.toISOString(),
    parentMobile: null, parentWhatsapp: null, parentEmail: null,
  };
}

router.get("/", requireAuth, async (req, res) => {
  const user = (req as any).user;
  const myProfiles = await db.select().from(profilesTable).where(eq(profilesTable.userId, user.id));
  const myProfileIds = myProfiles.map(p => p.id);
  if (myProfileIds.length === 0) return res.json([]);

  const allInterests = await db.select().from(interestsTable);
  const relevant = allInterests.filter(i => myProfileIds.includes(i.fromProfileId) || myProfileIds.includes(i.toProfileId));

  const enriched = await Promise.all(relevant.map(async (interest) => {
    const [fromProfile] = await db.select().from(profilesTable).where(eq(profilesTable.id, interest.fromProfileId)).limit(1);
    const [toProfile] = await db.select().from(profilesTable).where(eq(profilesTable.id, interest.toProfileId)).limit(1);
    return {
      ...interest,
      createdAt: interest.createdAt.toISOString(),
      fromProfile: fromProfile ? formatProfile(fromProfile) : null,
      toProfile: toProfile ? formatProfile(toProfile) : null,
    };
  }));

  const type = req.query.type as string;
  if (type === "sent") {
    return res.json(enriched.filter(i => myProfileIds.includes(i.fromProfileId)));
  } else if (type === "received") {
    return res.json(enriched.filter(i => myProfileIds.includes(i.toProfileId)));
  }
  return res.json(enriched);
});

router.post("/", requireAuth, async (req, res) => {
  const user = (req as any).user;
  const { toProfileId } = req.body;
  const myProfiles = await db.select().from(profilesTable).where(eq(profilesTable.userId, user.id));
  if (myProfiles.length === 0) return res.status(400).json({ error: "Create a profile first" });
  const fromProfileId = myProfiles[0].id;
  const [existing] = await db.select().from(interestsTable)
    .where(eq(interestsTable.fromProfileId, fromProfileId)).limit(100);

  const [interest] = await db.insert(interestsTable).values({
    fromProfileId,
    toProfileId,
    status: "pending",
  }).returning();
  return res.status(201).json({ ...interest, createdAt: interest.createdAt.toISOString() });
});

router.patch("/:id", requireAuth, async (req, res) => {
  const id = parseInt(req.params.id);
  const { status } = req.body;
  const [updated] = await db.update(interestsTable).set({ status }).where(eq(interestsTable.id, id)).returning();
  if (!updated) return res.status(404).json({ error: "Interest not found" });
  return res.json({ ...updated, createdAt: updated.createdAt.toISOString() });
});

export default router;
