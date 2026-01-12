import { db } from "./db";
import {
  presentations,
  anonymousUsage,
  users,
  type Presentation,
  type InsertPresentation,
  type PresentationStructure
} from "@shared/schema";
import { eq, and, desc, sql, gte } from "drizzle-orm";

const ANON_LIMIT = 3;
const AUTH_MONTHLY_LIMIT = 10;

export interface IStorage {
  createPresentation(presentation: InsertPresentation, userId?: string, cookieId?: string, attachmentPath?: string): Promise<Presentation>;
  getPresentation(id: number): Promise<Presentation | undefined>;
  getPresentations(): Promise<Presentation[]>;
  getAllPresentations(): Promise<Presentation[]>;
  getPresentationsByUser(userId: string): Promise<Presentation[]>;
  getPresentationsByCookie(cookieId: string): Promise<Presentation[]>;
  getUserPresentationCount(userId: string): Promise<number>;
  getCookiePresentationCount(cookieId: string): Promise<number>;
  canCreatePresentation(userId?: string, cookieId?: string): Promise<{ allowed: boolean; remaining: number; limit: number }>;
  updatePresentationStatus(id: number, status: string, filePath?: string): Promise<Presentation>;
  updatePresentationStructure(id: number, structure: PresentationStructure): Promise<Presentation>;
  deletePresentation(id: number): Promise<boolean>;
  getOrCreateAnonymousUsage(cookieId: string): Promise<{ count: number }>;
  incrementAnonymousUsage(cookieId: string): Promise<void>;
  getAdminStats(): Promise<{ totalUsers: number; totalPresentations: number; todayPresentations: number }>;
}

export class DatabaseStorage implements IStorage {
  async createPresentation(
    insertPresentation: InsertPresentation, 
    userId?: string, 
    cookieId?: string,
    attachmentPath?: string
  ): Promise<Presentation> {
    const [presentation] = await db
      .insert(presentations)
      .values({ 
        ...insertPresentation, 
        userId: userId || null,
        cookieId: cookieId || null,
        attachmentPath: attachmentPath || null,
      })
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
    return await db.select().from(presentations).orderBy(desc(presentations.createdAt));
  }

  async getPresentationsByUser(userId: string): Promise<Presentation[]> {
    return await db
      .select()
      .from(presentations)
      .where(eq(presentations.userId, userId))
      .orderBy(desc(presentations.createdAt));
  }

  async getPresentationsByCookie(cookieId: string): Promise<Presentation[]> {
    return await db
      .select()
      .from(presentations)
      .where(eq(presentations.cookieId, cookieId))
      .orderBy(desc(presentations.createdAt));
  }

  async getUserPresentationCount(userId: string): Promise<number> {
    const result = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(presentations)
      .where(eq(presentations.userId, userId));
    return result[0]?.count || 0;
  }

  async getUserMonthlyPresentationCount(userId: string): Promise<number> {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    
    const result = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(presentations)
      .where(and(
        eq(presentations.userId, userId),
        gte(presentations.createdAt, startOfMonth)
      ));
    return result[0]?.count || 0;
  }

  async getCookiePresentationCount(cookieId: string): Promise<number> {
    const result = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(presentations)
      .where(eq(presentations.cookieId, cookieId));
    return result[0]?.count || 0;
  }

  async canCreatePresentation(userId?: string, cookieId?: string): Promise<{ allowed: boolean; remaining: number; limit: number }> {
    if (userId) {
      const count = await this.getUserMonthlyPresentationCount(userId);
      const remaining = Math.max(0, AUTH_MONTHLY_LIMIT - count);
      return { allowed: count < AUTH_MONTHLY_LIMIT, remaining, limit: AUTH_MONTHLY_LIMIT };
    } else if (cookieId) {
      const count = await this.getCookiePresentationCount(cookieId);
      const remaining = Math.max(0, ANON_LIMIT - count);
      return { allowed: count < ANON_LIMIT, remaining, limit: ANON_LIMIT };
    }
    return { allowed: false, remaining: 0, limit: ANON_LIMIT };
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

  async getOrCreateAnonymousUsage(cookieId: string): Promise<{ count: number }> {
    const [existing] = await db
      .select()
      .from(anonymousUsage)
      .where(eq(anonymousUsage.cookieId, cookieId));
    
    if (existing) {
      return { count: existing.presentationCount || 0 };
    }

    await db.insert(anonymousUsage).values({ cookieId, presentationCount: 0 });
    return { count: 0 };
  }

  async incrementAnonymousUsage(cookieId: string): Promise<void> {
    await db
      .update(anonymousUsage)
      .set({ 
        presentationCount: sql`${anonymousUsage.presentationCount} + 1`,
        updatedAt: new Date()
      })
      .where(eq(anonymousUsage.cookieId, cookieId));
  }

  async getAllPresentations(): Promise<Presentation[]> {
    return await db.select().from(presentations).orderBy(desc(presentations.createdAt));
  }

  async getAdminStats(): Promise<{ totalUsers: number; totalPresentations: number; todayPresentations: number }> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [userResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(users);
    
    const [presentationResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(presentations);
    
    const [todayResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(presentations)
      .where(gte(presentations.createdAt, today));

    return {
      totalUsers: userResult?.count || 0,
      totalPresentations: presentationResult?.count || 0,
      todayPresentations: todayResult?.count || 0,
    };
  }
}

export const storage = new DatabaseStorage();
