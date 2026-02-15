import { z } from "zod";

// Input payload from forms
export const insertInquirySchema = z.object({
  lastName: z.string().min(1, "Nom requis"),
  firstName: z.string().min(1, "Prénom requis"),
  gender: z.string().optional(),
  email: z.string().email("Email invalide"),
  phone: z.string().min(6, "Téléphone requis"),
  city: z.string().optional(),
  currentClass: z.string().optional(),
  subject: z.string().min(1, "Matière requise"),
  supportType: z.string().optional(),
  mainObjective: z.string().optional(),
  availableDays: z.array(z.string()).min(1, "Au moins un jour"),
  preferredTimeSlots: z.array(z.string()).min(1, "Au moins un créneau"),
  formatPreference: z.string().min(1, "Format requis"),
});

// Response shape returned by the API
export const inquiryResponseSchema = insertInquirySchema.extend({
  id: z.number(),
  createdAt: z.string(),
});

export type InsertInquiry = z.infer<typeof insertInquirySchema>;
export type Inquiry = z.infer<typeof inquiryResponseSchema>;

export const teacherApplicationSchema = z.object({
  lastName: z.string().min(1, "Nom requis"),
  firstName: z.string().min(1, "Prénom requis"),
  gender: z.string().optional(),
  email: z.string().email("Email invalide"),
  phone: z.string().min(6, "Téléphone requis"),
  onlineComfort: z.string().min(1, "Choix en ligne requis"),
  equipment: z.string().min(1, "Équipement requis"),
  subjects: z.array(z.string()).min(1, "Au moins une matière"),
  levels: z.array(z.string()).min(1, "Au moins un niveau"),
  availableDays: z.array(z.string()).min(1, "Au moins un jour"),
});

export type TeacherApplicationInput = z.infer<typeof teacherApplicationSchema>;
