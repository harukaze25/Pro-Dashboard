import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertProjectSchema,
  insertTimelineWeekSchema,
  insertMessageSchema,
  insertDeliverableSchema,
  insertFeedbackSchema,
  insertSupportTicketSchema
} from "@shared/schema";
import multer from "multer";
import path from "path";
import fs from "fs";

const upload = multer({ 
  dest: 'uploads/',
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Project routes
  app.get('/api/projects/:id', async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      console.error("Error fetching project:", error);
      res.status(500).json({ message: "Failed to fetch project" });
    }
  });

  app.post('/api/projects', async (req, res) => {
    try {
      const projectData = insertProjectSchema.parse(req.body);
      const project = await storage.createProject(projectData);
      res.json(project);
    } catch (error) {
      console.error("Error creating project:", error);
      res.status(500).json({ message: "Failed to create project" });
    }
  });

  app.put('/api/projects/:id', async (req, res) => {
    try {
      const project = await storage.updateProject(req.params.id, req.body);
      res.json(project);
    } catch (error) {
      console.error("Error updating project:", error);
      res.status(500).json({ message: "Failed to update project" });
    }
  });

  // Timeline routes
  app.get('/api/projects/:projectId/timeline', async (req, res) => {
    try {
      const weeks = await storage.getTimelineWeeks(req.params.projectId);
      res.json(weeks);
    } catch (error) {
      console.error("Error fetching timeline:", error);
      res.status(500).json({ message: "Failed to fetch timeline" });
    }
  });

  app.post('/api/projects/:projectId/timeline', async (req, res) => {
    try {
      const weekData = insertTimelineWeekSchema.parse({
        ...req.body,
        projectId: req.params.projectId
      });
      const week = await storage.createTimelineWeek(weekData);
      res.json(week);
    } catch (error) {
      console.error("Error creating timeline week:", error);
      res.status(500).json({ message: "Failed to create timeline week" });
    }
  });

  app.put('/api/timeline/:id', async (req, res) => {
    try {
      const week = await storage.updateTimelineWeek(req.params.id, req.body);
      res.json(week);
    } catch (error) {
      console.error("Error updating timeline week:", error);
      res.status(500).json({ message: "Failed to update timeline week" });
    }
  });

  // Message routes
  app.get('/api/projects/:projectId/messages', async (req, res) => {
    try {
      const messages = await storage.getMessages(req.params.projectId);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  app.post('/api/projects/:projectId/messages', async (req, res) => {
    try {
      const messageData = insertMessageSchema.parse({
        ...req.body,
        projectId: req.params.projectId
      });
      const message = await storage.createMessage(messageData);
      res.json(message);
    } catch (error) {
      console.error("Error creating message:", error);
      res.status(500).json({ message: "Failed to create message" });
    }
  });

  app.put('/api/projects/:projectId/messages/read', async (req, res) => {
    try {
      await storage.markMessagesAsRead(req.params.projectId, req.body.userId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error marking messages as read:", error);
      res.status(500).json({ message: "Failed to mark messages as read" });
    }
  });

  // Deliverables routes
  app.get('/api/projects/:projectId/deliverables', async (req, res) => {
    try {
      const deliverables = await storage.getDeliverables(req.params.projectId);
      res.json(deliverables);
    } catch (error) {
      console.error("Error fetching deliverables:", error);
      res.status(500).json({ message: "Failed to fetch deliverables" });
    }
  });

  app.post('/api/projects/:projectId/deliverables', upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const deliverableData = insertDeliverableSchema.parse({
        projectId: req.params.projectId,
        fileName: req.file.originalname,
        filePath: req.file.path,
        fileSize: req.file.size,
        fileType: req.file.mimetype,
        description: req.body.description,
        uploadedBy: req.body.uploadedBy,
      });

      const deliverable = await storage.createDeliverable(deliverableData);
      res.json(deliverable);
    } catch (error) {
      console.error("Error uploading deliverable:", error);
      res.status(500).json({ message: "Failed to upload deliverable" });
    }
  });

  app.get('/api/deliverables/:id/download', async (req, res) => {
    try {
      const deliverable = await storage.getDeliverables(req.params.id);
      if (!deliverable) {
        return res.status(404).json({ message: "File not found" });
      }
      
      // Implementation would depend on your file storage solution
      res.download(deliverable[0].filePath, deliverable[0].fileName);
    } catch (error) {
      console.error("Error downloading file:", error);
      res.status(500).json({ message: "Failed to download file" });
    }
  });

  app.put('/api/deliverables/:id', async (req, res) => {
    try {
      const deliverable = await storage.updateDeliverable(req.params.id, req.body);
      res.json(deliverable);
    } catch (error) {
      console.error("Error updating deliverable:", error);
      res.status(500).json({ message: "Failed to update deliverable" });
    }
  });

  // Feedback routes
  app.get('/api/projects/:projectId/feedback', async (req, res) => {
    try {
      const feedbackData = await storage.getFeedback(req.params.projectId);
      res.json(feedbackData);
    } catch (error) {
      console.error("Error fetching feedback:", error);
      res.status(500).json({ message: "Failed to fetch feedback" });
    }
  });

  app.post('/api/projects/:projectId/feedback', async (req, res) => {
    try {
      const feedbackData = insertFeedbackSchema.parse({
        ...req.body,
        projectId: req.params.projectId
      });
      const feedback = await storage.createFeedback(feedbackData);
      res.json(feedback);
    } catch (error) {
      console.error("Error creating feedback:", error);
      res.status(500).json({ message: "Failed to create feedback" });
    }
  });

  app.put('/api/feedback/:id', async (req, res) => {
    try {
      const feedback = await storage.updateFeedback(req.params.id, req.body);
      res.json(feedback);
    } catch (error) {
      console.error("Error updating feedback:", error);
      res.status(500).json({ message: "Failed to update feedback" });
    }
  });

  // Support ticket routes
  app.get('/api/projects/:projectId/support', async (req, res) => {
    try {
      const tickets = await storage.getSupportTickets(req.params.projectId);
      res.json(tickets);
    } catch (error) {
      console.error("Error fetching support tickets:", error);
      res.status(500).json({ message: "Failed to fetch support tickets" });
    }
  });

  app.post('/api/projects/:projectId/support', async (req, res) => {
    try {
      const ticketData = insertSupportTicketSchema.parse({
        ...req.body,
        projectId: req.params.projectId
      });
      const ticket = await storage.createSupportTicket(ticketData);
      res.json(ticket);
    } catch (error) {
      console.error("Error creating support ticket:", error);
      res.status(500).json({ message: "Failed to create support ticket" });
    }
  });

  app.put('/api/support/:id', async (req, res) => {
    try {
      const ticket = await storage.updateSupportTicket(req.params.id, req.body);
      res.json(ticket);
    } catch (error) {
      console.error("Error updating support ticket:", error);
      res.status(500).json({ message: "Failed to update support ticket" });
    }
  });

  // User routes
  app.get('/api/users/:id', async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
