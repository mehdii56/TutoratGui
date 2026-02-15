import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { sendInquiryEmails, sendTeacherApplicationEmails } from "./mailer";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      await sendInquiryEmails(inquiry);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error("Failed to create inquiry", err);
      return res.status(500).json({ message: "Erreur interne" });
    }
  });

  app.post(api.teachers.apply.path, async (req, res) => {
    try {
      const input = api.teachers.apply.input.parse(req.body);
      await sendTeacherApplicationEmails(input);
      res.status(201).json(input);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error("Failed to submit teacher application", err);
      return res.status(500).json({ message: "Erreur interne" });
    }
  });

  return httpServer;
}
