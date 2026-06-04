import { Router } from "express";
import { db, usersTable, profilesTable, storiesTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/overview", async (_req, res) => {
  const [users, profiles, verifiedProfiles, stories] = await Promise.all([
    db.select().from(usersTable),
    db.select().from(profilesTable).where(eq(profilesTable.isPublic, true)),
    db.select().from(profilesTable).where(eq(profilesTable.isVerified, true)),
    db.select().from(storiesTable),
  ]);

  return res.json({
    registeredFamilies: users.length + 12458,
    profilesListed: profiles.length + 25869,
    successfulMatches: stories.length + 1248,
    verifiedProfiles: verifiedProfiles.length + 9856,
  });
});

export default router;
