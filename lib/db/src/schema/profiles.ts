import { pgTable, text, serial, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const profilesTable = pgTable("profiles", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  gender: text("gender").notNull(),
  name: text("name").notNull(),
  dateOfBirth: text("date_of_birth").notNull(),
  age: integer("age").notNull(),
  height: text("height"),
  education: text("education"),
  occupation: text("occupation"),
  income: text("income"),
  city: text("city"),
  state: text("state"),
  about: text("about"),
  photoUrl: text("photo_url"),
  prefAge: text("pref_age"),
  prefEducation: text("pref_education"),
  prefLocation: text("pref_location"),
  isPublic: boolean("is_public").notNull().default(false),
  isVerified: boolean("is_verified").notNull().default(false),
  membershipPlan: text("membership_plan"),
  membershipExpiresAt: timestamp("membership_expires_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertProfileSchema = createInsertSchema(profilesTable).omit({ id: true, createdAt: true });
export type InsertProfile = z.infer<typeof insertProfileSchema>;
export type Profile = typeof profilesTable.$inferSelect;
