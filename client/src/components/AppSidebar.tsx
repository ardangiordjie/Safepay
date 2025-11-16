import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { LayoutDashboard, FileText, DollarSign, MessageSquare, Settings, Users, LogOut } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import type { User } from "@shared/schema";

const menuItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Bills",
    url: "/bills",
    icon: FileText,
  },
  {
    title: "Payments",
    url: "/payments",
    icon: DollarSign,
  },
  {
    title: "Chat",
    url: "/chat",
    icon: MessageSquare,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];

export function AppSidebar() {
  const [location] = useLocation();
  const [caregiverMode, setCaregiverMode] = useState(false);
  const { user } = useAuth();

  const handleCaregiverToggle = (checked: boolean) => {
    console.log('Caregiver mode:', checked);
    setCaregiverMode(checked);
  };

  const typedUser = user as User | undefined;
  const userInitials = typedUser?.firstName && typedUser?.lastName
    ? `${typedUser.firstName[0]}${typedUser.lastName[0]}`
    : "U";
  const userName = typedUser?.firstName 
    ? `${typedUser.firstName} ${typedUser.lastName?.[0] || ""}.`
    : "User";

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-lg px-4 py-3">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                {typedUser?.profileImageUrl && (
                  <AvatarImage src={typedUser.profileImageUrl} alt={userName} />
                )}
                <AvatarFallback>{userInitials}</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-semibold">{userName}</div>
                <div className="text-xs text-muted-foreground">
                  {typedUser?.role === "caregiver" ? "Caregiver" : "Senior Account"}
                </div>
              </div>
            </div>
          </SidebarGroupLabel>
          <SidebarGroupContent className="mt-4">
            <SidebarMenu>
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={isActive} className="h-14 text-lg">
                      <Link href={item.url} data-testid={`link-${item.title.toLowerCase()}`}>
                        <Icon className="h-5 w-5" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <Label htmlFor="caregiver-mode" className="text-sm cursor-pointer">
              Caregiver Mode
            </Label>
          </div>
          <Switch
            id="caregiver-mode"
            checked={caregiverMode}
            onCheckedChange={handleCaregiverToggle}
            data-testid="switch-caregiver-mode"
          />
        </div>
        <Button 
          variant="outline" 
          className="w-full" 
          asChild
          data-testid="button-logout"
        >
          <a href="/api/logout">
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </a>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
