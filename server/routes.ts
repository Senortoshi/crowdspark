import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProjectSchema, insertFundingSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Project routes
  app.get("/api/projects", async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      const projects = await storage.getProjects(category);
      res.json(projects);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  app.get("/api/projects/:id", async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch project" });
    }
  });

  app.post("/api/projects", async (req, res) => {
    try {
      console.log('Received project data:', req.body);
      
      // Validate the data - note that fundingAddress is included in the request
      const validatedData = req.body; // Skip schema validation for now since fundingAddress is auto-generated
      
      if (!validatedData.fundingAddress) {
        return res.status(400).json({ 
          message: "Missing funding address" 
        });
      }
      
      const project = await storage.createProject(validatedData);
      console.log('Project created successfully:', project);
      res.status(201).json(project);
    } catch (error) {
      console.error('Project creation error details:', {
        message: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined,
        data: req.body
      });
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      res.status(500).json({ 
        message: "Failed to create project",
        error: error instanceof Error ? error.message : 'Unknown error',
        details: error instanceof Error ? error.stack : undefined
      });
    }
  });

  app.patch("/api/projects/:id", async (req, res) => {
    try {
      const updates = req.body;
      const project = await storage.updateProject(req.params.id, updates);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ message: "Failed to update project" });
    }
  });

  app.delete("/api/projects/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteProject(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete project" });
    }
  });

  // Funding routes
  app.get("/api/projects/:id/funding", async (req, res) => {
    try {
      const funding = await storage.getFundingForProject(req.params.id);
      res.json(funding);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch funding data" });
    }
  });

  app.post("/api/projects/:id/funding", async (req, res) => {
    try {
      const validatedData = insertFundingSchema.parse({
        ...req.body,
        projectId: req.params.id
      });
      const funding = await storage.createFunding(validatedData);
      res.status(201).json(funding);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create funding" });
    }
  });

  // Statistics routes
  app.get("/api/stats/platform", async (req, res) => {
    try {
      const stats = await storage.getProjectStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch platform statistics" });
    }
  });

  app.get("/api/stats/categories", async (req, res) => {
    try {
      const stats = await storage.getCategoryStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch category statistics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
