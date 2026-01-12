import type { Express, Request, Response } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { generatePresentation } from "./agent";
import path from "path";
import fs from "fs";
import express from "express";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import cookieParser from "cookie-parser";
import multer from "multer";
import { v4 as uuidv4 } from "uuid";

const COOKIE_NAME = "deckdraft_visitor";
const COOKIE_MAX_AGE = 365 * 24 * 60 * 60 * 1000; // 1 year

const uploadStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(process.cwd(), "uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage: uploadStorage,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];
    const allowedExtensions = [".pdf", ".jpeg", ".jpg", ".png", ".docx", ".txt"];
    const ext = path.extname(file.originalname).toLowerCase();
    
    if (allowedTypes.includes(file.mimetype) || allowedExtensions.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type. Allowed: PDF, JPEG, PNG, DOCX, TXT"));
    }
  },
});

function getVisitorCookie(req: Request, res: Response): string {
  let cookieId = req.cookies[COOKIE_NAME];
  if (!cookieId) {
    cookieId = uuidv4();
    res.cookie(COOKIE_NAME, cookieId, {
      maxAge: COOKIE_MAX_AGE,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });
  }
  return cookieId;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.use(cookieParser());
  
  await setupAuth(app);
  registerAuthRoutes(app);

  app.use("/generated", express.static(path.join(process.cwd(), "generated")));
  app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

  app.get("/api/usage", async (req, res) => {
    const user = (req as any).user;
    const cookieId = getVisitorCookie(req, res);
    
    const { allowed, remaining, limit } = await storage.canCreatePresentation(
      user?.id,
      user ? undefined : cookieId
    );
    
    res.json({ 
      allowed, 
      remaining, 
      limit,
      isLoggedIn: !!user 
    });
  });

  app.get(api.presentations.list.path, async (req, res) => {
    const user = (req as any).user;
    const cookieId = getVisitorCookie(req, res);
    const isAdmin = user?.isAdmin === true;
    const showAll = req.query.all === "true" && isAdmin;

    let list;
    if (showAll) {
      list = await storage.getPresentations();
    } else if (user) {
      list = await storage.getPresentationsByUser(user.id);
    } else {
      list = await storage.getPresentationsByCookie(cookieId);
    }
    
    res.json(list);
  });

  app.get(api.presentations.get.path, async (req, res) => {
    const user = (req as any).user;
    const cookieId = getVisitorCookie(req, res);
    const item = await storage.getPresentation(Number(req.params.id));
    
    if (!item) {
      return res.status(404).json({ message: "Presentation not found" });
    }

    const isAdmin = user?.isAdmin === true;
    const isOwner = (user && item.userId === user.id) || (!user && item.cookieId === cookieId);
    
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Access denied" });
    }
    
    res.json(item);
  });

  app.delete(api.presentations.delete.path, async (req, res) => {
    const user = (req as any).user;
    const cookieId = getVisitorCookie(req, res);
    const id = Number(req.params.id);
    const presentation = await storage.getPresentation(id);
    
    if (!presentation) {
      return res.status(404).json({ message: "Presentation not found" });
    }

    const isAdmin = user?.isAdmin === true;
    const isOwner = (user && presentation.userId === user.id) || (!user && presentation.cookieId === cookieId);
    
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Access denied" });
    }

    if (presentation.filePath) {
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

    if (presentation.attachmentPath) {
      const attachmentFullPath = path.join(process.cwd(), presentation.attachmentPath.replace(/^\//, ''));
      try {
        if (fs.existsSync(attachmentFullPath)) {
          fs.unlinkSync(attachmentFullPath);
        }
      } catch (err) {
        console.error("Error deleting attachment:", err);
      }
    }

    const deleted = await storage.deletePresentation(id);
    res.json({ success: deleted });
  });

  app.post("/api/upload", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }
      
      const filePath = `/uploads/${req.file.filename}`;
      res.json({ 
        success: true, 
        filePath,
        originalName: req.file.originalname,
        mimetype: req.file.mimetype 
      });
    } catch (err) {
      console.error("Upload error:", err);
      res.status(500).json({ message: "Upload failed" });
    }
  });

  app.post(api.presentations.create.path, async (req, res) => {
    try {
      const user = (req as any).user;
      const cookieId = getVisitorCookie(req, res);
      
      const usageCheck = await storage.canCreatePresentation(
        user?.id,
        user ? undefined : cookieId
      );

      if (!usageCheck.allowed) {
        const message = user 
          ? "Monthly presentation limit reached. Your limit resets next month."
          : "Free presentation limit reached. Sign up to get 10 presentations per month!";
        return res.status(403).json({ 
          message,
          remaining: 0,
          limit: usageCheck.limit
        });
      }

      const input = api.presentations.create.input.parse(req.body);
      const attachmentPath = req.body.attachmentPath || null;
      
      const presentation = await storage.createPresentation(
        input, 
        user?.id, 
        user ? undefined : cookieId,
        attachmentPath
      );

      generatePresentation(
        presentation.id, 
        presentation.topic, 
        presentation.backgroundColor || undefined,
        presentation.slideCount || 5,
        presentation.templateId || undefined,
        attachmentPath || undefined
      ).catch(err => {
        console.error("Background generation error:", err);
        storage.updatePresentationStatus(presentation.id, "failed");
      });

      const updatedUsage = await storage.canCreatePresentation(
        user?.id,
        user ? undefined : cookieId
      );

      res.status(201).json({ 
        ...presentation, 
        remaining: updatedUsage.remaining,
        limit: updatedUsage.limit,
        allowed: updatedUsage.allowed,
        isLoggedIn: !!user
      });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error("Create error:", err);
      res.status(500).json({ message: "Internal Server Error" });
    }
  });

  app.get("/api/admin/presentations", async (req, res) => {
    const user = (req as any).user;
    if (!user?.isAdmin) {
      return res.status(403).json({ message: "Admin access required" });
    }
    const presentations = await storage.getAllPresentations();
    res.json(presentations);
  });

  app.get("/api/admin/stats", async (req, res) => {
    const user = (req as any).user;
    if (!user?.isAdmin) {
      return res.status(403).json({ message: "Admin access required" });
    }
    const stats = await storage.getAdminStats();
    res.json(stats);
  });

  return httpServer;
}
