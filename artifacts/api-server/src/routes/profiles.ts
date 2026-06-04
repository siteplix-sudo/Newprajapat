import { Router } from "express";
import { db, profilesTable, usersTable } from "@workspace/db";
import { eq, and, gte, lte, like, desc } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";

const router = Router();

function calcAge(dob: string): number {
  const birth = new Date(dob);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  if (now.getMonth() < birth.getMonth() || (now.getMonth() === birth.getMonth() && now.getDate() < birth.getDate())) age--;
  return age;
}

function formatProfile(p: typeof profilesTable.$inferSelect, user?: typeof usersTable.$inferSelect | null) {
  return {
    ...p,
    dateOfBirth: p.dateOfBirth,
    membershipExpiresAt: p.membershipExpiresAt ? p.membershipExpiresAt.toISOString() : null,
    createdAt: p.createdAt.toISOString(),
    parentMobile: user?.mobile ?? null,
    parentWhatsapp: user?.whatsapp ?? null,
    parentEmail: user?.email ?? null,
  };
}

router.get("/", async (req, res) => {
  const { gender, minAge, maxAge, education, occupation, city, state, premium, page = "1", limit = "12" } = req.query as Record<string, string>;
  const pageNum = parseInt(page) || 1;
  const limitNum = parseInt(limit) || 12;
  const offset = (pageNum - 1) * limitNum;

  let profiles = await db.select().from(profilesTable).where(eq(profilesTable.isPublic, true)).orderBy(desc(profilesTable.createdAt));

  if (gender) profiles = profiles.filter(p => p.gender === gender);
  if (minAge) profiles = profiles.filter(p => p.age >= parseInt(minAge));
  if (maxAge) profiles = profiles.filter(p => p.age <= parseInt(maxAge));
  if (education) profiles = profiles.filter(p => p.education?.toLowerCase().includes(education.toLowerCase()));
  if (occupation) profiles = profiles.filter(p => p.occupation?.toLowerCase().includes(occupation.toLowerCase()));
  if (city) profiles = profiles.filter(p => p.city?.toLowerCase().includes(city.toLowerCase()));
  if (state) profiles = profiles.filter(p => p.state?.toLowerCase().includes(state.toLowerCase()));
  if (premium === "true") profiles = profiles.filter(p => !!p.membershipPlan);

  const total = profiles.length;
  const paged = profiles.slice(offset, offset + limitNum);

  return res.json({
    profiles: paged.map(p => formatProfile(p)),
    total,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum),
  });
});

router.get("/recent", async (_req, res) => {
  const profiles = await db.select().from(profilesTable)
    .where(eq(profilesTable.isPublic, true))
    .orderBy(desc(profilesTable.createdAt))
    .limit(6);
  return res.json(profiles.map(p => formatProfile(p)));
});

router.get("/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const [profile] = await db.select().from(profilesTable).where(eq(profilesTable.id, id)).limit(1);
  if (!profile) return res.status(404).json({ error: "Profile not found" });
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, profile.userId)).limit(1);
  return res.json(formatProfile(profile, user));
});

router.post("/", requireAuth, async (req, res) => {
  const user = (req as any).user;
  const { gender, name, dateOfBirth, height, education, occupation, income, city, state, about, photoUrl, prefAge, prefEducation, prefLocation } = req.body;
  if (!gender || !name || !dateOfBirth) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  const age = calcAge(dateOfBirth);
  const [profile] = await db.insert(profilesTable).values({
    userId: user.id,
    gender,
    name,
    dateOfBirth,
    age,
    height: height ?? null,
    education: education ?? null,
    occupation: occupation ?? null,
    income: income ?? null,
    city: city ?? null,
    state: state ?? null,
    about: about ?? null,
    photoUrl: photoUrl ?? null,
    prefAge: prefAge ?? null,
    prefEducation: prefEducation ?? null,
    prefLocation: prefLocation ?? null,
    isPublic: false,
    isVerified: false,
  }).returning();
  return res.status(201).json(formatProfile(profile, user));
});

router.patch("/:id", requireAuth, async (req, res) => {
  const id = parseInt(req.params.id);
  const user = (req as any).user;
  const [existing] = await db.select().from(profilesTable).where(eq(profilesTable.id, id)).limit(1);
  if (!existing) return res.status(404).json({ error: "Profile not found" });
  if (existing.userId !== user.id && !user.isAdmin) return res.status(403).json({ error: "Forbidden" });

  const { height, education, occupation, income, city, state, about, photoUrl, prefAge, prefEducation, prefLocation } = req.body;
  const [updated] = await db.update(profilesTable).set({
    height: height ?? existing.height,
    education: education ?? existing.education,
    occupation: occupation ?? existing.occupation,
    income: income ?? existing.income,
    city: city ?? existing.city,
    state: state ?? existing.state,
    about: about ?? existing.about,
    photoUrl: photoUrl ?? existing.photoUrl,
    prefAge: prefAge ?? existing.prefAge,
    prefEducation: prefEducation ?? existing.prefEducation,
    prefLocation: prefLocation ?? existing.prefLocation,
  }).where(eq(profilesTable.id, id)).returning();
  return res.json(formatProfile(updated, user));
});

export default router;
