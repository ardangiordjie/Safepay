import { useState } from 'react';
import { Button } from '@/components/ui/button';
import PaymentApprovalModal from '../PaymentApprovalModal';

export default function PaymentApprovalModalExample() {
  const [open, setOpen] = useState(false);

  const samplePayment = {
    payee: "Unknown Tech Services",
    amount: 850.00,
    dueDate: new Date(2025, 10, 25),
    flagReason: "This payment is unusually high compared to your typical bills. Your average payment to this payee is $125, but this one is $850 - almost 7 times higher than normal.",
  };

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)} className="h-12 text-lg">
        Open Approval Modal
      </Button>
      <PaymentApprovalModal
        open={open}
        onOpenChange={setOpen}
        payment={samplePayment}
        onApprove={() => setOpen(false)}
        onReject={() => setOpen(false)}
      />
    </div>
  );
}
