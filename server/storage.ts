import { db } from "./db";
import {
  presentations,
  type Presentation,
  type InsertPresentation,
  type PresentationStructure
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  createPresentation(presentation: InsertPresentation): Promise<Presentation>;
  getPresentation(id: number): Promise<Presentation | undefined>;
  getPresentations(): Promise<Presentation[]>;
  updatePresentationStatus(id: number, status: string, filePath?: string): Promise<Presentation>;
  updatePresentationStructure(id: number, structure: PresentationStructure): Promise<Presentation>;
  deletePresentation(id: number): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async createPresentation(insertPresentation: InsertPresentation): Promise<Presentation> {
    const [presentation] = await db
      .insert(presentations)
      .values(insertPresentation)
      .returning();
    return presentation;
  }

  async getPresentation(id: number): Promise<Presentation | undefined> {
    const [presentation] = await db
      .select()
      .from(presentations)
      .where(eq(presentations.id, id));
    return presentation;
  }

  async getPresentations(): Promise<Presentation[]> {
    return await db.select().from(presentations).orderBy(presentations.createdAt);
  }

  async updatePresentationStatus(id: number, status: string, filePath?: string): Promise<Presentation> {
    const [updated] = await db
      .update(presentations)
      .set({ status, filePath })
      .where(eq(presentations.id, id))
      .returning();
    return updated;
  }

  async updatePresentationStructure(id: number, structure: PresentationStructure): Promise<Presentation> {
    const [updated] = await db
      .update(presentations)
      .set({ structure })
      .where(eq(presentations.id, id))
      .returning();
    return updated;
  }

  async deletePresentation(id: number): Promise<boolean> {
    const [deleted] = await db
      .delete(presentations)
      .where(eq(presentations.id, id))
      .returning();
    return !!deleted;
  }
}

export const storage = new DatabaseStorage();
