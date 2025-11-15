import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, Building2, DollarSign, Repeat, CheckCircle2 } from "lucide-react";

interface FormData {
  category: string;
  payee: string;
  amount: string;
  frequency: string;
  dueDate: Date | undefined;
}

interface BillOnboardingFormProps {
  onComplete?: (data: FormData) => void;
  onCancel?: () => void;
}

export default function BillOnboardingForm({ onComplete, onCancel }: BillOnboardingFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    category: "",
    payee: "",
    amount: "",
    frequency: "",
    dueDate: undefined,
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const handleNext = () => {
    console.log('Next step:', step + 1);
    setStep(step + 1);
  };

  const handleBack = () => {
    console.log('Previous step:', step - 1);
    setStep(step - 1);
  };

  const handleComplete = () => {
    console.log('Form completed:', formData);
    onComplete?.(formData);
  };

  const handleCancel = () => {
    console.log('Form cancelled');
    onCancel?.();
  };

  const isStepValid = () => {
    switch (step) {
      case 1: return formData.category !== "";
      case 2: return formData.payee !== "";
      case 3: return formData.amount !== "" && parseFloat(formData.amount) > 0;
      case 4: return formData.frequency !== "" && formData.dueDate !== undefined;
      default: return false;
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-3xl">Add New Bill</CardTitle>
        <CardDescription className="text-base">
          Step {step} of {totalSteps}
        </CardDescription>
        <Progress value={progress} className="mt-4" />
      </CardHeader>
      <CardContent className="space-y-6">
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-semibold">What type of bill is this?</h3>
            </div>
            <Label htmlFor="category" className="text-base">Bill Category</Label>
            <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
              <SelectTrigger className="h-14 text-lg" id="category" data-testid="select-category">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="utility">Utility (Electric, Water, Gas)</SelectItem>
                <SelectItem value="rent">Rent / Mortgage</SelectItem>
                <SelectItem value="insurance">Insurance</SelectItem>
                <SelectItem value="medical">Medical / Healthcare</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-semibold">Who do you pay?</h3>
            </div>
            <Label htmlFor="payee" className="text-base">Payee Name</Label>
            <Input
              id="payee"
              value={formData.payee}
              onChange={(e) => setFormData({ ...formData, payee: e.target.value })}
              placeholder="e.g., City Electric Company"
              className="h-14 text-lg"
              data-testid="input-payee"
            />
            <p className="text-sm text-muted-foreground">
              Enter the name exactly as it appears on your bill
            </p>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-semibold">How much do you typically pay?</h3>
            </div>
            <Label htmlFor="amount" className="text-base">Amount</Label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-muted-foreground">$</span>
              <Input
                id="amount"
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="0.00"
                className="h-14 text-lg pl-8"
                data-testid="input-amount"
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <Repeat className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-semibold">Payment Schedule</h3>
            </div>
            
            <div className="space-y-4">
              <Label htmlFor="frequency" className="text-base">How often do you pay?</Label>
              <Select value={formData.frequency} onValueChange={(value) => setFormData({ ...formData, frequency: value })}>
                <SelectTrigger className="h-14 text-lg" id="frequency" data-testid="select-frequency">
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly (Every 3 months)</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                  <SelectItem value="one-time">One-time Payment</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              <Label className="text-base">When is the next payment due?</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full h-14 text-lg justify-start text-left font-normal"
                    data-testid="button-date-picker"
                  >
                    <CalendarIcon className="mr-2 h-5 w-5" />
                    {formData.dueDate ? format(formData.dueDate, "MMMM d, yyyy") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={formData.dueDate}
                    onSelect={(date) => setFormData({ ...formData, dueDate: date })}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-4">
          {step > 1 && (
            <Button variant="outline" onClick={handleBack} className="h-12 text-lg px-6" data-testid="button-back">
              Back
            </Button>
          )}
          <Button variant="outline" onClick={handleCancel} className="h-12 text-lg px-6" data-testid="button-cancel">
            Cancel
          </Button>
          <div className="flex-1" />
          {step < totalSteps ? (
            <Button 
              onClick={handleNext} 
              disabled={!isStepValid()} 
              className="h-12 text-lg px-8"
              data-testid="button-next"
            >
              Next
            </Button>
          ) : (
            <Button 
              onClick={handleComplete} 
              disabled={!isStepValid()} 
              className="h-12 text-lg px-8 gap-2"
              data-testid="button-complete"
            >
              <CheckCircle2 className="h-5 w-5" />
              Complete
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
