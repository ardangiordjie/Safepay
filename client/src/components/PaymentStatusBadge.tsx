import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, AlertCircle, XCircle, Shield, UserCheck, FileText } from "lucide-react";

export type PaymentStatus = "scheduled" | "processing" | "completed" | "failed" | "flagged" | "requires_approval" | "active" | "cancelled" | "pending" | "approved" | "rejected";

interface PaymentStatusBadgeProps {
  status: string;
  className?: string;
}

const statusConfig: Record<string, { label: string; icon: any; variant: "default" | "secondary" | "destructive" }> = {
  active: {
    label: "Active",
    icon: Clock,
    variant: "default",
  },
  scheduled: {
    label: "Scheduled",
    icon: Clock,
    variant: "secondary",
  },
  processing: {
    label: "Processing",
    icon: Clock,
    variant: "secondary",
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    variant: "default",
  },
  failed: {
    label: "Failed",
    icon: XCircle,
    variant: "destructive",
  },
  flagged: {
    label: "Flagged",
    icon: Shield,
    variant: "destructive",
  },
  requires_approval: {
    label: "Requires Approval",
    icon: UserCheck,
    variant: "secondary",
  },
  pending: {
    label: "Pending",
    icon: Clock,
    variant: "secondary",
  },
  approved: {
    label: "Approved",
    icon: CheckCircle2,
    variant: "default",
  },
  rejected: {
    label: "Rejected",
    icon: XCircle,
    variant: "destructive",
  },
  cancelled: {
    label: "Cancelled",
    icon: XCircle,
    variant: "secondary",
  },
};

export default function PaymentStatusBadge({ status, className }: PaymentStatusBadgeProps) {
  const config = statusConfig[status] || {
    label: status,
    icon: FileText,
    variant: "secondary" as const,
  };
  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className={`gap-1 ${className || ""}`} data-testid={`badge-status-${status}`}>
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}
