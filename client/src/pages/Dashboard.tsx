import { useState } from "react";
import DashboardMetrics from "@/components/DashboardMetrics";
import UpcomingBillsList from "@/components/UpcomingBillsList";
import FraudAlertBanner from "@/components/FraudAlertBanner";
import PaymentApprovalModal from "@/components/PaymentApprovalModal";
import { useRoute } from "wouter";

export default function Dashboard() {
  const [showFraudAlert, setShowFraudAlert] = useState(true);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  
  const upcomingBills = [
    {
      id: "1",
      payee: "City Electric Co.",
      amount: 127.50,
      dueDate: new Date(2025, 10, 20),
      status: "scheduled" as const,
    },
    {
      id: "2",
      payee: "Sunset Apartments",
      amount: 1850.00,
      dueDate: new Date(2025, 11, 1),
      status: "scheduled" as const,
    },
    {
      id: "3",
      payee: "Unknown Tech Services",
      amount: 850.00,
      dueDate: new Date(2025, 10, 25),
      status: "requires_approval" as const,
    },
  ];

  const flaggedPayment = {
    payee: "Unknown Tech Services",
    amount: 850.00,
    dueDate: new Date(2025, 10, 25),
    flagReason: "This payment is unusually high compared to your typical bills. Your average payment to this payee is $125, but this one is $850 - almost 7 times higher than normal. Additionally, this payee is not in your regular bill list.",
  };

  const handleReviewAlert = () => {
    setShowApprovalModal(true);
    setShowFraudAlert(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-semibold mb-2">Dashboard</h1>
        <p className="text-lg text-muted-foreground">
          Welcome back! Here's an overview of your bills and payments.
        </p>
      </div>

      {showFraudAlert && (
        <FraudAlertBanner
          payee={flaggedPayment.payee}
          amount={flaggedPayment.amount}
          reason={flaggedPayment.flagReason}
          onReview={handleReviewAlert}
          onDismiss={() => setShowFraudAlert(false)}
        />
      )}

      <DashboardMetrics
        totalBills={8}
        upcomingPayments={3}
        flaggedTransactions={1}
        completedThisMonth={5}
      />

      <UpcomingBillsList bills={upcomingBills} />

      <PaymentApprovalModal
        open={showApprovalModal}
        onOpenChange={setShowApprovalModal}
        payment={flaggedPayment}
        onApprove={() => {
          setShowApprovalModal(false);
          console.log('Payment approved');
        }}
        onReject={() => {
          setShowApprovalModal(false);
          console.log('Payment rejected');
        }}
      />
    </div>
  );
}
