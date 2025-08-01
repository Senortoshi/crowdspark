import { type Project, type InsertProject, type Funding, type InsertFunding, type User, type InsertUser } from "@shared/schema";
import { users, projects, funding } from "@shared/schema";
import { db } from "./db";
import { eq, desc, count, sum, gt, and, gte } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  // Project operations
  getProject(id: string): Promise<Project | undefined>;
  getProjects(category?: string): Promise<Project[]>;
  createProject(project: InsertProject & { fundingAddress: string }): Promise<Project>;
  updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;
  
  // Funding operations
  getFundingForProject(projectId: string): Promise<Funding[]>;
  createFunding(funding: InsertFunding): Promise<Funding>;
  
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Statistics
  getProjectStats(): Promise<{
    projectsFunded: number;
    bsvRaised: string;
    activeInvestors: number;
    successRate: number;
  }>;
  
  getCategoryStats(): Promise<{
    ideas: number;
    fundingRequired: number;
    inProgress: number;
    completed: number;
  }>;
}

export class MemStorage implements IStorage {
  private projects: Map<string, Project>;
  private funding: Map<string, Funding>;
  private users: Map<string, User>;

  constructor() {
    this.projects = new Map();
    this.funding = new Map();
    this.users = new Map();
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async getProjects(category?: string): Promise<Project[]> {
    const allProjects = Array.from(this.projects.values());
    if (category) {
      return allProjects.filter(project => project.category === category);
    }
    return allProjects;
  }

  async createProject(insertProject: InsertProject & { fundingAddress: string }): Promise<Project> {
    const id = randomUUID();
    const now = new Date();
    const project: Project = {
      ...insertProject,
      id,
      fundingRaised: "0",
      status: "active",
      createdAt: now,
      updatedAt: now,
    };
    this.projects.set(id, project);
    return project;
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;
    
    const updatedProject = { 
      ...project, 
      ...updates, 
      updatedAt: new Date() 
    };
    this.projects.set(id, updatedProject);
    return updatedProject;
  }

  async deleteProject(id: string): Promise<boolean> {
    return this.projects.delete(id);
  }

  async getFundingForProject(projectId: string): Promise<Funding[]> {
    return Array.from(this.funding.values()).filter(
      funding => funding.projectId === projectId
    );
  }

  async createFunding(insertFunding: InsertFunding): Promise<Funding> {
    const id = randomUUID();
    const funding: Funding = {
      ...insertFunding,
      id,
      createdAt: new Date(),
    };
    this.funding.set(id, funding);
    
    // Update project funding raised
    const project = this.projects.get(insertFunding.projectId);
    if (project) {
      const currentRaised = parseFloat(project.fundingRaised || "0");
      const newAmount = parseFloat(insertFunding.amount);
      const newTotal = (currentRaised + newAmount).toString();
      
      await this.updateProject(insertFunding.projectId, {
        fundingRaised: newTotal
      });
    }
    
    return funding;
  }

  async updateProjectFundingFromBlockchain(projectId: string, actualBalance: string): Promise<Project | undefined> {
    const project = this.projects.get(projectId);
    if (!project) return undefined;
    
    const previousBalance = parseFloat(project.fundingRaised || "0");
    const currentBalance = parseFloat(actualBalance);
    
    // Create funding record for new blockchain funding
    if (currentBalance > previousBalance) {
      const newFunding = currentBalance - previousBalance;
      await this.createFunding({
        projectId,
        investorId: "blockchain-investor",
        amount: newFunding.toFixed(8)
      });
    }
    
    const updatedProject = {
      ...project,
      fundingRaised: actualBalance,
      updatedAt: new Date()
    };
    this.projects.set(projectId, updatedProject);
    return updatedProject;
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      user => user.username === username
    );
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      user => user.email === email
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async getProjectStats(): Promise<{
    projectsFunded: number;
    bsvRaised: string;
    activeInvestors: number;
    successRate: number;
  }> {
    const allProjects = Array.from(this.projects.values());
    const completedProjects = allProjects.filter(p => p.status === "completed");
    const fundedProjects = allProjects.filter(p => parseFloat(p.fundingRaised || "0") > 0);
    const allFunding = Array.from(this.funding.values());
    
    // Calculate total BSV raised from actual project balances (reflects real blockchain funding)
    const totalRaised = allProjects.reduce((sum, project) => {
      return sum + parseFloat(project.fundingRaised || "0");
    }, 0);
    
    const uniqueInvestors = new Set(allFunding.map(f => f.investorId)).size;
    const successRate = allProjects.length > 0 ? 
      Math.round((completedProjects.length / allProjects.length) * 100) : 0;

    return {
      projectsFunded: fundedProjects.length,
      bsvRaised: totalRaised.toFixed(8),
      activeInvestors: uniqueInvestors,
      successRate
    };
  }

  async getCategoryStats(): Promise<{
    ideas: number;
    fundingRequired: number;
    inProgress: number;
    completed: number;
  }> {
    const allProjects = Array.from(this.projects.values());
    
    return {
      ideas: allProjects.filter(p => p.category === "ideas").length,
      fundingRequired: allProjects.filter(p => p.category === "funding-required").length,
      inProgress: allProjects.filter(p => p.category === "in-progress").length,
      completed: allProjects.filter(p => p.category === "completed").length,
    };
  }
}

export class DatabaseStorage implements IStorage {
  async getProject(id: string): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project || undefined;
  }

