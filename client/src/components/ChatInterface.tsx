import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send } from "lucide-react";
import { format } from "date-fns";
import aiAssistantIcon from "@assets/generated_images/AI_assistant_robot_icon_52f2866b.png";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface ChatInterfaceProps {
  messages?: ChatMessage[];
  onSendMessage?: (message: string) => void;
  userInitials?: string;
}

export default function ChatInterface({ messages = [], onSendMessage, userInitials = "ME" }: ChatInterfaceProps) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim()) {
      console.log('Send message:', input);
      onSendMessage?.(input);
      setInput("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1 p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-4 ${message.role === "user" ? "justify-end" : "justify-start"}`}
              data-testid={`message-${message.id}`}
            >
              {message.role === "assistant" && (
                <Avatar className="h-10 w-10 flex-shrink-0">
                  <AvatarImage src={aiAssistantIcon} alt="AI Assistant" />
                  <AvatarFallback>AI</AvatarFallback>
                </Avatar>
              )}
              <div className={`flex flex-col gap-1 max-w-xl ${message.role === "user" ? "items-end" : "items-start"}`}>
                <Card className={`p-4 ${message.role === "user" ? "bg-primary text-primary-foreground" : ""}`}>
                  <p className="text-lg leading-relaxed">{message.content}</p>
                </Card>
                <span className="text-xs text-muted-foreground px-2">
                  {format(message.timestamp, "h:mm a")}
                </span>
              </div>
              {message.role === "user" && (
                <Avatar className="h-10 w-10 flex-shrink-0">
                  <AvatarFallback>{userInitials}</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="border-t p-6">
        <div className="max-w-3xl mx-auto flex gap-3">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me about your bills, payments, or anything else..."
            className="min-h-24 text-lg resize-none"
            data-testid="input-chat-message"
          />
          <Button 
            onClick={handleSend} 
            size="icon" 
            className="h-24 w-24 flex-shrink-0"
            data-testid="button-send-message"
          >
            <Send className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </div>
  );
}
