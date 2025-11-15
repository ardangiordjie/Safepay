import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBillSchema, insertPaymentSchema, insertChatMessageSchema, insertUserSchema } from "@shared/schema";
import { detectFraudulentPayment } from "./lib/fraudDetection";
import { generateChatResponse, analyzeFraudWithAI } from "./lib/anthropic";
import { seedDemoData } from "./lib/seedData";

export async function registerRoutes(app: Express): Promise<Server> {
  // Demo user ID (in a real app, this would come from authentication)
  const DEMO_USER_ID = "demo-user";

  // Initialize demo user and seed data if not exists
  (async () => {
    const existingUser = await storage.getUser(DEMO_USER_ID);
    if (!existingUser) {
      await storage.createUser({
        name: "Margaret Anderson",
        email: "margaret@example.com",
        phone: "(555) 123-4567",
        role: "senior",
        caregiverId: null,
      });
      await seedDemoData(DEMO_USER_ID);
    }
  })();

  // User routes
  app.get("/api/user", async (req, res) => {
    const user = await storage.getUser(DEMO_USER_ID);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  });

  app.patch("/api/user", async (req, res) => {
    try {
      const updates = req.body;
      const user = await storage.updateUser(DEMO_USER_ID, updates);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Bill routes
  app.get("/api/bills", async (req, res) => {
    const bills = await storage.getBillsByUser(DEMO_USER_ID);
    res.json(bills);
  });

  app.get("/api/bills/:id", async (req, res) => {
    const bill = await storage.getBill(req.params.id);
    if (!bill) {
      return res.status(404).json({ error: "Bill not found" });
    }
    res.json(bill);
  });

  app.post("/api/bills", async (req, res) => {
    try {
      const validatedData = insertBillSchema.parse({
        ...req.body,
        userId: DEMO_USER_ID,
      });
      const bill = await storage.createBill(validatedData);
      res.status(201).json(bill);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/bills/:id", async (req, res) => {
    try {
      const updates = req.body;
      const bill = await storage.updateBill(req.params.id, updates);
      if (!bill) {
        return res.status(404).json({ error: "Bill not found" });
      }
      res.json(bill);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/bills/:id", async (req, res) => {
    const success = await storage.deleteBill(req.params.id);
    if (!success) {
      return res.status(404).json({ error: "Bill not found" });
    }
    res.status(204).send();
  });

  // Payment routes
  app.get("/api/payments", async (req, res) => {
    const payments = await storage.getPaymentsByUser(DEMO_USER_ID);
    res.json(payments);
  });

  app.get("/api/payments/:id", async (req, res) => {
    const payment = await storage.getPayment(req.params.id);
    if (!payment) {
      return res.status(404).json({ error: "Payment not found" });
    }
    res.json(payment);
  });

  app.post("/api/payments", async (req, res) => {
    try {
      const validatedData = insertPaymentSchema.parse({
        ...req.body,
        userId: DEMO_USER_ID,
      });

      // Check for fraud before creating payment
      const historicalPayments = await storage.getPaymentsByUser(DEMO_USER_ID);
      const fraudCheck = await detectFraudulentPayment(
        { payee: validatedData.payee, amount: validatedData.amount },
        historicalPayments
      );

      // If flagged, get AI-enhanced fraud explanation
      let finalReason = fraudCheck.reason;
      let finalSeverity = fraudCheck.severity;

      if (fraudCheck.isFlagged) {
        try {
          const aiAnalysis = await analyzeFraudWithAI(
            { payee: validatedData.payee, amount: validatedData.amount },
            historicalPayments
          );
          finalReason = aiAnalysis.explanation;
          finalSeverity = aiAnalysis.riskLevel;
        } catch (error) {
          console.error("AI fraud analysis failed, using heuristic result:", error);
        }
      }

      let payment = await storage.createPayment({
        ...validatedData,
        flagged: fraudCheck.isFlagged,
        flagReason: finalReason,
        requiresApproval: fraudCheck.isFlagged && finalSeverity !== "low",
      });

      // Create fraud alert if flagged
      if (fraudCheck.isFlagged) {
        await storage.createFraudAlert({
          paymentId: payment.id,
          userId: DEMO_USER_ID,
          reason: finalReason,
          severity: finalSeverity,
          dismissed: false,
        });
      }

      res.status(201).json(payment);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/payments/:id", async (req, res) => {
    try {
      const updates = req.body;
      const payment = await storage.updatePayment(req.params.id, updates);
      if (!payment) {
        return res.status(404).json({ error: "Payment not found" });
      }
      res.json(payment);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/payments/:id/approve", async (req, res) => {
    try {
      // Update the payment with completed status
      const payment = await storage.updatePayment(req.params.id, {
        requiresApproval: false,
        flagged: false,
        approvedBy: DEMO_USER_ID,
        approvedAt: new Date(),
        status: "completed",
        processedDate: new Date(),
      });
      
      if (!payment) {
        return res.status(404).json({ error: "Payment not found" });
      }

      // Dismiss related fraud alert after successful payment update
      const fraudAlerts = await storage.getFraudAlertsByUser(DEMO_USER_ID);
      const relatedAlert = fraudAlerts.find((alert: any) => alert.paymentId === payment.id && !alert.dismissed);
      if (relatedAlert) {
        await storage.dismissFraudAlert(relatedAlert.id);
      }

      res.json(payment);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/payments/:id/reject", async (req, res) => {
    try {
      // Update the payment with cancelled status
      const payment = await storage.updatePayment(req.params.id, {
        status: "cancelled",
        processedDate: new Date(),
      });
      
      if (!payment) {
        return res.status(404).json({ error: "Payment not found" });
      }

      // Dismiss related fraud alert after successful payment update
      const fraudAlerts = await storage.getFraudAlertsByUser(DEMO_USER_ID);
      const relatedAlert = fraudAlerts.find((alert: any) => alert.paymentId === payment.id && !alert.dismissed);
      if (relatedAlert) {
        await storage.dismissFraudAlert(relatedAlert.id);
      }

      res.json(payment);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Chat routes
  app.get("/api/chat/messages", async (req, res) => {
    const messages = await storage.getChatMessagesByUser(DEMO_USER_ID);
    res.json(messages);
  });

  app.post("/api/chat/messages", async (req, res) => {
    try {
      const { content } = req.body;
      
      // Save user message
      const userMessage = await storage.createChatMessage({
        userId: DEMO_USER_ID,
        role: "user",
        content,
      });

      // Get context for AI
      const bills = await storage.getBillsByUser(DEMO_USER_ID);
      const payments = await storage.getPaymentsByUser(DEMO_USER_ID);
      const user = await storage.getUser(DEMO_USER_ID);
      const conversationHistory = await storage.getChatMessagesByUser(DEMO_USER_ID);

      // Generate AI response
      const aiResponse = await generateChatResponse(
        content,
        {
          bills,
          payments,
          userName: user?.name || "there",
        },
        conversationHistory.slice(-10).map((msg) => ({
          role: msg.role as "user" | "assistant",
          content: msg.content,
        }))
      );

      // Save AI response
      const assistantMessage = await storage.createChatMessage({
        userId: DEMO_USER_ID,
        role: "assistant",
        content: aiResponse,
      });

      res.json({
        userMessage,
        assistantMessage,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Fraud alert routes
  app.get("/api/fraud-alerts", async (req, res) => {
    const alerts = await storage.getFraudAlertsByUser(DEMO_USER_ID);
    res.json(alerts);
  });

  app.post("/api/fraud-alerts/:id/dismiss", async (req, res) => {
    const success = await storage.dismissFraudAlert(req.params.id);
    if (!success) {
      return res.status(404).json({ error: "Fraud alert not found" });
    }
    res.status(204).send();
  });

  // Dashboard stats
  app.get("/api/dashboard/stats", async (req, res) => {
    const bills = await storage.getBillsByUser(DEMO_USER_ID);
    const payments = await storage.getPaymentsByUser(DEMO_USER_ID);
    const fraudAlerts = await storage.getFraudAlertsByUser(DEMO_USER_ID);

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const upcomingPayments = payments.filter(
      (p) => p.status === "scheduled" && new Date(p.scheduledDate) >= now
    );

    const completedThisMonth = payments.filter(
      (p) => p.status === "completed" && new Date(p.processedDate || p.createdAt) >= startOfMonth
    );

    res.json({
      totalBills: bills.filter((b) => b.status === "active").length,
      upcomingPayments: upcomingPayments.length,
      flaggedTransactions: fraudAlerts.length,
      completedThisMonth: completedThisMonth.length,
    });
  });

  const httpServer = createServer(app);

  return httpServer;
}
