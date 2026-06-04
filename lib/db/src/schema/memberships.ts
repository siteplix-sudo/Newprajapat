import { pgTable, serial, timestamp, integer, text } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const membershipOrdersTable = pgTable("membership_orders", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  profileId: integer("profile_id").notNull(),
  planId: text("plan_id").notNull(),
  amount: integer("amount").notNull(),
  razorpayOrderId: text("razorpay_order_id"),
  razorpayPaymentId: text("razorpay_payment_id"),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertMembershipOrderSchema = createInsertSchema(membershipOrdersTable).omit({ id: true, createdAt: true });
export type InsertMembershipOrder = z.infer<typeof insertMembershipOrderSchema>;
export type MembershipOrder = typeof membershipOrdersTable.$inferSelect;
