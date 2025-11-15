import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import PaymentStatusBadge, { type PaymentStatus } from "./PaymentStatusBadge";
import { format } from "date-fns";
import { Eye } from "lucide-react";

export interface PaymentHistory {
  id: string;
  date: Date;
  payee: string;
  amount: number;
  status: PaymentStatus;
}

interface PaymentHistoryTableProps {
  payments: PaymentHistory[];
  onViewDetails?: (paymentId: string) => void;
}

export default function PaymentHistoryTable({ payments, onViewDetails }: PaymentHistoryTableProps) {
  const handleViewDetails = (id: string) => {
    console.log('View payment details:', id);
    onViewDetails?.(id);
  };

  return (
    <div className="border rounded-md">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-32 text-base">Date</TableHead>
            <TableHead className="flex-1 text-base">Payee</TableHead>
            <TableHead className="w-28 text-right text-base">Amount</TableHead>
            <TableHead className="w-32 text-base">Status</TableHead>
            <TableHead className="w-24 text-base">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payments.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                No payment history yet
              </TableCell>
            </TableRow>
          ) : (
            payments.map((payment) => (
              <TableRow key={payment.id} className="h-16" data-testid={`row-payment-${payment.id}`}>
                <TableCell className="font-medium" data-testid={`text-date-${payment.id}`}>
                  {format(payment.date, "MMM d, yyyy")}
                </TableCell>
                <TableCell className="text-lg" data-testid={`text-payee-${payment.id}`}>
                  {payment.payee}
                </TableCell>
                <TableCell className="text-right text-lg font-semibold" data-testid={`text-amount-${payment.id}`}>
                  ${payment.amount.toFixed(2)}
                </TableCell>
                <TableCell>
                  <PaymentStatusBadge status={payment.status} />
                </TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleViewDetails(payment.id)}
                    data-testid={`button-view-${payment.id}`}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
