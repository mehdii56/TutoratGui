import { pgTable, text, serial, timestamp, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  lastName: text("last_name").notNull(),
  firstName: text("first_name").notNull(),
  gender: text("gender"),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  city: text("city"),
  currentClass: text("current_class"),
  subject: text("subject").notNull(),
  supportType: text("support_type"),
  mainObjective: text("main_objective"),
  availableDays: text("available_days").array().notNull(),
  preferredTimeSlots: text("preferred_time_slots").array().notNull(),
  formatPreference: text("format_preference").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertInquirySchema = createInsertSchema(inquiries, {
  availableDays: z.array(z.string()),
  preferredTimeSlots: z.array(z.string()),
}).pick({
  lastName: true,
  firstName: true,
  gender: true,
  email: true,
  phone: true,
  city: true,
  currentClass: true,
  subject: true,
  supportType: true,
  mainObjective: true,
  availableDays: true,
  preferredTimeSlots: true,
  formatPreference: true,
});

export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;
