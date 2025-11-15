import { useState } from "react";
import ChatInterface, { type ChatMessage } from "@/components/ChatInterface";

export default function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your bill payment assistant. I can help you review your bills, confirm payments, and answer any questions you have. What would you like to know?",
      timestamp: new Date(Date.now() - 60000),
    },
    {
      id: "2",
      role: "user",
      content: "What bills do I have coming up this month?",
      timestamp: new Date(Date.now() - 30000),
    },
    {
      id: "3",
      role: "assistant",
      content: "You have 3 bills coming up this month: City Electric ($127.50 due Nov 20), Sunset Apartments rent ($1,850 due Dec 1), and Blue Cross Insurance ($285 due Nov 25). Would you like me to schedule any of these payments?",
      timestamp: new Date(),
    },
  ]);

  const handleSendMessage = (message: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: message,
      timestamp: new Date(),
    };
    
    setMessages([...messages, userMessage]);

    setTimeout(() => {
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I understand your question. In the full version of this app, I would use AI to provide helpful answers about your bills and payments. For now, this is a demonstration of the interface.",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assistantMessage]);
    }, 1000);
  };

  return <ChatInterface messages={messages} onSendMessage={handleSendMessage} />;
}
