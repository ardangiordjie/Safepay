import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import ChatInterface, { type ChatMessage } from "@/components/ChatInterface";

export default function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [initialized, setInitialized] = useState(false);

  // Fetch chat messages
  const { data: chatMessages = [], isLoading } = useQuery<Array<{
    id: string;
    role: string;
    content: string;
    createdAt: string;
  }>>({
    queryKey: ["/api/chat/messages"],
  });

  // Update local messages when fetched data changes
  // Only update after initial load completes
  useEffect(() => {
    if (!isLoading && !initialized) {
      setMessages(
        chatMessages.map((msg) => ({
          id: msg.id,
          role: msg.role as "user" | "assistant",
          content: msg.content,
          timestamp: new Date(msg.createdAt),
        }))
      );
      setInitialized(true);
    } else if (initialized && chatMessages.length > 0) {
      // Update if we have server messages after initialization
      setMessages(
        chatMessages.map((msg) => ({
          id: msg.id,
          role: msg.role as "user" | "assistant",
          content: msg.content,
          timestamp: new Date(msg.createdAt),
        }))
      );
    }
  }, [chatMessages, isLoading, initialized]);

  // Send message mutation
  const sendMessage = useMutation({
    mutationFn: async (content: string) => {
      const res = await apiRequest("POST", "/api/chat/messages", { content });
      return res.json();
    },
    onSuccess: (data) => {
      // Directly append the assistant's response from the server
      if (data.assistantMessage) {
        setMessages((prev) => [
          ...prev,
          {
            id: data.assistantMessage.id,
            role: "assistant",
            content: data.assistantMessage.content,
            timestamp: new Date(data.assistantMessage.createdAt),
          },
        ]);
      }
      queryClient.invalidateQueries({ queryKey: ["/api/chat/messages"] });
    },
  });

  const handleSendMessage = async (message: string) => {
    // Optimistically add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: message,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);

    try {
      await sendMessage.mutateAsync(message);
    } catch (error) {
      console.error("Failed to send message:", error);
      // Add error message to chat
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I'm having trouble responding right now. Please try again in a moment.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-lg text-muted-foreground">Loading conversation...</p>
      </div>
    );
  }

  return <ChatInterface messages={messages} onSendMessage={handleSendMessage} />;
}
