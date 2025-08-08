import { sql } from 'drizzle-orm';
import { relations } from 'drizzle-orm';
import {
  pgTable,
  text,
  varchar,
  timestamp,
  integer,
  jsonb,
  boolean,
  pgEnum,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  company: text("company"),
  profileImageUrl: text("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Project status enum
export const projectStatusEnum = pgEnum('project_status', ['active', 'completed', 'paused', 'cancelled']);

// Projects table
export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  description: text("description"),
  type: text("type"),
  timeline: text("timeline"),
  teamSize: text("team_size"),
  status: projectStatusEnum("status").default('active'),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  progress: integer("progress").default(0),
  // New questionnaire fields
  goalsKpis: text("goals_kpis"),
  styleInspiration: text("style_inspiration"),
  communicationStyle: text("communication_style"),
  supportingFiles: jsonb("supporting_files").$type<string[]>().default([]),
  additionalNotes: text("additional_notes"),
  agentTone: text("agent_tone"),
  agentAvatar: text("agent_avatar"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Timeline weeks enum
export const weekStatusEnum = pgEnum('week_status', ['todo', 'in_progress', 'completed']);

// Timeline weeks table
export const timelineWeeks = pgTable("timeline_weeks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").notNull().references(() => projects.id),
  weekNumber: integer("week_number").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  status: weekStatusEnum("status").default('todo'),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  progress: integer("progress").default(0),
  tasks: jsonb("tasks").$type<string[]>().default([]),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Messages table for agent chat
export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").notNull().references(() => projects.id),
  senderId: varchar("sender_id"), // Nullable for agent messages
  senderType: text("sender_type").notNull(), // 'client', 'agent', 'system'
  content: text("content").notNull(),
  messageType: text("message_type").default('text'), // 'text', 'file', 'system'
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Files/Deliverables table
export const deliverables = pgTable("deliverables", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").notNull().references(() => projects.id),
  uploadedBy: varchar("uploaded_by").references(() => users.id),
  fileName: text("file_name").notNull(),
  filePath: text("file_path").notNull(),
  fileSize: integer("file_size"),
  fileType: text("file_type"),
  description: text("description"),
  version: text("version").default('1.0'),
  status: text("status").default('new'), // 'new', 'in_review', 'approved'
  demoUrl: text("demo_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Feedback table
export const feedback = pgTable("feedback", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").notNull().references(() => projects.id),
  weekId: varchar("week_id").references(() => timelineWeeks.id),
  clientId: varchar("client_id").notNull().references(() => users.id),
  rating: integer("rating"), // 1-5 stars
  thumbsRating: text("thumbs_rating"), // 'up', 'down'
  comments: text("comments"),
  feedbackType: text("feedback_type").default('milestone'), // 'milestone', 'general'
  status: text("status").default('pending'), // 'pending', 'approved', 'changes_requested'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Support tickets table
export const supportTickets = pgTable("support_tickets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").notNull().references(() => projects.id),
  clientId: varchar("client_id").notNull().references(() => users.id),
  assignedTo: varchar("assigned_to").references(() => users.id),
  subject: text("subject").notNull(),
  description: text("description"),
  priority: text("priority").default('normal'), // 'low', 'normal', 'high', 'urgent'
  status: text("status").default('open'), // 'open', 'in_progress', 'resolved', 'closed'
  ticketType: text("ticket_type").default('question'), // 'question', 'issue', 'request'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  projects: many(projects),
  messages: many(messages),
  feedback: many(feedback),
  supportTickets: many(supportTickets),
  deliverables: many(deliverables),
}));

export const projectsRelations = relations(projects, ({ one, many }) => ({
  client: one(users, {
    fields: [projects.clientId],
    references: [users.id],
  }),
  timelineWeeks: many(timelineWeeks),
  messages: many(messages),
  deliverables: many(deliverables),
  feedback: many(feedback),
  supportTickets: many(supportTickets),
}));

export const timelineWeeksRelations = relations(timelineWeeks, ({ one, many }) => ({
  project: one(projects, {
    fields: [timelineWeeks.projectId],
    references: [projects.id],
  }),
  feedback: many(feedback),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  project: one(projects, {
    fields: [messages.projectId],
    references: [projects.id],
  }),
  sender: one(users, {
    fields: [messages.senderId],
    references: [users.id],
  }),
}));

export const deliverablesRelations = relations(deliverables, ({ one }) => ({
  project: one(projects, {
    fields: [deliverables.projectId],
    references: [projects.id],
  }),
  uploader: one(users, {
    fields: [deliverables.uploadedBy],
    references: [users.id],
  }),
}));

export const feedbackRelations = relations(feedback, ({ one }) => ({
  project: one(projects, {
    fields: [feedback.projectId],
    references: [projects.id],
  }),
  client: one(users, {
    fields: [feedback.clientId],
    references: [users.id],
  }),
  week: one(timelineWeeks, {
    fields: [feedback.weekId],
    references: [timelineWeeks.id],
  }),
}));

export const supportTicketsRelations = relations(supportTickets, ({ one }) => ({
  project: one(projects, {
    fields: [supportTickets.projectId],
    references: [projects.id],
  }),
  client: one(users, {
    fields: [supportTickets.clientId],
    references: [users.id],
  }),
  assignee: one(users, {
    fields: [supportTickets.assignedTo],
    references: [users.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTimelineWeekSchema = createInsertSchema(timelineWeeks).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
});

export const insertDeliverableSchema = createInsertSchema(deliverables).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertFeedbackSchema = createInsertSchema(feedback).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSupportTicketSchema = createInsertSchema(supportTickets).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;

export type TimelineWeek = typeof timelineWeeks.$inferSelect;
export type InsertTimelineWeek = z.infer<typeof insertTimelineWeekSchema>;

export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;

export type Deliverable = typeof deliverables.$inferSelect;
export type InsertDeliverable = z.infer<typeof insertDeliverableSchema>;

export type Feedback = typeof feedback.$inferSelect;
export type InsertFeedback = z.infer<typeof insertFeedbackSchema>;

export type SupportTicket = typeof supportTickets.$inferSelect;
export type InsertSupportTicket = z.infer<typeof insertSupportTicketSchema>;
