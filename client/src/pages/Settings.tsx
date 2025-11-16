import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import type { User } from "@shared/schema";
import { LogOut } from "lucide-react";

export default function Settings() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [paymentReminders, setPaymentReminders] = useState(true);
  const [fraudAlerts, setFraudAlerts] = useState(true);
  const { user } = useAuth();

  const typedUser = user as User | undefined;
  const userInitials = typedUser?.firstName && typedUser?.lastName
    ? `${typedUser.firstName[0]}${typedUser.lastName[0]}`
    : "U";
  const fullName = typedUser?.firstName && typedUser?.lastName
    ? `${typedUser.firstName} ${typedUser.lastName}`
    : "User";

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
                value={typedUser?.phone || ""} 
                placeholder="Add phone number" 
                className="h-14 text-lg" 
                data-testid="input-phone" 
              />
            </div>
          </div>

          <div className="flex gap-3">
            <Button className="h-12 text-lg px-6" data-testid="button-save-profile">
              Save Changes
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
