import DashboardMetrics from '../DashboardMetrics';

export default function DashboardMetricsExample() {
  return (
    <div className="p-6">
      <DashboardMetrics
        totalBills={8}
        upcomingPayments={3}
        flaggedTransactions={1}
        completedThisMonth={5}
      />
    </div>
  );
}
