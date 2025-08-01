import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, decimal, integer, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: varchar("category", { length: 50 }).notNull(), // ideas, funding-required, in-progress, completed
  fundingGoal: decimal("funding_goal", { precision: 20, scale: 8 }).notNull(),
  fundingRaised: decimal("funding_raised", { precision: 20, scale: 8 }).default("0"),
  timeline: integer("timeline").notNull(), // weeks
  creatorId: varchar("creator_id").notNull(),
  fundingAddress: varchar("funding_address", { length: 64 }).notNull(), // BSV wallet address for receiving funds
  deployerInfo: varchar("deployer_info", { length: 500 }), // Creator contact info (optional)
  status: varchar("status", { length: 50 }).default("draft"), // draft, active, funded, completed, cancelled
  milestones: json("milestones").$type<Milestone[]>().default([]),
  images: json("images").$type<string[]>().default([]),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const funding = pgTable("funding", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").notNull().references(() => projects.id),
  investorId: varchar("investor_id").notNull(),
  amount: decimal("amount", { precision: 20, scale: 8 }).notNull(),
  transactionId: varchar("transaction_id"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: varchar("role", { length: 20 }).default("user"), // user, admin
  createdAt: timestamp("created_at").defaultNow(),
});

export interface Milestone {
  id: string;
  title: string;
  description: string;
  targetAmount: string;
  isCompleted: boolean;
  completedAt?: Date;
}

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  fundingRaised: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  fundingGoal: z.string().min(1, "Funding goal is required"),
  timeline: z.number().min(1, "Timeline must be at least 1 week"),
  fundingAddress: z.string().min(26, "Valid BSV address required").max(64), // Required - auto-generated
  deployerInfo: z.string().optional(),
});

export const insertFundingSchema = createInsertSchema(funding).omit({
  id: true,
  createdAt: true,
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = typeof projects.$inferSelect;
export type InsertFunding = z.infer<typeof insertFundingSchema>;
export type Funding = typeof funding.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Relations
export const projectsRelations = relations(projects, ({ many, one }) => ({
  funding: many(funding),
  creator: one(users, {
    fields: [projects.creatorId],
    references: [users.id],
  }),
}));

export const fundingRelations = relations(funding, ({ one }) => ({
  project: one(projects, {
    fields: [funding.projectId],
    references: [projects.id],
  }),
  investor: one(users, {
    fields: [funding.investorId],
    references: [users.id],
  }),
}));

export const usersRelations = relations(users, ({ many }) => ({
  createdProjects: many(projects),
  investments: many(funding),
}));

export const projectCategories = [
  { id: "ideas", name: "Ideas", description: "If you have an idea for a feature, task, or service, this is the place to pitch it for discussion." },
  { id: "funding-required", name: "Funding Required", description: "Once a pitched and approved idea has been picked up by a developer or team it goes here for community fundraising." },
  { id: "in-progress", name: "Work in Progress", description: "Approved ideas that have been picked up and successfully funded are moved here so their progress can be monitored." },
  { id: "completed", name: "Completed Tasks", description: "Once an item has been completed, all milestones met, and all funds paid out, the thread moves here." }
] as const;
