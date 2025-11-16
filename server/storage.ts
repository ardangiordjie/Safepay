import {
  type User,
  type UpsertUser,
  type InsertUser,
  type Bill,
  type InsertBill,
  type Payment,
  type InsertPayment,
  type ChatMessage,
  type InsertChatMessage,
  type FraudAlert,
  type InsertFraudAlert,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Bill methods
  getBill(id: string): Promise<Bill | undefined>;
  getBillsByUser(userId: string): Promise<Bill[]>;
  createBill(bill: InsertBill): Promise<Bill>;
  updateBill(id: string, updates: Partial<InsertBill>): Promise<Bill | undefined>;
  deleteBill(id: string): Promise<boolean>;

  // Payment methods
  getPayment(id: string): Promise<Payment | undefined>;
  getPaymentsByUser(userId: string): Promise<Payment[]>;
  getPaymentsByBill(billId: string): Promise<Payment[]>;
  createPayment(payment: InsertPayment): Promise<Payment>;
  updatePayment(id: string, updates: Partial<InsertPayment>): Promise<Payment | undefined>;

  // Chat message methods
  getChatMessagesByUser(userId: string): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;

  // Fraud alert methods
  getFraudAlert(id: string): Promise<FraudAlert | undefined>;
  getFraudAlertsByUser(userId: string): Promise<FraudAlert[]>;
  createFraudAlert(alert: InsertFraudAlert): Promise<FraudAlert>;
  dismissFraudAlert(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private bills: Map<string, Bill>;
  private payments: Map<string, Payment>;
  private chatMessages: Map<string, ChatMessage>;
  private fraudAlerts: Map<string, FraudAlert>;

  constructor() {
    this.users = new Map();
    this.bills = new Map();
    this.payments = new Map();
    this.chatMessages = new Map();
    this.fraudAlerts = new Map();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find((user) => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      id,
      email: insertUser.email ?? null,
      firstName: insertUser.firstName ?? null,
      lastName: insertUser.lastName ?? null,
      profileImageUrl: insertUser.profileImageUrl ?? null,
      phone: insertUser.phone ?? null,
      role: insertUser.role ?? "senior",
      caregiverId: insertUser.caregiverId ?? null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updated = { ...user, ...updates, updatedAt: new Date() };
    this.users.set(id, updated);
    return updated;
  }

  async upsertUser(upsertData: UpsertUser): Promise<User> {
    const existingUser = upsertData.id ? this.users.get(upsertData.id) : undefined;
    
    if (existingUser) {
      const updated: User = {
        ...existingUser,
        email: upsertData.email ?? existingUser.email,
        firstName: upsertData.firstName ?? existingUser.firstName,
        lastName: upsertData.lastName ?? existingUser.lastName,
        profileImageUrl: upsertData.profileImageUrl ?? existingUser.profileImageUrl,
        phone: upsertData.phone ?? existingUser.phone,
        role: upsertData.role ?? existingUser.role,
        caregiverId: upsertData.caregiverId ?? existingUser.caregiverId,
        updatedAt: new Date(),
      };
      this.users.set(existingUser.id, updated);
      return updated;
    }
    
    const id = upsertData.id || randomUUID();
    const user: User = {
      id,
      email: upsertData.email ?? null,
      firstName: upsertData.firstName ?? null,
      lastName: upsertData.lastName ?? null,
      profileImageUrl: upsertData.profileImageUrl ?? null,
      phone: upsertData.phone ?? null,
      role: upsertData.role ?? "senior",
      caregiverId: upsertData.caregiverId ?? null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  // Bill methods
  async getBill(id: string): Promise<Bill | undefined> {
    return this.bills.get(id);
  }

  async getBillsByUser(userId: string): Promise<Bill[]> {
    return Array.from(this.bills.values()).filter((bill) => bill.userId === userId);
  }

  async createBill(insertBill: InsertBill): Promise<Bill> {
    const id = randomUUID();
    const bill: Bill = {
      id,
      userId: insertBill.userId,
      payee: insertBill.payee,
      amount: insertBill.amount,
      category: insertBill.category,
      frequency: insertBill.frequency,
      nextDueDate: insertBill.nextDueDate,
      status: insertBill.status ?? "active",
      createdAt: new Date(),
    };
    this.bills.set(id, bill);
    return bill;
  }

  async updateBill(id: string, updates: Partial<InsertBill>): Promise<Bill | undefined> {
    const bill = this.bills.get(id);
    if (!bill) return undefined;
    const updated = { ...bill, ...updates };
    this.bills.set(id, updated);
    return updated;
  }

  async deleteBill(id: string): Promise<boolean> {
    return this.bills.delete(id);
  }

  // Payment methods
  async getPayment(id: string): Promise<Payment | undefined> {
    return this.payments.get(id);
  }

  async getPaymentsByUser(userId: string): Promise<Payment[]> {
    return Array.from(this.payments.values())
      .filter((payment) => payment.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getPaymentsByBill(billId: string): Promise<Payment[]> {
    return Array.from(this.payments.values())
      .filter((payment) => payment.billId === billId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async createPayment(insertPayment: InsertPayment): Promise<Payment> {
    const id = randomUUID();
    const payment: Payment = {
      id,
      billId: insertPayment.billId,
      userId: insertPayment.userId,
      payee: insertPayment.payee,
      amount: insertPayment.amount,
      status: insertPayment.status ?? "scheduled",
      scheduledDate: insertPayment.scheduledDate,
      processedDate: insertPayment.processedDate ?? null,
      stripePaymentIntentId: insertPayment.stripePaymentIntentId ?? null,
      flagged: insertPayment.flagged ?? false,
      flagReason: insertPayment.flagReason ?? null,
      requiresApproval: insertPayment.requiresApproval ?? false,
      approvedBy: insertPayment.approvedBy ?? null,
      approvedAt: insertPayment.approvedAt ?? null,
      createdAt: new Date(),
    };
    this.payments.set(id, payment);
    return payment;
  }

  async updatePayment(id: string, updates: Partial<InsertPayment>): Promise<Payment | undefined> {
    const payment = this.payments.get(id);
    if (!payment) return undefined;
    const updated = { ...payment, ...updates };
    this.payments.set(id, updated);
    return updated;
  }

  // Chat message methods
  async getChatMessagesByUser(userId: string): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter((msg) => msg.userId === userId)
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }

  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = { ...insertMessage, id, createdAt: new Date() };
    this.chatMessages.set(id, message);
    return message;
  }

  // Fraud alert methods
  async getFraudAlert(id: string): Promise<FraudAlert | undefined> {
    return this.fraudAlerts.get(id);
  }

  async getFraudAlertsByUser(userId: string): Promise<FraudAlert[]> {
    return Array.from(this.fraudAlerts.values())
      .filter((alert) => alert.userId === userId && !alert.dismissed)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async createFraudAlert(insertAlert: InsertFraudAlert): Promise<FraudAlert> {
    const id = randomUUID();
    const alert: FraudAlert = {
      id,
      paymentId: insertAlert.paymentId,
      userId: insertAlert.userId,
      reason: insertAlert.reason,
      severity: insertAlert.severity ?? "medium",
      dismissed: insertAlert.dismissed ?? false,
      createdAt: new Date(),
    };
    this.fraudAlerts.set(id, alert);
    return alert;
  }

  async dismissFraudAlert(id: string): Promise<boolean> {
    const alert = this.fraudAlerts.get(id);
    if (!alert) return false;
    alert.dismissed = true;
    this.fraudAlerts.set(id, alert);
    return true;
  }
}

export const storage = new MemStorage();
