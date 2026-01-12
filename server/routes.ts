import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { generatePresentation } from "./agent";
import path from "path";
import fs from "fs";
import express from "express";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup authentication
  await setupAuth(app);
  registerAuthRoutes(app);

  // Serve generated files
  app.use("/generated", express.static(path.join(process.cwd(), "generated")));

  app.get(api.presentations.list.path, async (req, res) => {
    const list = await storage.getPresentations();
    res.json(list);
  });

  app.get(api.presentations.get.path, async (req, res) => {
    const item = await storage.getPresentation(Number(req.params.id));
    if (!item) {
      return res.status(404).json({ message: "Presentation not found" });
    }
    res.json(item);
  });

  app.delete(api.presentations.delete.path, async (req, res) => {
    const id = Number(req.params.id);
    const presentation = await storage.getPresentation(id);
    if (!presentation) {
      return res.status(404).json({ message: "Presentation not found" });
    }

    // Try to delete file if it exists
    if (presentation.filePath) {
      // Strip leading slash to ensure path.join works correctly
      const normalizedPath = presentation.filePath.replace(/^\//, '');
      const fullPath = path.join(process.cwd(), normalizedPath);
      try {
        if (fs.existsSync(fullPath)) {
          fs.unlinkSync(fullPath);
        }
      } catch (err) {
        console.error("Error deleting file:", err);
      }
    }

    const deleted = await storage.deletePresentation(id);
    res.json({ success: deleted });
  });

  app.post(api.presentations.create.path, async (req, res) => {
    try {
      const input = api.presentations.create.input.parse(req.body);
      const presentation = await storage.createPresentation(input);

      // Trigger background generation with background color
      generatePresentation(presentation.id, presentation.topic, presentation.backgroundColor || undefined).catch(err => {
        console.error("Background generation error:", err);
        storage.updatePresentationStatus(presentation.id, "failed");
      });

      res.status(201).json(presentation);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal Server Error" });
    }
  });

  return httpServer;
}
