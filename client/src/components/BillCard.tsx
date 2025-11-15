import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PaymentStatusBadge, { type PaymentStatus } from "./PaymentStatusBadge";
import { Building2, Calendar, DollarSign } from "lucide-react";
import { format } from "date-fns";

export interface Bill {
  id: string;
  payee: string;
  amount: number;
  dueDate: Date;
  status: PaymentStatus;
  category: "utility" | "rent" | "insurance" | "medical" | "other";
  frequency: "one-time" | "weekly" | "monthly" | "quarterly" | "yearly";
}

interface BillCardProps {
  bill: Bill;
  onPay?: (billId: string) => void;
  onViewDetails?: (billId: string) => void;
}

export default function BillCard({ bill, onPay, onViewDetails }: BillCardProps) {
  const handlePay = () => {
    console.log(`Pay bill: ${bill.id}`);
    onPay?.(bill.id);
  };

  const handleViewDetails = () => {
    console.log(`View details: ${bill.id}`);
    onViewDetails?.(bill.id);
  };

  return (
    <Card className="hover-elevate" data-testid={`card-bill-${bill.id}`}>
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Building2 className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <h3 className="text-xl font-semibold truncate" data-testid={`text-payee-${bill.id}`}>
              {bill.payee}
            </h3>
          </div>
          <p className="text-sm text-muted-foreground capitalize">{bill.category}</p>
        </div>
        <PaymentStatusBadge status={bill.status} />
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-baseline justify-between">
          <div className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-muted-foreground" />
            <span className="text-3xl font-bold" data-testid={`text-amount-${bill.id}`}>
              ${bill.amount.toFixed(2)}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-base">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">Due:</span>
          <span className="font-medium" data-testid={`text-due-date-${bill.id}`}>
            {format(bill.dueDate, "MMM d, yyyy")}
          </span>
        </div>

        <div className="flex gap-2 pt-2">
          {bill.status === "scheduled" || bill.status === "flagged" || bill.status === "requires_approval" ? (
            <Button 
              className="flex-1 h-12 text-lg" 
              onClick={handlePay}
              variant={bill.status === "flagged" ? "destructive" : "default"}
              data-testid={`button-pay-${bill.id}`}
            >
              {bill.status === "requires_approval" ? "Review Payment" : "Pay Now"}
            </Button>
          ) : (
            <Button 
              className="flex-1 h-12 text-lg" 
              variant="secondary" 
              onClick={handleViewDetails}
              data-testid={`button-view-details-${bill.id}`}
            >
              View Details
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
