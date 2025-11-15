import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, AlertCircle, XCircle, Shield, UserCheck } from "lucide-react";

export type PaymentStatus = "scheduled" | "processing" | "completed" | "failed" | "flagged" | "requires_approval";

interface PaymentStatusBadgeProps {
  status: PaymentStatus;
  className?: string;
}

const statusConfig = {
  scheduled: {
    label: "Scheduled",
    icon: Clock,
    variant: "secondary" as const,
  },
  processing: {
    label: "Processing",
    icon: Clock,
    variant: "secondary" as const,
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    variant: "default" as const,
  },
  failed: {
    label: "Failed",
    icon: XCircle,
    variant: "destructive" as const,
  },
  flagged: {
    label: "Flagged",
    icon: Shield,
    variant: "destructive" as const,
  },
  requires_approval: {
    label: "Requires Approval",
    icon: UserCheck,
    variant: "secondary" as const,
  },
};

export default function PaymentStatusBadge({ status, className }: PaymentStatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className={`gap-1 ${className || ""}`} data-testid={`badge-status-${status}`}>
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}
