import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import DashboardMetrics from "@/components/DashboardMetrics";
import UpcomingBillsList from "@/components/UpcomingBillsList";
import FraudAlertBanner from "@/components/FraudAlertBanner";
import PaymentApprovalModal from "@/components/PaymentApprovalModal";
import type { Payment, Bill } from "@shared/schema";

export default function Dashboard() {
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);

  // Fetch dashboard stats
  const { data: stats, isLoading: statsLoading, error: statsError } = useQuery<{
    totalBills: number;
    upcomingPayments: number;
    flaggedTransactions: number;
    completedThisMonth: number;
  }>({
    queryKey: ["/api/dashboard/stats"],
  });

  // Fetch bills
  const { data: bills = [], isLoading: billsLoading } = useQuery<Bill[]>({
    queryKey: ["/api/bills"],
  });

  // Fetch payments
  const { data: payments = [], isLoading: paymentsLoading } = useQuery<Payment[]>({
    queryKey: ["/api/payments"],
  });

  // Fetch fraud alerts
  const { data: fraudAlerts = [], isLoading: alertsLoading } = useQuery<Array<{
    id: string;
    dismissed: boolean;
    paymentId: string;
    userId: string;
    reason: string;
    severity: string;
  }>>({
    queryKey: ["/api/fraud-alerts"],
  });

  // Approve payment mutation
  const approvePayment = useMutation({
    mutationFn: async (paymentId: string) =>
      apiRequest("POST", `/api/payments/${paymentId}/approve`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/payments"] });
      queryClient.invalidateQueries({ queryKey: ["/api/fraud-alerts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
    },
  });

  // Reject payment mutation
  const rejectPayment = useMutation({
    mutationFn: async (paymentId: string) =>
      apiRequest("POST", `/api/payments/${paymentId}/reject`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/payments"] });
      queryClient.invalidateQueries({ queryKey: ["/api/fraud-alerts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
    },
  });

  // Dismiss fraud alert mutation
  const dismissAlert = useMutation({
    mutationFn: async (alertId: string) =>
      apiRequest("POST", `/api/fraud-alerts/${alertId}/dismiss`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/fraud-alerts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
    },
  });

  // Get upcoming bills/payments
  const upcomingBills = bills
    .filter((bill) => bill.status === "active")
    .map((bill) => ({
      id: bill.id,
      payee: bill.payee,
      amount: parseFloat(bill.amount),
      dueDate: new Date(bill.nextDueDate),
      status: "scheduled" as const,
    }))
    .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime())
    .slice(0, 5);

  // Get flagged payments
  const flaggedPayments = payments.filter((p) => p.flagged && p.requiresApproval);
  const activeFraudAlert = fraudAlerts.find((alert: any) => !alert.dismissed);
  const flaggedPayment = flaggedPayments.length > 0 ? flaggedPayments[0] : null;

  const handleReviewAlert = () => {
    if (flaggedPayment) {
      setSelectedPayment(flaggedPayment);
      setShowApprovalModal(true);
      if (activeFraudAlert) {
        dismissAlert.mutate(activeFraudAlert.id);
      }
    }
  };

  const handleApprove = async () => {
    if (selectedPayment) {
      await approvePayment.mutateAsync(selectedPayment.id);
      setShowApprovalModal(false);
      setSelectedPayment(null);
    }
  };

  const handleReject = async () => {
    if (selectedPayment) {
      await rejectPayment.mutateAsync(selectedPayment.id);
      setShowApprovalModal(false);
      setSelectedPayment(null);
    }
  };

  const isLoading = statsLoading || billsLoading || paymentsLoading || alertsLoading;

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-semibold mb-2">Dashboard</h1>
          <p className="text-lg text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (statsError) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-semibold mb-2">Dashboard</h1>
          <p className="text-lg text-destructive">
            Unable to load dashboard data. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-semibold mb-2">Dashboard</h1>
        <p className="text-lg text-muted-foreground">
          Welcome back! Here's an overview of your bills and payments.
        </p>
      </div>

      {activeFraudAlert && flaggedPayment && (
        <FraudAlertBanner
          payee={flaggedPayment.payee}
          amount={parseFloat(flaggedPayment.amount)}
          reason={flaggedPayment.flagReason || "This payment has been flagged for review."}
          onReview={handleReviewAlert}
          onDismiss={() => dismissAlert.mutate(activeFraudAlert.id)}
        />
      )}

      <DashboardMetrics
        totalBills={stats?.totalBills || 0}
        upcomingPayments={stats?.upcomingPayments || 0}
        flaggedTransactions={stats?.flaggedTransactions || 0}
        completedThisMonth={stats?.completedThisMonth || 0}
      />

      <UpcomingBillsList bills={upcomingBills} />

      {selectedPayment && (
        <PaymentApprovalModal
          open={showApprovalModal}
          onOpenChange={setShowApprovalModal}
          payment={{
            payee: selectedPayment.payee,
            amount: parseFloat(selectedPayment.amount),
            dueDate: new Date(selectedPayment.scheduledDate),
            flagReason: selectedPayment.flagReason || "",
          }}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      )}
    </div>
  );
}
