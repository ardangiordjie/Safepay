import { useState } from 'react';
import ChatInterface, { type ChatMessage } from '../ChatInterface';

export default function ChatInterfaceExample() {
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
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: message,
      timestamp: new Date(),
    };
    setMessages([...messages, newMessage]);
  };

  return (
    <div className="h-screen">
      <ChatInterface messages={messages} onSendMessage={handleSendMessage} />
    </div>
  );
}
