import Anthropic from "@anthropic-ai/sdk";
import { type Bill, type Payment } from "@shared/schema";

const anthropic = new Anthropic({
  apiKey: process.env.AI_INTEGRATIONS_ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_ANTHROPIC_BASE_URL,
});

interface ChatContext {
  bills: Bill[];
  payments: Payment[];
  userName: string;
}

/**
 * Generates a response from Claude based on user message and context
 */
export async function generateChatResponse(
  userMessage: string,
  context: ChatContext,
  conversationHistory: Array<{ role: "user" | "assistant"; content: string }>
): Promise<string> {
  const systemPrompt = `You are a helpful, friendly AI assistant for SafePay, a bill payment service for seniors and their caregivers. Your role is to:

1. Help users understand their bills and payment schedule in simple, clear language
2. Answer questions about upcoming payments, due dates, and amounts
3. Explain payment statuses and history
4. Provide guidance on managing bills without overwhelming technical details
5. Be patient, warm, and supportive - remember you're helping seniors who may not be tech-savvy

Current user context:
- User name: ${context.userName}
- Active bills: ${context.bills.length}
- Recent payments: ${context.payments.length}

Available bills:
${context.bills.map((bill) => `- ${bill.payee}: $${bill.amount} (${bill.frequency}, due ${new Date(bill.nextDueDate).toLocaleDateString()})`).join("\n")}

Recent payment history:
${context.payments.slice(0, 5).map((payment) => `- ${payment.payee}: $${payment.amount} on ${new Date(payment.scheduledDate).toLocaleDateString()} (${payment.status})`).join("\n")}

Keep responses concise, friendly, and easy to understand. Use everyday language, not technical jargon.`;

  try {
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemPrompt,
      messages: [
        ...conversationHistory.map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
        {
          role: "user",
          content: userMessage,
        },
      ],
    });

    const textContent = response.content.find((block) => block.type === "text");
    return textContent && "text" in textContent ? textContent.text : "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Anthropic API error:", error);
    return "I'm having trouble connecting right now. Please try again in a moment.";
  }
}

/**
 * Analyzes a payment for fraud using AI
 */
export async function analyzeFraudWithAI(
  payment: { payee: string; amount: string },
  historicalPayments: Payment[]
): Promise<{ explanation: string; riskLevel: "low" | "medium" | "high" }> {
  const payeePayments = historicalPayments.filter(
    (p) => p.payee.toLowerCase() === payment.payee.toLowerCase()
  );

  const prompt = `Analyze this bill payment for potential fraud or errors:

New Payment:
- Payee: ${payment.payee}
- Amount: $${payment.amount}

Historical payments to this payee:
${payeePayments.length > 0 
  ? payeePayments.map((p) => `- $${p.amount} on ${new Date(p.scheduledDate).toLocaleDateString()}`).join("\n")
  : "No previous payments to this payee"
}

Provide a brief, plain-English explanation (2-3 sentences) of whether this payment looks suspicious and why. Focus on amount patterns and whether this is a new payee. Rate the risk as low, medium, or high.`;

  try {
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 300,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const textContent = response.content.find((block) => block.type === "text");
    const explanation = textContent && "text" in textContent ? textContent.text : "";

    // Simple risk level detection from response
    const lowerText = explanation.toLowerCase();
    let riskLevel: "low" | "medium" | "high" = "low";
    
    if (lowerText.includes("high risk") || lowerText.includes("very suspicious") || lowerText.includes("unusual")) {
      riskLevel = "high";
    } else if (lowerText.includes("medium risk") || lowerText.includes("somewhat suspicious") || lowerText.includes("caution")) {
      riskLevel = "medium";
    }

    return { explanation, riskLevel };
  } catch (error) {
    console.error("Anthropic fraud analysis error:", error);
    return {
      explanation: "Unable to analyze this payment at the moment.",
      riskLevel: "low",
    };
  }
}
