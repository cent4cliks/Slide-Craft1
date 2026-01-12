import { pgTable, text, serial, timestamp, jsonb, varchar, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Re-export auth models
export * from "./models/auth";

// Presentations table
export const presentations = pgTable("presentations", {
  id: serial("id").primaryKey(),
  topic: text("topic").notNull(),
  status: text("status").notNull().default("pending"), // pending, generating, completed, failed
  structure: jsonb("structure"), // The JSON structure of slides
  filePath: text("file_path"),
  backgroundColor: text("background_color").default("#1e3a8a"), // Default blue gradient start
  userId: varchar("user_id"), // Owner of the presentation (optional for migration)
  slideCount: integer("slide_count").default(5), // Number of slides to generate
  templateId: varchar("template_id"), // Template style to use
  attachmentPath: text("attachment_path"), // Path to uploaded document
  cookieId: varchar("cookie_id"), // For anonymous user tracking
  createdAt: timestamp("created_at").defaultNow(),
});

// Anonymous usage tracking for free tier limits
export const anonymousUsage = pgTable("anonymous_usage", {
  id: serial("id").primaryKey(),
  cookieId: varchar("cookie_id").notNull().unique(),
  presentationCount: integer("presentation_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertPresentationSchema = createInsertSchema(presentations).omit({ 
  id: true, 
  createdAt: true,
  status: true,
  structure: true,
  filePath: true,
  userId: true,
  cookieId: true,
  attachmentPath: true,
});

export type Presentation = typeof presentations.$inferSelect;
export type InsertPresentation = z.infer<typeof insertPresentationSchema>;
export type CreatePresentationRequest = InsertPresentation;

// Slide structure for JSON (used in backend, but good to have types here)
export const slideContentSchema = z.object({
  title: z.string(),
  layout: z.enum(["title", "content", "section"]),
  content: z.array(z.string()).optional(), // Bullet points
  notes: z.string().optional(),
});

export type SlideContent = z.infer<typeof slideContentSchema>;

export const presentationStructureSchema = z.object({
  slides: z.array(slideContentSchema),
});

export type PresentationStructure = z.infer<typeof presentationStructureSchema>;
