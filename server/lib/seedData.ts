import { storage } from "../storage";

export async function seedDemoData(userId: string) {
  // Check if data already exists
  const existingBills = await storage.getBillsByUser(userId);
  if (existingBills.length > 0) {
    return; // Already seeded
  }

  // Create demo bills
  const bills = [
    {
      userId,
      payee: "City Electric Co.",
      amount: "127.50",
      category: "utility",
      frequency: "monthly",
      nextDueDate: new Date(2025, 10, 20), // Nov 20, 2025
      status: "active",
    },
    {
      userId,
      payee: "Sunset Apartments",
      amount: "1850.00",
      category: "rent",
      frequency: "monthly",
      nextDueDate: new Date(2025, 11, 1), // Dec 1, 2025
      status: "active",
    },
    {
      userId,
      payee: "Blue Cross Insurance",
      amount: "285.00",
      category: "insurance",
      frequency: "monthly",
      nextDueDate: new Date(2025, 10, 25), // Nov 25, 2025
      status: "active",
    },
    {
      userId,
      payee: "Water Utility",
      amount: "45.30",
      category: "utility",
      frequency: "monthly",
      nextDueDate: new Date(2025, 11, 10), // Dec 10, 2025
      status: "active",
    },
    {
      userId,
      payee: "Internet Service",
      amount: "79.99",
      category: "utility",
      frequency: "monthly",
      nextDueDate: new Date(2025, 11, 5), // Dec 5, 2025
      status: "active",
    },
  ];

  const createdBills = await Promise.all(
    bills.map((bill) => storage.createBill(bill))
  );

  // Create historical payments
  const historicalPayments = [
    {
      billId: createdBills[0].id,
      userId,
      payee: "City Electric Co.",
      amount: "132.75",
      status: "completed",
      scheduledDate: new Date(2025, 8, 20),
      processedDate: new Date(2025, 8, 20),
      flagged: false,
      flagReason: null,
      requiresApproval: false,
      approvedBy: null,
      approvedAt: null,
      stripePaymentIntentId: null,
    },
    {
      billId: createdBills[0].id,
      userId,
      payee: "City Electric Co.",
      amount: "127.50",
      status: "completed",
      scheduledDate: new Date(2025, 9, 20),
      processedDate: new Date(2025, 9, 20),
      flagged: false,
      flagReason: null,
      requiresApproval: false,
      approvedBy: null,
      approvedAt: null,
      stripePaymentIntentId: null,
    },
    {
      billId: createdBills[1].id,
      userId,
      payee: "Sunset Apartments",
      amount: "1850.00",
      status: "completed",
      scheduledDate: new Date(2025, 9, 1),
      processedDate: new Date(2025, 9, 1),
      flagged: false,
      flagReason: null,
      requiresApproval: false,
      approvedBy: null,
      approvedAt: null,
      stripePaymentIntentId: null,
    },
    {
      billId: createdBills[1].id,
      userId,
      payee: "Sunset Apartments",
      amount: "1850.00",
      status: "completed",
      scheduledDate: new Date(2025, 10, 1),
      processedDate: new Date(2025, 10, 1),
      flagged: false,
      flagReason: null,
      requiresApproval: false,
      approvedBy: null,
      approvedAt: null,
      stripePaymentIntentId: null,
    },
    {
      billId: createdBills[2].id,
      userId,
      payee: "Blue Cross Insurance",
      amount: "285.00",
      status: "completed",
      scheduledDate: new Date(2025, 9, 25),
      processedDate: new Date(2025, 9, 25),
      flagged: false,
      flagReason: null,
      requiresApproval: false,
      approvedBy: null,
      approvedAt: null,
      stripePaymentIntentId: null,
    },
    {
      billId: createdBills[3].id,
      userId,
      payee: "Water Utility",
      amount: "45.30",
      status: "completed",
      scheduledDate: new Date(2025, 9, 10),
      processedDate: new Date(2025, 9, 10),
      flagged: false,
      flagReason: null,
      requiresApproval: false,
      approvedBy: null,
      approvedAt: null,
      stripePaymentIntentId: null,
    },
    {
      billId: createdBills[4].id,
      userId,
      payee: "Internet Service",
      amount: "79.99",
      status: "completed",
      scheduledDate: new Date(2025, 10, 5),
      processedDate: new Date(2025, 10, 5),
      flagged: false,
      flagReason: null,
      requiresApproval: false,
      approvedBy: null,
      approvedAt: null,
      stripePaymentIntentId: null,
    },
  ];

  await Promise.all(
    historicalPayments.map((payment) => storage.createPayment(payment))
  );

  // Create a flagged payment that requires approval
  await storage.createPayment({
    billId: createdBills[0].id,
    userId,
    payee: "Unknown Tech Services",
    amount: "850.00",
    status: "scheduled",
    scheduledDate: new Date(2025, 10, 25),
    processedDate: null,
    flagged: true,
    flagReason:
      "This is a new payee not in your regular bill list, and the amount ($850.00) is unusually high for a first-time payment. We recommend verifying this is a legitimate bill before proceeding.",
    requiresApproval: true,
    approvedBy: null,
    approvedAt: null,
    stripePaymentIntentId: null,
  });

  // Create initial chat messages
  await storage.createChatMessage({
    userId,
    role: "assistant",
    content:
      "Hello! I'm your SafePay assistant. I can help you review your bills, confirm payments, and answer any questions you have. What would you like to know?",
  });

  console.log("✅ Demo data seeded successfully");
}
