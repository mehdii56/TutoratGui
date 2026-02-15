import {
  type InsertInquiry,
  type Inquiry
} from "@shared/schema";

export interface IStorage {
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
}

export class DatabaseStorage implements IStorage {
  async createInquiry(insertInquiry: InsertInquiry): Promise<Inquiry> {
    // DB disabled: return an in-memory object
    return {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      ...insertInquiry,
    } as Inquiry;
  }
}

export const storage = new DatabaseStorage();
