import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface HumanSupportTabProps {
  projectId: string;
}

export default function HumanSupportTab({ projectId }: HumanSupportTabProps) {
  const [subject, setSubject] = useState("General Question");
  const [message, setMessage] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: supportTickets } = useQuery({
    queryKey: ['/api/projects', projectId, 'support'],
  });

  const createTicketMutation = useMutation({
    mutationFn: async (ticketData: any) => {
      await apiRequest('POST', `/api/projects/${projectId}/support`, ticketData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/projects', projectId, 'support'] });
      toast({
        title: "Support request sent",
        description: "Your support request has been submitted. We'll get back to you soon.",
      });
      setMessage("");
      setIsUrgent(false);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit support request. Please try again.",
        variant: "destructive",
      });
    }
  });

  const mockSupportTickets = [
    {
      id: "1",
      subject: "Technical Architecture Questions",
      description: "Had some questions about the database schema and API endpoints. Sarah from the technical team provided excellent clarification.",
      status: "resolved",
      assignedTo: "Sarah Johnson",
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      responseTime: "2 hours"
    },
    {
      id: "2", 
      subject: "Project Timeline Adjustment",
      description: "Needed to discuss pushing back the launch date by one week due to additional feature requirements. The team was very accommodating.",
      status: "resolved",
      assignedTo: "Michael Chen",
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      responseTime: "45 minutes"
    }
  ];

  const mockTeamMembers = [
    {
      name: "Sarah Johnson",
      role: "Senior Project Manager",
      status: "online",
      avatar: "https://pixabay.com/get/gd473896b9e14338e00453e54fb6d03499fb7351f139d851c61b6feac02c2c81262c998e14f9229b832f0ed3f2a61d0ed1b501ff12c104ff64f06470f8ccc6626_1280.jpg"
    },
    {
      name: "Michael Chen", 
      role: "Technical Lead",
      status: "away",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
    },
    {
      name: "Emma Davis",
      role: "Support Specialist", 
      status: "online",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
    }
  ];

  const currentSupportTickets = (supportTickets as any[]) || mockSupportTickets;

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const ticketData = {
      clientId: "demo-user-1",
      subject,
      description: message,
      priority: isUrgent ? "urgent" : "normal",
      ticketType: "question"
    };

    createTicketMutation.mutate(ticketData);
  };

  const getStatusColor = (status: string) => {
    return status === 'online' ? 'bg-green-500' : 'bg-yellow-500';
  };

  const formatTime = (date: Date) => {
    const days = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24));
    if (days === 0) return "Today";
    if (days === 1) return "1 day ago";
    if (days < 7) return `${days} days ago`;
    return "1 week ago";
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Support Interface */}
      <div className="lg:col-span-2">
        {/* Support Options */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Get Human Support</h2>
            <p className="text-gray-600 mb-6">Need to speak with a human team member? We're here to help with any questions or concerns.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {/* Schedule Call */}
              <div className="border border-gray-200 rounded-lg p-4 hover:border-fliptech-green transition-colors cursor-pointer">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-video text-blue-600"></i>
                  </div>
                  <h3 className="font-semibold text-gray-900">Schedule a Call</h3>
                </div>
                <p className="text-gray-600 text-sm mb-3">Book a 30-minute video call with your project manager.</p>
                <div className="flex items-center text-sm text-gray-500">
                  <i className="fas fa-clock mr-2"></i>
                  <span>Available weekdays 9 AM - 6 PM PST</span>
                </div>
              </div>

              {/* Live Chat */}
              <div className="border border-gray-200 rounded-lg p-4 hover:border-fliptech-green transition-colors cursor-pointer">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-comments text-green-600"></i>
                  </div>
                  <h3 className="font-semibold text-gray-900">Live Chat</h3>
                </div>
                <p className="text-gray-600 text-sm mb-3">Start an instant chat with our support team.</p>
                <div className="flex items-center text-sm text-green-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  <span>2 agents online now</span>
                </div>
              </div>
            </div>

            {/* Quick Message */}
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Send a Quick Message</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <Select value={subject} onValueChange={setSubject}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="General Question">General Question</SelectItem>
                      <SelectItem value="Project Timeline">Project Timeline</SelectItem>
                      <SelectItem value="Technical Issue">Technical Issue</SelectItem>
                      <SelectItem value="Billing/Payment">Billing/Payment</SelectItem>
                      <SelectItem value="Feature Request">Feature Request</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <Textarea
                    placeholder="Describe your question or concern..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="urgent" 
                    checked={isUrgent}
                    onCheckedChange={(checked) => setIsUrgent(checked as boolean)}
                  />
                  <label htmlFor="urgent" className="text-sm text-gray-700">Mark as urgent</label>
                </div>
                <Button 
                  onClick={handleSendMessage}
                  className="bg-fliptech-green hover:bg-fliptech-green-dark"
                  disabled={createTicketMutation.isPending || !message.trim()}
                >
                  {createTicketMutation.isPending ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Message History */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Support History</h3>
            
            <div className="space-y-4">
              {currentSupportTickets.map((ticket) => (
                <div key={ticket.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-medium text-gray-900">{ticket.subject}</h4>
                      <Badge className="bg-green-100 text-green-800">Resolved</Badge>
                    </div>
                    <span className="text-sm text-gray-500">{formatTime(ticket.createdAt)}</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{ticket.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>Handled by: {ticket.assignedTo}</span>
                    <span>•</span>
                    <span>Response time: {ticket.responseTime}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Support Sidebar */}
      <div className="lg:col-span-1">
        {/* Team Members */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Your Support Team</h3>
            
            <div className="space-y-4">
              {mockTeamMembers.map((member, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <img 
                    src={member.avatar}
                    alt={member.name} 
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{member.name}</p>
                    <p className="text-sm text-gray-500">{member.role}</p>
                    <div className="flex items-center space-x-1 mt-1">
                      <div className={`w-2 h-2 ${getStatusColor(member.status)} rounded-full`}></div>
                      <span className="text-xs text-gray-500">{member.status === 'online' ? 'Online' : 'Away'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Support Stats */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Support Statistics</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Average Response Time</span>
                <span className="font-medium text-fliptech-green">1.2 hours</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Tickets Resolved</span>
                <span className="font-medium text-fliptech-green">2 / 2</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Satisfaction Rating</span>
                <div className="flex items-center space-x-1">
                  <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <i key={star} className="fas fa-star text-xs"></i>
                    ))}
                  </div>
                  <span className="text-sm font-medium text-gray-900">5.0</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Contact */}
        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-4">
            <h3 className="font-semibold text-red-900 mb-2">Emergency Contact</h3>
            <p className="text-sm text-red-700 mb-3">For urgent issues outside business hours:</p>
            <Button className="w-full bg-red-600 hover:bg-red-700 text-sm font-medium">
              <i className="fas fa-phone mr-2"></i>Call Emergency Line
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
