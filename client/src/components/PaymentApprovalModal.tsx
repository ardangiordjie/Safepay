import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, Building2, DollarSign, Calendar } from "lucide-react";
import { format } from "date-fns";

interface PaymentDetails {
  payee: string;
  amount: number;
  dueDate: Date;
  flagReason: string;
}

interface PaymentApprovalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  payment: PaymentDetails;
  onApprove: () => void;
  onReject: () => void;
}

export default function PaymentApprovalModal({
  open,
  onOpenChange,
  payment,
  onApprove,
  onReject,
}: PaymentApprovalModalProps) {
  const handleApprove = () => {
    console.log('Payment approved');
    onApprove();
  };

  const handleReject = () => {
    console.log('Payment rejected');
    onReject();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg" data-testid="modal-payment-approval">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-destructive" />
            Payment Needs Approval
          </DialogTitle>
          <DialogDescription className="text-base">
            This payment has been flagged and requires your approval before it can be processed.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <Alert variant="destructive">
            <AlertTriangle className="h-5 w-5" />
            <AlertDescription className="text-base leading-relaxed">
              {payment.flagReason}
            </AlertDescription>
          </Alert>

          <div className="space-y-3 bg-muted p-4 rounded-md">
            <h4 className="font-semibold text-lg">Payment Details</h4>
            
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Payee:</span>
              <span className="font-medium" data-testid="text-modal-payee">{payment.payee}</span>
            </div>

            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Amount:</span>
              <span className="font-bold text-xl" data-testid="text-modal-amount">
                ${payment.amount.toFixed(2)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Due Date:</span>
              <span className="font-medium" data-testid="text-modal-date">
                {format(payment.dueDate, "MMMM d, yyyy")}
              </span>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button 
            variant="outline" 
            onClick={handleReject} 
            className="h-12 px-6 text-lg"
            data-testid="button-reject-payment"
          >
            Reject
          </Button>
          <Button 
            onClick={handleApprove} 
            className="h-12 px-6 text-lg"
            data-testid="button-approve-payment"
          >
            Approve Payment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
