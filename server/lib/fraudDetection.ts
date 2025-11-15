import { type Payment } from "@shared/schema";

interface PaymentPattern {
  averageAmount: number;
  maxAmount: number;
  minAmount: number;
  frequency: number;
}

/**
 * Analyzes payment patterns to detect potential fraud
 */
export async function detectFraudulentPayment(
  newPayment: { payee: string; amount: string },
  historicalPayments: Payment[]
): Promise<{ isFlagged: boolean; reason: string; severity: "low" | "medium" | "high" }> {
  const paymentAmount = parseFloat(newPayment.amount);
  
  // Get payments to the same payee
  const payeePayments = historicalPayments.filter(
    (p) => p.payee.toLowerCase() === newPayment.payee.toLowerCase()
  );

  // Check if this is a new payee
  const isNewPayee = payeePayments.length === 0;
  
  if (isNewPayee && paymentAmount > 500) {
    return {
      isFlagged: true,
      severity: "high",
      reason: `This is a new payee not in your regular bill list, and the amount ($${paymentAmount.toFixed(2)}) is unusually high for a first-time payment. We recommend verifying this is a legitimate bill before proceeding.`
    };
  }

  if (payeePayments.length > 0) {
    // Calculate payment patterns
    const amounts = payeePayments.map((p) => parseFloat(p.amount));
    const avgAmount = amounts.reduce((a, b) => a + b, 0) / amounts.length;
    const maxAmount = Math.max(...amounts);
    
    // Check for unusual amount
    const deviationFromAvg = ((paymentAmount - avgAmount) / avgAmount) * 100;
    
    if (deviationFromAvg > 200) {
      return {
        isFlagged: true,
        severity: "high",
        reason: `This payment is unusually high compared to your typical bills. Your average payment to ${newPayment.payee} is $${avgAmount.toFixed(2)}, but this one is $${paymentAmount.toFixed(2)} - almost ${Math.round(paymentAmount / avgAmount)} times higher than normal.`
      };
    }
    
    if (deviationFromAvg > 100) {
      return {
        isFlagged: true,
        severity: "medium",
        reason: `This payment amount ($${paymentAmount.toFixed(2)}) is significantly higher than your usual payments to ${newPayment.payee}, which average around $${avgAmount.toFixed(2)}. You may want to double-check this bill.`
      };
    }

    if (paymentAmount > maxAmount * 1.5) {
      return {
        isFlagged: true,
        severity: "medium",
        reason: `This payment ($${paymentAmount.toFixed(2)}) is higher than any previous payment you've made to ${newPayment.payee}. Your highest payment to them was $${maxAmount.toFixed(2)}.`
      };
    }
  }

  // Check for suspiciously round numbers on large amounts
  if (paymentAmount >= 1000 && paymentAmount % 100 === 0) {
    return {
      isFlagged: true,
      severity: "low",
      reason: `This is a large, round-number payment ($${paymentAmount.toFixed(2)}). While this could be legitimate, bills are usually specific amounts with cents included. Please verify this is correct.`
    };
  }

  return {
    isFlagged: false,
    reason: "",
    severity: "low"
  };
}

/**
 * Generates a plain English explanation of why a payment was flagged
 */
export function generateFraudExplanation(
  payment: Payment,
  historicalPayments: Payment[]
): string {
  const payeePayments = historicalPayments.filter(
    (p) => p.payee.toLowerCase() === payment.payee.toLowerCase()
  );

  if (payeePayments.length === 0) {
    return `This payee (${payment.payee}) is not in your regular list of bills, and we haven't seen any previous payments to them.`;
  }

  const amounts = payeePayments.map((p) => parseFloat(p.amount));
  const avgAmount = amounts.reduce((a, b) => a + b, 0) / amounts.length;
  const paymentAmount = parseFloat(payment.amount);

  return `Based on your payment history with ${payment.payee}, you typically pay around $${avgAmount.toFixed(2)}. This payment of $${paymentAmount.toFixed(2)} is unusual.`;
}
