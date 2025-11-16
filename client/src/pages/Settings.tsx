import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { User } from "@shared/schema";
import { LogOut } from "lucide-react";

export default function Settings() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [paymentReminders, setPaymentReminders] = useState(true);
  const [fraudAlerts, setFraudAlerts] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const typedUser = user as User | undefined;
  const [phone, setPhone] = useState(typedUser?.phone || "");
  const [role, setRole] = useState(typedUser?.role || "senior");

  const userInitials = typedUser?.firstName && typedUser?.lastName
    ? `${typedUser.firstName[0]}${typedUser.lastName[0]}`
    : "U";
  const fullName = typedUser?.firstName && typedUser?.lastName
    ? `${typedUser.firstName} ${typedUser.lastName}`
    : "User";

  const updateProfileMutation = useMutation({
    mutationFn: async (updates: { phone?: string; role?: string }) => {
      await apiRequest("PATCH", "/api/user", updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({
        title: "Profile updated",
        description: "Your changes have been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSaveProfile = () => {
    updateProfileMutation.mutate({ phone, role });
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-4xl font-semibold mb-2">Settings</h1>
        <p className="text-lg text-muted-foreground">
          Manage your account preferences and notifications
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Profile Information</CardTitle>
          <CardDescription className="text-base">
            Your account information from Replit Auth
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <Avatar className="h-20 w-20">
              {typedUser?.profileImageUrl && (
                <AvatarImage src={typedUser.profileImageUrl} alt={fullName} />
              )}
              <AvatarFallback className="text-2xl">{userInitials}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-lg font-semibold">{fullName}</h3>
              <p className="text-sm text-muted-foreground">{typedUser?.email}</p>
              <p className="text-sm text-muted-foreground">
                {typedUser?.role === "caregiver" ? "Caregiver Account" : "Senior Account"}
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-base">Full Name</Label>
              <Input 
                id="name" 
                value={fullName} 
                className="h-14 text-lg" 
                disabled 
                data-testid="input-name" 
              />
              <p className="text-xs text-muted-foreground">
                Managed by Replit Auth. Update in your Replit profile.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-base">Email</Label>
              <Input 
                id="email" 
                type="email" 
                value={typedUser?.email || ""} 
                className="h-14 text-lg" 
                disabled 
                data-testid="input-email" 
              />
              <p className="text-xs text-muted-foreground">
                Managed by Replit Auth. Update in your Replit profile.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-base">Phone Number</Label>
              <Input 
                id="phone" 
                type="tel" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Add phone number" 
                className="h-14 text-lg" 
                data-testid="input-phone" 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="role" className="text-base">Account Type</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger className="h-14 text-lg" data-testid="select-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="senior" data-testid="option-senior">
                    Senior - I manage my own bills
                  </SelectItem>
                  <SelectItem value="caregiver" data-testid="option-caregiver">
                    Caregiver - I help others with their bills
                  </SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Choose your account type to personalize your experience
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <Button 
              className="h-12 text-lg px-6" 
              onClick={handleSaveProfile}
              disabled={updateProfileMutation.isPending}
              data-testid="button-save-profile"
            >
              {updateProfileMutation.isPending ? "Saving..." : "Save Changes"}
            </Button>
            <Button 
              variant="outline" 
              className="h-12 text-lg px-6" 
              asChild 
              data-testid="button-logout-settings"
            >
              <a href="/api/logout">
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Notifications</CardTitle>
          <CardDescription className="text-base">
            Choose what notifications you want to receive
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="email-notif" className="text-lg">Email Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Receive updates about your bills and payments via email
              </p>
            </div>
            <Switch
              id="email-notif"
              checked={emailNotifications}
              onCheckedChange={setEmailNotifications}
              data-testid="switch-email-notifications"
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="payment-reminders" className="text-lg">Payment Reminders</Label>
              <p className="text-sm text-muted-foreground">
                Get reminded 3 days before bills are due
              </p>
            </div>
            <Switch
              id="payment-reminders"
              checked={paymentReminders}
              onCheckedChange={setPaymentReminders}
              data-testid="switch-payment-reminders"
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="fraud-alerts" className="text-lg">Fraud Alerts</Label>
              <p className="text-sm text-muted-foreground">
                Receive notifications about suspicious payment activity
              </p>
            </div>
            <Switch
              id="fraud-alerts"
              checked={fraudAlerts}
              onCheckedChange={setFraudAlerts}
              data-testid="switch-fraud-alerts"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Caregiver Access</CardTitle>
          <CardDescription className="text-base">
            Manage who can help you with your bills
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-base text-muted-foreground">
            Add family members or caregivers who can view your bills and approve payments.
          </p>
          <Button variant="outline" className="h-12 text-lg px-6" data-testid="button-add-caregiver">
            Add Caregiver
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