  async getProjects(category?: string): Promise<Project[]> {
    if (category) {
      return await db.select().from(projects).where(eq(projects.category, category)).orderBy(desc(projects.createdAt));
    }
    return await db.select().from(projects).orderBy(desc(projects.createdAt));
  }

  async createProject(insertProject: InsertProject & { fundingAddress: string }): Promise<Project> {
    const [project] = await db
      .insert(projects)
      .values(insertProject)
      .returning();
    return project;
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined> {
    const [project] = await db
      .update(projects)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(projects.id, id))
      .returning();
    return project || undefined;
  }

  async deleteProject(id: string): Promise<boolean> {
    const result = await db.delete(projects).where(eq(projects.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  async getFundingForProject(projectId: string): Promise<Funding[]> {
    return await db.select().from(funding).where(eq(funding.projectId, projectId)).orderBy(desc(funding.createdAt));
  }

  async createFunding(insertFunding: InsertFunding): Promise<Funding> {
    const [fundingRecord] = await db
      .insert(funding)
      .values(insertFunding)
      .returning();
    return fundingRecord;
  }

  // Update project funding from blockchain
  async updateProjectFundingFromBlockchain(projectId: string, actualBalance: string): Promise<Project | undefined> {
    const [updatedProject] = await db
      .update(projects)
      .set({ 
        fundingRaised: actualBalance,
        updatedAt: new Date()
      })
      .where(eq(projects.id, projectId))
      .returning();
    return updatedProject || undefined;
  }

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getProjectStats(): Promise<{
    projectsFunded: number;
    bsvRaised: string;
    activeInvestors: number;
    successRate: number;
  }> {
    // Get total projects count
    const [projectsCount] = await db.select({ count: count() }).from(projects);
    
    // Get projects that have received any funding (fundingRaised > 0)
    const [projectsWithFunding] = await db.select({ count: count() })
      .from(projects)
      .where(gt(projects.fundingRaised, "0"));
    
    // Get completed projects count (projects with status = completed)
    const [completedCount] = await db.select({ count: count() })
      .from(projects)
      .where(eq(projects.status, "completed"));
    
    // Get total BSV raised from projects (sum of fundingRaised)
    const [totalProjectsRaised] = await db.select({ 
      total: sum(projects.fundingRaised) 
    }).from(projects);
    
    // Get total from funding transactions as backup
    const [totalFundingRaised] = await db.select({ 
      total: sum(funding.amount) 
    }).from(funding);
    
    // Get unique investors count
    const uniqueInvestors = await db.selectDistinct({ 
      investorId: funding.investorId 
    }).from(funding);
    const investorsCount = uniqueInvestors.length;

    // Calculate success rate (completed projects / total projects)
    const successRate = projectsCount.count > 0 ? 
      Math.round((completedCount.count / projectsCount.count) * 100) : 0;

    // Use the higher of the two totals (projects.fundingRaised or funding.amount)
    const totalRaised = totalProjectsRaised.total || totalFundingRaised.total || "0.00000000";

    return {
      projectsFunded: projectsWithFunding.count, // Projects that received funding
      bsvRaised: totalRaised,
      activeInvestors: investorsCount,
      successRate
    };
  }

  async getCategoryStats(): Promise<{
    ideas: number;
    fundingRequired: number;
    inProgress: number;
    completed: number;
  }> {
    const [ideas] = await db.select({ count: count() }).from(projects).where(eq(projects.category, "ideas"));
    const [fundingRequired] = await db.select({ count: count() }).from(projects).where(eq(projects.category, "funding-required"));
    const [inProgress] = await db.select({ count: count() }).from(projects).where(eq(projects.category, "in-progress"));
    const [completed] = await db.select({ count: count() }).from(projects).where(eq(projects.category, "completed"));

    return {
      ideas: ideas.count,
      fundingRequired: fundingRequired.count,
      inProgress: inProgress.count,
      completed: completed.count,
    };
  }
}

export const storage = new DatabaseStorage();
