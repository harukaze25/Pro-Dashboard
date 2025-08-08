import {
  users,
  projects,
  timelineWeeks,
  messages,
  deliverables,
  feedback,
  supportTickets,
  type User,
  type InsertUser,
  type Project,
  type InsertProject,
  type TimelineWeek,
  type InsertTimelineWeek,
  type Message,
  type InsertMessage,
  type Deliverable,
  type InsertDeliverable,
  type Feedback,
  type InsertFeedback,
  type SupportTicket,
  type InsertSupportTicket,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, asc } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getUserByUsername(username: string): Promise<User | undefined>;

  // Project operations
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  getProjectsByClient(clientId: string): Promise<Project[]>;
  updateProject(id: string, updates: Partial<Project>): Promise<Project>;

  // Timeline operations
  getTimelineWeeks(projectId: string): Promise<TimelineWeek[]>;
  createTimelineWeek(week: InsertTimelineWeek): Promise<TimelineWeek>;
  updateTimelineWeek(id: string, updates: Partial<TimelineWeek>): Promise<TimelineWeek>;

  // Message operations
  getMessages(projectId: string): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  markMessagesAsRead(projectId: string, userId: string): Promise<void>;

  // Deliverable operations
  getDeliverables(projectId: string): Promise<Deliverable[]>;
  createDeliverable(deliverable: InsertDeliverable): Promise<Deliverable>;
  updateDeliverable(id: string, updates: Partial<Deliverable>): Promise<Deliverable>;

  // Feedback operations
  getFeedback(projectId: string): Promise<Feedback[]>;
  createFeedback(feedbackData: InsertFeedback): Promise<Feedback>;
  updateFeedback(id: string, updates: Partial<Feedback>): Promise<Feedback>;

  // Support ticket operations
  getSupportTickets(projectId: string): Promise<SupportTicket[]>;
  createSupportTicket(ticket: InsertSupportTicket): Promise<SupportTicket>;
  updateSupportTicket(id: string, updates: Partial<SupportTicket>): Promise<SupportTicket>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  // Project operations
  async getProject(id: string): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project || undefined;
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const [project] = await db
      .insert(projects)
      .values(insertProject)
      .returning();
    return project;
  }

  async getProjectsByClient(clientId: string): Promise<Project[]> {
    return await db.select().from(projects).where(eq(projects.clientId, clientId));
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<Project> {
    const [project] = await db
      .update(projects)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(projects.id, id))
      .returning();
    return project;
  }

  // Timeline operations
  async getTimelineWeeks(projectId: string): Promise<TimelineWeek[]> {
    return await db
      .select()
      .from(timelineWeeks)
      .where(eq(timelineWeeks.projectId, projectId))
      .orderBy(asc(timelineWeeks.weekNumber));
  }

  async createTimelineWeek(insertWeek: InsertTimelineWeek): Promise<TimelineWeek> {
    const [week] = await db
      .insert(timelineWeeks)
      .values(insertWeek)
      .returning();
    return week;
  }

  async updateTimelineWeek(id: string, updates: Partial<TimelineWeek>): Promise<TimelineWeek> {
    const [week] = await db
      .update(timelineWeeks)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(timelineWeeks.id, id))
      .returning();
    return week;
  }

  // Message operations
  async getMessages(projectId: string): Promise<Message[]> {
    return await db
      .select()
      .from(messages)
      .where(eq(messages.projectId, projectId))
      .orderBy(asc(messages.createdAt));
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const [message] = await db
      .insert(messages)
      .values(insertMessage)
      .returning();
    return message;
  }

  async markMessagesAsRead(projectId: string, userId: string): Promise<void> {
    await db
      .update(messages)
      .set({ isRead: true })
      .where(
        and(
          eq(messages.projectId, projectId),
          eq(messages.senderId, userId)
        )
      );
  }

  // Deliverable operations
  async getDeliverables(projectId: string): Promise<Deliverable[]> {
    return await db
      .select()
      .from(deliverables)
      .where(eq(deliverables.projectId, projectId))
      .orderBy(desc(deliverables.createdAt));
  }

  async createDeliverable(insertDeliverable: InsertDeliverable): Promise<Deliverable> {
    const [deliverable] = await db
      .insert(deliverables)
      .values(insertDeliverable)
      .returning();
    return deliverable;
  }

  async updateDeliverable(id: string, updates: Partial<Deliverable>): Promise<Deliverable> {
    const [deliverable] = await db
      .update(deliverables)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(deliverables.id, id))
      .returning();
    return deliverable;
  }

  // Feedback operations
  async getFeedback(projectId: string): Promise<Feedback[]> {
    return await db
      .select()
      .from(feedback)
      .where(eq(feedback.projectId, projectId))
      .orderBy(desc(feedback.createdAt));
  }

  async createFeedback(insertFeedback: InsertFeedback): Promise<Feedback> {
    const [feedbackRecord] = await db
      .insert(feedback)
      .values(insertFeedback)
      .returning();
    return feedbackRecord;
  }

  async updateFeedback(id: string, updates: Partial<Feedback>): Promise<Feedback> {
    const [feedbackRecord] = await db
      .update(feedback)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(feedback.id, id))
      .returning();
    return feedbackRecord;
  }

  // Support ticket operations
  async getSupportTickets(projectId: string): Promise<SupportTicket[]> {
    return await db
      .select()
      .from(supportTickets)
      .where(eq(supportTickets.projectId, projectId))
      .orderBy(desc(supportTickets.createdAt));
  }

  async createSupportTicket(insertTicket: InsertSupportTicket): Promise<SupportTicket> {
    const [ticket] = await db
      .insert(supportTickets)
      .values(insertTicket)
      .returning();
    return ticket;
  }

  async updateSupportTicket(id: string, updates: Partial<SupportTicket>): Promise<SupportTicket> {
    const [ticket] = await db
      .update(supportTickets)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(supportTickets.id, id))
      .returning();
    return ticket;
  }
}

export const storage = new DatabaseStorage();
