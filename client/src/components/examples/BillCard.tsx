import BillCard from '../BillCard';

export default function BillCardExample() {
  const sampleBills = [
    {
      id: "1",
      payee: "City Electric Co.",
      amount: 127.50,
      dueDate: new Date(2025, 10, 20),
      status: "scheduled" as const,
      category: "utility" as const,
      frequency: "monthly" as const,
    },
    {
      id: "2",
      payee: "Sunset Apartments",
      amount: 1850.00,
      dueDate: new Date(2025, 10, 1),
      status: "completed" as const,
      category: "rent" as const,
      frequency: "monthly" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      {sampleBills.map(bill => (
        <BillCard key={bill.id} bill={bill} />
      ))}
    </div>
  );
}
