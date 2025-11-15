import UpcomingBillsList from '../UpcomingBillsList';

export default function UpcomingBillsListExample() {
  const sampleBills = [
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
      payee: "Blue Cross Insurance",
      amount: 285.00,
      dueDate: new Date(2025, 10, 25),
      status: "flagged" as const,
    },
  ];

  return (
    <div className="p-6">
      <UpcomingBillsList bills={sampleBills} />
    </div>
  );
}
