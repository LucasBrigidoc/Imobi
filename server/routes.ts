import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPropertySchema, insertAdminSchema } from "@shared/schema";
import express from "express";

// Simple in-memory session storage
const sessions = new Map<string, { adminId: string }>();

export async function registerRoutes(app: Express): Promise<Server> {
  app.use(express.json({ limit: '50mb' }));

  // Auth middleware
  const requireAuth = (req: any, res: any, next: any) => {
    const sessionId = req.headers['x-session-id'];
    if (!sessionId || !sessions.has(sessionId as string)) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    req.session = sessions.get(sessionId as string);
    next();
  };

  // Admin Login
  app.post('/api/admin/login', async (req, res) => {
    try {
      const { username, password } = req.body;
      
      const admin = await storage.getAdminByUsername(username);
      if (!admin || admin.password !== password) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const sessionId = Math.random().toString(36).substring(7);
      sessions.set(sessionId, { adminId: admin.id });

      res.json({ sessionId, admin: { id: admin.id, username: admin.username } });
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Admin Logout
  app.post('/api/admin/logout', (req, res) => {
    const sessionId = req.headers['x-session-id'];
    if (sessionId) {
      sessions.delete(sessionId as string);
    }
    res.json({ success: true });
  });

  // Get all properties
  app.get('/api/properties', async (req, res) => {
    try {
      const properties = await storage.getAllProperties();
      res.json(properties);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch properties' });
    }
  });

  // Get single property
  app.get('/api/properties/:id', async (req, res) => {
    try {
      const property = await storage.getProperty(req.params.id);
      if (!property) {
        return res.status(404).json({ error: 'Property not found' });
      }
      res.json(property);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch property' });
    }
  });

  // Create property (requires auth)
  app.post('/api/properties', requireAuth, async (req, res) => {
    try {
      const validated = insertPropertySchema.parse(req.body);
      const property = await storage.createProperty(validated);
      res.status(201).json(property);
    } catch (error) {
      if (error instanceof Error && 'issues' in error) {
        return res.status(400).json({ error: 'Validation error', details: error });
      }
      res.status(500).json({ error: 'Failed to create property' });
    }
  });

  // Update property (requires auth)
  app.put('/api/properties/:id', requireAuth, async (req, res) => {
    try {
      const validated = insertPropertySchema.partial().parse(req.body);
      const property = await storage.updateProperty(req.params.id, validated);
      
      if (!property) {
        return res.status(404).json({ error: 'Property not found' });
      }
      
      res.json(property);
    } catch (error) {
      if (error instanceof Error && 'issues' in error) {
        return res.status(400).json({ error: 'Validation error', details: error });
      }
      res.status(500).json({ error: 'Failed to update property' });
    }
  });

  // Delete property (requires auth)
  app.delete('/api/properties/:id', requireAuth, async (req, res) => {
    try {
      const success = await storage.deleteProperty(req.params.id);
      
      if (!success) {
        return res.status(404).json({ error: 'Property not found' });
      }
      
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete property' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
