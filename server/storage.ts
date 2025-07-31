import { type Project, type InsertProject, type Funding, type InsertFunding, type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Project operations
  getProject(id: string): Promise<Project | undefined>;
  getProjects(category?: string): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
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

  async createProject(insertProject: InsertProject): Promise<Project> {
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
    const allFunding = Array.from(this.funding.values());
    
    const totalRaised = allFunding.reduce((sum, f) => sum + parseFloat(f.amount), 0);
    const uniqueInvestors = new Set(allFunding.map(f => f.investorId)).size;
    const successRate = allProjects.length > 0 ? 
      Math.round((completedProjects.length / allProjects.length) * 100) : 0;

    return {
      projectsFunded: completedProjects.length,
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

export const storage = new MemStorage();
