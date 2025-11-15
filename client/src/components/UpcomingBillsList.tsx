import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import PaymentStatusBadge, { type PaymentStatus } from "./PaymentStatusBadge";
import { format } from "date-fns";
import { Calendar, DollarSign } from "lucide-react";
import emptyStateImage from "@assets/generated_images/Empty_state_relaxed_senior_3fd1dd46.png";

export interface UpcomingBill {
  id: string;
  payee: string;
  amount: number;
  dueDate: Date;
  status: PaymentStatus;
}

interface UpcomingBillsListProps {
  bills: UpcomingBill[];
  onPayNow?: (billId: string) => void;
  onAddBill?: () => void;
}

export default function UpcomingBillsList({ bills, onPayNow, onAddBill }: UpcomingBillsListProps) {
  const handlePayNow = (id: string) => {
    console.log('Pay now:', id);
    onPayNow?.(id);
  };

  const handleAddBill = () => {
    console.log('Add bill');
    onAddBill?.();
  };

  if (bills.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Upcoming Bills</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <img src={emptyStateImage} alt="No bills" className="w-48 h-48 mb-6 opacity-80" />
          <h3 className="text-xl font-semibold mb-2">All Caught Up!</h3>
          <p className="text-muted-foreground text-center mb-6">
            You don't have any upcoming bills at the moment.
          </p>
          <Button onClick={handleAddBill} className="h-12 text-lg px-6" data-testid="button-add-first-bill">
            Add Your First Bill
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-2xl">Upcoming Bills</CardTitle>
        <Button onClick={handleAddBill} className="h-12 text-lg px-6" data-testid="button-add-bill">
          Add Bill
        </Button>
      </CardHeader>
      <CardContent>
        <div className="divide-y">
          {bills.map((bill, index) => (
            <div
              key={bill.id}
              className={`py-6 ${index === 0 ? 'pt-0' : ''}`}
              data-testid={`item-bill-${bill.id}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold truncate" data-testid={`text-payee-${bill.id}`}>
                      {bill.payee}
                    </h3>
                    <PaymentStatusBadge status={bill.status} />
                  </div>
                  
                  <div className="flex flex-wrap gap-4 text-base">
                    <div className="flex items-center gap-1">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span className="font-bold text-2xl" data-testid={`text-amount-${bill.id}`}>
                        ${bill.amount.toFixed(2)}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Due:</span>
                      <span className="font-medium" data-testid={`text-due-date-${bill.id}`}>
                        {format(bill.dueDate, "MMM d, yyyy")}
                      </span>
                    </div>
                  </div>
                </div>

                {(bill.status === "scheduled" || bill.status === "flagged" || bill.status === "requires_approval") && (
                  <Button
                    onClick={() => handlePayNow(bill.id)}
                    className="h-12 text-lg px-6 flex-shrink-0"
                    variant={bill.status === "flagged" ? "destructive" : "default"}
                    data-testid={`button-pay-${bill.id}`}
                  >
                    {bill.status === "requires_approval" ? "Review" : "Pay Now"}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
