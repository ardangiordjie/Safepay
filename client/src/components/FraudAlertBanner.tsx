import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

interface FraudAlertBannerProps {
  payee: string;
  amount: number;
  reason: string;
  onReview: () => void;
  onDismiss: () => void;
}

export default function FraudAlertBanner({ payee, amount, reason, onReview, onDismiss }: FraudAlertBannerProps) {
  const handleReview = () => {
    console.log('Review fraud alert');
    onReview();
  };

  const handleDismiss = () => {
    console.log('Dismiss fraud alert');
    onDismiss();
  };

  return (
    <Alert variant="destructive" className="border-destructive/50 p-6" data-testid="alert-fraud-banner">
      <AlertTriangle className="h-6 w-6" />
      <AlertTitle className="text-xl font-semibold mb-2">Payment Flagged for Review</AlertTitle>
      <AlertDescription className="text-base space-y-4">
        <div>
          <p className="mb-2">
            A payment to <strong>{payee}</strong> for <strong>${amount.toFixed(2)}</strong> has been flagged for your review.
          </p>
          <p className="leading-relaxed">{reason}</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={handleReview} className="h-12 px-6" data-testid="button-review-alert">
            Review Payment
          </Button>
          <Button variant="outline" onClick={handleDismiss} className="h-12 px-6" data-testid="button-dismiss-alert">
            Dismiss
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  );
}
