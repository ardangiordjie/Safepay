import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBillSchema, insertPaymentSchema, insertChatMessageSchema, insertUserSchema, updateUserProfileSchema } from "@shared/schema";
import { detectFraudulentPayment } from "./lib/fraudDetection";
import { generateChatResponse, analyzeFraudWithAI } from "./lib/anthropic";
import { setupAuth, isAuthenticated } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  await setupAuth(app);

  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // User routes
  app.get("/api/user", isAuthenticated, async (req, res) => {
    const userId = (req as any).user.claims.sub;
    const user = await storage.getUser(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  });

  app.patch("/api/user", isAuthenticated, async (req, res) => {
    try {
      const userId = (req as any).user.claims.sub;
      const validatedUpdates = updateUserProfileSchema.parse(req.body);
      const user = await storage.updateUser(userId, validatedUpdates);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Bill routes
  app.get("/api/bills", isAuthenticated, async (req, res) => {
    const userId = (req as any).user.claims.sub;
    const bills = await storage.getBillsByUser(userId);
    res.json(bills);
  });

  app.get("/api/bills/:id", isAuthenticated, async (req, res) => {
    const bill = await storage.getBill(req.params.id);
    if (!bill) {
      return res.status(404).json({ error: "Bill not found" });
    }
    res.json(bill);
  });

  app.post("/api/bills", isAuthenticated, async (req, res) => {
    try {
      const userId = (req as any).user.claims.sub;
      const validatedData = insertBillSchema.parse({
        ...req.body,
        userId: userId,
      });
      const bill = await storage.createBill(validatedData);
      res.status(201).json(bill);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/bills/:id", isAuthenticated, async (req, res) => {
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

  app.delete("/api/bills/:id", isAuthenticated, async (req, res) => {
    const success = await storage.deleteBill(req.params.id);
    if (!success) {
      return res.status(404).json({ error: "Bill not found" });
    }
    res.status(204).send();
  });

  // Payment routes
  app.get("/api/payments", isAuthenticated, async (req, res) => {
    const userId = (req as any).user.claims.sub;
    const payments = await storage.getPaymentsByUser(userId);
    res.json(payments);
  });

  app.get("/api/payments/:id", isAuthenticated, async (req, res) => {
    const payment = await storage.getPayment(req.params.id);
    if (!payment) {
      return res.status(404).json({ error: "Payment not found" });
    }
    res.json(payment);
  });

  app.post("/api/payments", isAuthenticated, async (req, res) => {
    try {
      const userId = (req as any).user.claims.sub;
      const validatedData = insertPaymentSchema.parse({
        ...req.body,
        userId: userId,
      });

      // Check for fraud before creating payment
      const historicalPayments = await storage.getPaymentsByUser(userId);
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
          userId: userId,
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

  app.patch("/api/payments/:id", isAuthenticated, async (req, res) => {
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

  app.post("/api/payments/:id/approve", isAuthenticated, async (req, res) => {
    try {
      const userId = (req as any).user.claims.sub;
      // Update the payment with completed status
      const payment = await storage.updatePayment(req.params.id, {
        requiresApproval: false,
        flagged: false,
        approvedBy: userId,
        approvedAt: new Date(),
        status: "completed",
        processedDate: new Date(),
      });
      
      if (!payment) {
        return res.status(404).json({ error: "Payment not found" });
      }

      // Dismiss related fraud alert after successful payment update
      const fraudAlerts = await storage.getFraudAlertsByUser(userId);
      const relatedAlert = fraudAlerts.find((alert: any) => alert.paymentId === payment.id && !alert.dismissed);
      if (relatedAlert) {
        await storage.dismissFraudAlert(relatedAlert.id);
      }

      res.json(payment);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/payments/:id/reject", isAuthenticated, async (req, res) => {
    try {
      const userId = (req as any).user.claims.sub;
      // Update the payment with cancelled status
      const payment = await storage.updatePayment(req.params.id, {
        status: "cancelled",
        processedDate: new Date(),
      });
      
      if (!payment) {
        return res.status(404).json({ error: "Payment not found" });
      }

      // Dismiss related fraud alert after successful payment update
      const fraudAlerts = await storage.getFraudAlertsByUser(userId);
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
  app.get("/api/chat/messages", isAuthenticated, async (req, res) => {
    const userId = (req as any).user.claims.sub;
    const messages = await storage.getChatMessagesByUser(userId);
    res.json(messages);
  });

  app.post("/api/chat/messages", isAuthenticated, async (req, res) => {
    try {
      const userId = (req as any).user.claims.sub;
      const { content } = req.body;
      
      // Save user message
      const userMessage = await storage.createChatMessage({
        userId: userId,
        role: "user",
        content,
      });

      // Get context for AI
      const bills = await storage.getBillsByUser(userId);
      const payments = await storage.getPaymentsByUser(userId);
      const user = await storage.getUser(userId);
      const conversationHistory = await storage.getChatMessagesByUser(userId);

      // Generate AI response
      const userName = user?.firstName || user?.email || "there";
      const aiResponse = await generateChatResponse(
        content,
        {
          bills,
          payments,
          userName,
        },
        conversationHistory.slice(-10).map((msg) => ({
          role: msg.role as "user" | "assistant",
          content: msg.content,
        }))
      );

      // Save AI response
      const assistantMessage = await storage.createChatMessage({
        userId: userId,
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
  app.get("/api/fraud-alerts", isAuthenticated, async (req, res) => {
    const userId = (req as any).user.claims.sub;
    const alerts = await storage.getFraudAlertsByUser(userId);
    res.json(alerts);
  });

  app.post("/api/fraud-alerts/:id/dismiss", isAuthenticated, async (req, res) => {
    const success = await storage.dismissFraudAlert(req.params.id);
    if (!success) {
      return res.status(404).json({ error: "Fraud alert not found" });
    }
    res.status(204).send();
  });

  // Dashboard stats
  app.get("/api/dashboard/stats", isAuthenticated, async (req, res) => {
    const userId = (req as any).user.claims.sub;
    const bills = await storage.getBillsByUser(userId);
    const payments = await storage.getPaymentsByUser(userId);
    const fraudAlerts = await storage.getFraudAlertsByUser(userId);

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
