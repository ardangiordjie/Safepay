import PaymentStatusBadge from '../PaymentStatusBadge';

export default function PaymentStatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <PaymentStatusBadge status="scheduled" />
      <PaymentStatusBadge status="processing" />
      <PaymentStatusBadge status="completed" />
      <PaymentStatusBadge status="failed" />
      <PaymentStatusBadge status="flagged" />
      <PaymentStatusBadge status="requires_approval" />
    </div>
  );
}
