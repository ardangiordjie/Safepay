import PaymentHistoryTable from '../PaymentHistoryTable';

export default function PaymentHistoryTableExample() {
  const samplePayments = [
    {
      id: "1",
      date: new Date(2025, 10, 1),
      payee: "Sunset Apartments",
      amount: 1850.00,
      status: "completed" as const,
    },
    {
      id: "2",
      date: new Date(2025, 9, 20),
      payee: "City Electric Co.",
      amount: 127.50,
      status: "completed" as const,
    },
    {
      id: "3",
      date: new Date(2025, 9, 15),
      payee: "Blue Cross Insurance",
      amount: 285.00,
      status: "completed" as const,
    },
    {
      id: "4",
      date: new Date(2025, 9, 1),
      payee: "Water Utility",
      amount: 45.30,
      status: "completed" as const,
    },
  ];

  return (
    <div className="p-6">
      <PaymentHistoryTable payments={samplePayments} />
    </div>
  );
}
