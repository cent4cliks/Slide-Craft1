import { pgTable, text, serial, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Presentations table
export const presentations = pgTable("presentations", {
  id: serial("id").primaryKey(),
  topic: text("topic").notNull(),
  status: text("status").notNull().default("pending"), // pending, generating, completed, failed
  structure: jsonb("structure"), // The JSON structure of slides
  filePath: text("file_path"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertPresentationSchema = createInsertSchema(presentations).omit({ 
  id: true, 
  createdAt: true,
  status: true,
  structure: true,
  filePath: true 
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
