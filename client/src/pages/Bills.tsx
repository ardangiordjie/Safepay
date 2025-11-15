import { useState } from "react";
import BillCard, { type Bill } from "@/components/BillCard";
import BillOnboardingForm from "@/components/BillOnboardingForm";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";

export default function Bills() {
  const [showOnboarding, setShowOnboarding] = useState(false);

  const bills: Bill[] = [
    {
      id: "1",
      payee: "City Electric Co.",
      amount: 127.50,
      dueDate: new Date(2025, 10, 20),
      status: "scheduled",
      category: "utility",
      frequency: "monthly",
    },
    {
      id: "2",
      payee: "Sunset Apartments",
      amount: 1850.00,
      dueDate: new Date(2025, 11, 1),
      status: "scheduled",
      category: "rent",
      frequency: "monthly",
    },
    {
      id: "3",
      payee: "Blue Cross Insurance",
      amount: 285.00,
      dueDate: new Date(2025, 10, 25),
      status: "scheduled",
      category: "insurance",
      frequency: "monthly",
    },
    {
      id: "4",
      payee: "Water Utility",
      amount: 45.30,
      dueDate: new Date(2025, 10, 18),
      status: "completed",
      category: "utility",
      frequency: "monthly",
    },
    {
      id: "5",
      payee: "Dr. Smith's Office",
      amount: 150.00,
      dueDate: new Date(2025, 9, 30),
      status: "completed",
      category: "medical",
      frequency: "one-time",
    },
    {
      id: "6",
      payee: "Internet Service",
      amount: 79.99,
      dueDate: new Date(2025, 10, 15),
      status: "completed",
      category: "utility",
      frequency: "monthly",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold mb-2">All Bills</h1>
          <p className="text-lg text-muted-foreground">
            Manage and view all your bills in one place
          </p>
        </div>
        <Button 
          onClick={() => setShowOnboarding(true)} 
          className="h-14 text-lg px-6 gap-2"
          data-testid="button-add-new-bill"
        >
          <Plus className="h-5 w-5" />
          Add Bill
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bills.map((bill) => (
          <BillCard key={bill.id} bill={bill} />
        ))}
      </div>

      <Dialog open={showOnboarding} onOpenChange={setShowOnboarding}>
        <DialogContent className="max-w-3xl">
          <BillOnboardingForm
            onComplete={() => setShowOnboarding(false)}
            onCancel={() => setShowOnboarding(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
