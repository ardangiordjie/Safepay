import { useQuery } from "@tanstack/react-query";
import PaymentHistoryTable from "@/components/PaymentHistoryTable";
import { Loader2 } from "lucide-react";
import type { Payment } from "@shared/schema";

export default function Payments() {
  const { data: payments = [], isLoading } = useQuery<Payment[]>({
    queryKey: ['/api/payments'],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-semibold mb-2">Payment History</h1>
        <p className="text-lg text-muted-foreground">
          Review all your past payments and transactions
        </p>
      </div>

      {payments.length === 0 ? (
        <div className="text-center py-16">
          <h3 className="text-2xl font-semibold mb-4">No payments yet</h3>
          <p className="text-lg text-muted-foreground">
            Your payment history will appear here once you start making payments
          </p>
        </div>
      ) : (
        <PaymentHistoryTable 
          payments={payments}
          onViewDetails={(paymentId) => {
            console.log('Viewing payment details:', paymentId);
          }}
        />
      )}
    </div>
  );
}
