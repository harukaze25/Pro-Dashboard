import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface AgentChatPanelProps {
  projectId: string;
}

export default function AgentChatPanel({ projectId }: AgentChatPanelProps) {
  const [newMessage, setNewMessage] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: messages } = useQuery({
    queryKey: ['/api/projects', projectId, 'messages'],
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      await apiRequest('POST', `/api/projects/${projectId}/messages`, {
        content,
        senderId: 'demo-user-1',
        senderType: 'client'
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/projects', projectId, 'messages'] });
      setNewMessage("");
      toast({
        title: "Message sent",
        description: "Your message has been sent to the AI agent.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    }
  });

  const mockMessages = [
    {
      id: "1",
      content: "Hi John! I'm excited to share that we've completed Week 1 ahead of schedule. The requirements document is ready for your review in the Deliverables tab.",
      senderType: "agent",
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    {
      id: "2", 
      content: "That's fantastic! I'll review it today. Quick question - will the inventory management system support bulk operations?",
      senderType: "client",
      createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    },
    {
      id: "3",
      content: "Absolutely! The system will support bulk import/export, batch updates, and automated reorder points. I've added these details to the technical specifications document. 🚀",
      senderType: "agent", 
      createdAt: new Date(Date.now() - 30 * 60 * 1000),
    },
    {
      id: "4",
      content: "Week 2 update: We're making great progress on the wireframes! I've uploaded the initial user journey maps and would love your feedback.",
      senderType: "agent",
      createdAt: new Date(Date.now() - 5 * 60 * 1000),
    }
  ];

  const currentMessages = (messages as any[]) || mockMessages;

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    sendMessageMutation.mutate(newMessage);
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (minutes < 60) {
      return `${minutes} minutes ago`;
    } else if (hours < 24) {
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
      {/* Chat Messages */}
      <div className="xl:col-span-3">
        <Card className="h-96 flex flex-col">
          <CardHeader className="p-4 border-b border-gray-200 flex-row items-center space-x-3 space-y-0">
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100" 
              alt="AI Project Manager" 
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="font-semibold text-gray-900">Alex Thompson</h3>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-fliptech-green rounded-full"></div>
                <span className="text-sm text-gray-500">AI Project Manager</span>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
            {currentMessages.map((message) => (
              <div 
                key={message.id}
                className={`flex items-start space-x-3 ${
                  message.senderType === 'client' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                <img 
                  src={message.senderType === 'agent' 
                    ? "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
                    : "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
                  }
                  alt={message.senderType === 'agent' ? "AI Agent" : "Client"} 
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                />
                <div className={`rounded-lg p-3 max-w-md ${
                  message.senderType === 'client' 
                    ? 'bg-fliptech-green text-white' 
                    : 'bg-fliptech-surface'
                }`}>
                  <p className={`text-sm ${
                    message.senderType === 'client' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {message.content}
                  </p>
                  <span className={`text-xs mt-2 block ${
                    message.senderType === 'client' ? 'text-green-100' : 'text-gray-500'
                  }`}>
                    {formatTime(message.createdAt)}
                  </span>
                </div>
              </div>
            ))}

            {/* System Update */}
            <div className="flex justify-center">
              <Badge variant="secondary" className="bg-blue-50 text-blue-800">
                Week 2 Design Phase Started
              </Badge>
            </div>
          </CardContent>

          {/* Message Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-3">
              <Input
                type="text"
                placeholder="Type your message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1"
              />
              <Button 
                onClick={handleSendMessage}
                disabled={sendMessageMutation.isPending || !newMessage.trim()}
                className="bg-fliptech-green hover:bg-fliptech-green-dark"
              >
                <i className="fas fa-paper-plane"></i>
              </Button>
            </div>
            <div className="flex items-center justify-between mt-2">
              <Button variant="link" className="text-fliptech-green hover:text-fliptech-green-dark p-0">
                <i className="fas fa-user mr-1"></i>Request Human Support
              </Button>
              <span className="text-xs text-gray-500">Alex typically responds within 5 minutes</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Chat Sidebar */}
      <div className="xl:col-span-1">
        {/* Quick Actions */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start text-gray-700 hover:bg-gray-50">
                <i className="fas fa-calendar mr-2 text-gray-400"></i>Schedule Call
              </Button>
              <Button variant="ghost" className="w-full justify-start text-gray-700 hover:bg-gray-50">
                <i className="fas fa-upload mr-2 text-gray-400"></i>Share Files
              </Button>
              <Button variant="ghost" className="w-full justify-start text-gray-700 hover:bg-gray-50">
                <i className="fas fa-comment-dots mr-2 text-gray-400"></i>Provide Feedback
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* AI Agent Info */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-900 mb-3">About Your AI Agent</h3>
            <div className="flex items-center space-x-3 mb-3">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100" 
                alt="AI Agent" 
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-medium text-gray-900">Alex Thompson</p>
                <p className="text-sm text-gray-500">AI Project Manager</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3">Specialized in e-commerce development with 24/7 availability for updates and questions.</p>
            <div className="text-xs text-gray-500 space-y-1">
              <p><i className="fas fa-clock mr-2"></i>Response time: ~5 minutes</p>
              <p><i className="fas fa-calendar mr-2"></i>Active since: Jan 15, 2024</p>
              <p><i className="fas fa-chart-line mr-2"></i>Messages sent: 24</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
