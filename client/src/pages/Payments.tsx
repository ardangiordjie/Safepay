import PaymentHistoryTable, { type PaymentHistory } from "@/components/PaymentHistoryTable";

export default function Payments() {
  const paymentHistory: PaymentHistory[] = [
    {
      id: "1",
      date: new Date(2025, 10, 15),
      payee: "Internet Service",
      amount: 79.99,
      status: "completed",
    },
    {
      id: "2",
      date: new Date(2025, 10, 1),
      payee: "Sunset Apartments",
      amount: 1850.00,
      status: "completed",
    },
    {
      id: "3",
      date: new Date(2025, 9, 30),
      payee: "Dr. Smith's Office",
      amount: 150.00,
      status: "completed",
    },
    {
      id: "4",
      date: new Date(2025, 9, 20),
      payee: "City Electric Co.",
      amount: 127.50,
      status: "completed",
    },
    {
      id: "5",
      date: new Date(2025, 9, 18),
      payee: "Water Utility",
      amount: 45.30,
      status: "completed",
    },
    {
      id: "6",
      date: new Date(2025, 9, 15),
      payee: "Blue Cross Insurance",
      amount: 285.00,
      status: "completed",
    },
    {
      id: "7",
      date: new Date(2025, 9, 1),
      payee: "Sunset Apartments",
      amount: 1850.00,
      status: "completed",
    },
    {
      id: "8",
      date: new Date(2025, 8, 20),
      payee: "City Electric Co.",
      amount: 132.75,
      status: "completed",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-semibold mb-2">Payment History</h1>
        <p className="text-lg text-muted-foreground">
          Review all your past payments and transactions
        </p>
      </div>

      <PaymentHistoryTable payments={paymentHistory} />
    </div>
  );
}
