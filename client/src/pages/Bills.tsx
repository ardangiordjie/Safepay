import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import BillCard from "@/components/BillCard";
import BillOnboardingForm from "@/components/BillOnboardingForm";
import { Button } from "@/components/ui/button";
import { Plus, Loader2 } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import type { Bill } from "@shared/schema";

export default function Bills() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const { toast } = useToast();

  const { data: bills = [], isLoading } = useQuery<Bill[]>({
    queryKey: ['/api/bills'],
  });

  const createBillMutation = useMutation({
    mutationFn: async (data: {
      category: string;
      payee: string;
      amount: string;
      frequency: string;
      dueDate: Date | undefined;
    }) => {
      const response = await apiRequest('/api/bills', 'POST', {
        payee: data.payee,
        amount: data.amount,
        category: data.category,
        nextDueDate: data.dueDate?.toISOString(),
        frequency: data.frequency,
      });
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/bills'] });
      toast({
        title: "Bill added successfully",
        description: "Your new bill has been saved.",
      });
      setShowOnboarding(false);
    },
    onError: (error: Error) => {
      toast({
        title: "Error adding bill",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const createPaymentMutation = useMutation({
    mutationFn: async (bill: Bill) => {
      const response = await apiRequest('/api/payments', 'POST', {
        billId: bill.id,
        payee: bill.payee,
        amount: bill.amount.toString(),
        scheduledDate: new Date(bill.nextDueDate).toISOString(),
        status: 'scheduled',
      });
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/payments'] });
      toast({
        title: "Payment created",
        description: "Your payment has been scheduled.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error creating payment",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleComplete = (data: any) => {
    createBillMutation.mutate(data);
  };

  const handlePayBill = (bill: Bill) => {
    createPaymentMutation.mutate(bill);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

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
          data-testid="button-add-bill"
        >
          <Plus className="h-5 w-5" />
          Add Bill
        </Button>
      </div>

      {bills.length === 0 ? (
        <div className="text-center py-16">
          <h3 className="text-2xl font-semibold mb-4">No bills yet</h3>
          <p className="text-lg text-muted-foreground mb-8">
            Add your first bill to get started
          </p>
          <Button 
            onClick={() => setShowOnboarding(true)} 
            className="h-14 text-lg px-6 gap-2"
            data-testid="button-add-first-bill"
          >
            <Plus className="h-5 w-5" />
            Add Your First Bill
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bills.map((bill) => (
            <BillCard 
              key={bill.id} 
              bill={bill}
              onPay={() => handlePayBill(bill)}
              onViewDetails={(billId) => {
                toast({
                  title: "Bill details",
                  description: `Viewing details for bill: ${billId}`,
                });
              }}
            />
          ))}
        </div>
      )}

      <Dialog open={showOnboarding} onOpenChange={setShowOnboarding}>
        <DialogContent className="max-w-3xl">
          <BillOnboardingForm
            onComplete={handleComplete}
            onCancel={() => setShowOnboarding(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
