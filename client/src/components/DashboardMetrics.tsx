import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, FileText, AlertTriangle, CheckCircle2 } from "lucide-react";

interface Metric {
  title: string;
  value: string | number;
  icon: React.ElementType;
  description?: string;
}

interface DashboardMetricsProps {
  totalBills: number;
  upcomingPayments: number;
  flaggedTransactions: number;
  completedThisMonth: number;
}

export default function DashboardMetrics({
  totalBills,
  upcomingPayments,
  flaggedTransactions,
  completedThisMonth,
}: DashboardMetricsProps) {
  const metrics: Metric[] = [
    {
      title: "Total Bills",
      value: totalBills,
      icon: FileText,
      description: "Active bills",
    },
    {
      title: "Upcoming",
      value: upcomingPayments,
      icon: DollarSign,
      description: "Due this month",
    },
    {
      title: "Flagged",
      value: flaggedTransactions,
      icon: AlertTriangle,
      description: "Need review",
    },
    {
      title: "Completed",
      value: completedThisMonth,
      icon: CheckCircle2,
      description: "This month",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        return (
          <Card key={index} data-testid={`card-metric-${metric.title.toLowerCase().replace(/\s/g, '-')}`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-medium text-muted-foreground">
                {metric.title}
              </CardTitle>
              <Icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold" data-testid={`text-metric-value-${index}`}>
                {metric.value}
              </div>
              {metric.description && (
                <p className="text-sm text-muted-foreground mt-1">
                  {metric.description}
                </p>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
