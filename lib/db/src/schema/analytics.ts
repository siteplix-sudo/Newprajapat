import { pgTable, serial, timestamp, text } from "drizzle-orm/pg-core";

export const analyticsTable = pgTable("analytics", {
  id: serial("id").primaryKey(),
  date: text("date").notNull(),
  event: text("event").notNull().default("pageview"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
