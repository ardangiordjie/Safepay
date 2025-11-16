import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, MessageCircle, DollarSign, AlertTriangle, Users, CheckCircle } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-8 h-8 text-primary" data-testid="icon-logo" />
              <h1 className="text-2xl font-bold text-foreground" data-testid="text-app-name">SafePay</h1>
            </div>
            <Button asChild data-testid="button-login">
              <a href="/api/login">Sign In</a>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-foreground" data-testid="text-hero-title">
            Bill Payment Made Simple & Secure
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-hero-subtitle">
            An AI-powered bill payment assistant designed for seniors and caregivers. 
            Never miss a payment, and stay protected from fraud.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild data-testid="button-get-started">
              <a href="/api/login">Get Started</a>
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="p-6" data-testid="card-feature-chat">
            <MessageCircle className="w-12 h-12 text-primary mb-4" data-testid="icon-chat" />
            <h3 className="text-xl font-semibold mb-2 text-card-foreground">AI Assistant</h3>
            <p className="text-muted-foreground">
              Chat with Claude to manage bills, ask questions, and get help in plain English
            </p>
          </Card>

          <Card className="p-6" data-testid="card-feature-fraud">
            <AlertTriangle className="w-12 h-12 text-primary mb-4" data-testid="icon-fraud" />
            <h3 className="text-xl font-semibold mb-2 text-card-foreground">Fraud Detection</h3>
            <p className="text-muted-foreground">
              Advanced AI-powered fraud detection with clear explanations you can understand
            </p>
          </Card>

          <Card className="p-6" data-testid="card-feature-payments">
            <DollarSign className="w-12 h-12 text-primary mb-4" data-testid="icon-payments" />
            <h3 className="text-xl font-semibold mb-2 text-card-foreground">Automated Payments</h3>
            <p className="text-muted-foreground">
              Schedule recurring payments and never worry about missing a due date
            </p>
          </Card>
        </div>

        <div className="bg-card border border-card-border rounded-lg p-8" data-testid="section-caregivers">
          <div className="flex items-start gap-4">
            <Users className="w-12 h-12 text-primary flex-shrink-0" data-testid="icon-caregivers" />
            <div>
              <h3 className="text-2xl font-semibold mb-3 text-card-foreground">For Caregivers</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary" data-testid="icon-check-1" />
                  <span className="text-card-foreground">Monitor bills and payments for loved ones</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary" data-testid="icon-check-2" />
                  <span className="text-card-foreground">Approve large or unusual payments before processing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary" data-testid="icon-check-3" />
                  <span className="text-card-foreground">Get notified about fraud alerts and suspicious activity</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-muted-foreground" data-testid="text-footer">
            SafePay - Secure bill payment assistance powered by AI
          </p>
        </div>
      </footer>
    </div>
  );
}
