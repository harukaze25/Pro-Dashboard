import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface FeedbackTabProps {
  projectId: string;
}

export default function FeedbackTab({ projectId }: FeedbackTabProps) {
  const [rating, setRating] = useState(0);
  const [thumbsRating, setThumbsRating] = useState<'up' | 'down' | null>(null);
  const [comments, setComments] = useState("");
  const [generalFeedback, setGeneralFeedback] = useState({ positive: "", improvement: "" });
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: feedbackHistory } = useQuery({
    queryKey: ['/api/projects', projectId, 'feedback'],
  });

  const submitFeedbackMutation = useMutation({
    mutationFn: async (feedbackData: any) => {
      await apiRequest('POST', `/api/projects/${projectId}/feedback`, feedbackData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/projects', projectId, 'feedback'] });
      toast({
        title: "Feedback submitted",
        description: "Thank you for your feedback!",
      });
      // Reset form
      setRating(0);
      setThumbsRating(null);
      setComments("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit feedback. Please try again.",
        variant: "destructive",
      });
    }
  });

  const mockFeedbackHistory = [
    {
      id: "1",
      weekId: "week-1",
      title: "Week 1: Discovery & Planning",
      rating: 5,
      comments: "Excellent work on the requirements gathering. Very thorough and well-organized. I appreciate the detailed technical specifications and timeline breakdown.",
      status: "approved",
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
    {
      id: "2",
      weekId: "kickoff",
      title: "Project Kickoff",
      rating: 4,
      comments: "Great communication during onboarding. The dashboard setup is intuitive and I love the AI agent concept. Looking forward to seeing how this evolves!",
      status: "completed",
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    }
  ];

  const currentFeedbackHistory = (feedbackHistory as any[]) || mockFeedbackHistory;

  const handleSubmitFeedback = (action: string) => {
    const feedbackData = {
      weekId: "week-2",
      clientId: "demo-user-1",
      rating,
      thumbsRating,
      comments,
      feedbackType: "milestone",
      status: action === 'approve' ? 'approved' : action === 'changes' ? 'changes_requested' : 'pending'
    };

    submitFeedbackMutation.mutate(feedbackData);
  };

  const handleGeneralFeedback = () => {
    const feedbackData = {
      clientId: "demo-user-1",
      comments: `What's working well: ${generalFeedback.positive}\n\nWhat could be improved: ${generalFeedback.improvement}`,
      feedbackType: "general",
      status: "pending"
    };

    submitFeedbackMutation.mutate(feedbackData);
    setGeneralFeedback({ positive: "", improvement: "" });
  };

  const renderStars = (currentRating: number, interactive = false) => {
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            className={`text-2xl transition-colors ${
              star <= currentRating ? 'text-yellow-400' : 'text-gray-300'
            } ${interactive ? 'hover:text-yellow-400' : ''}`}
            onClick={interactive ? () => setRating(star) : undefined}
            disabled={!interactive}
          >
            <i className="fas fa-star"></i>
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Current Feedback */}
      <div>
        <Card className="mb-6">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Provide Feedback</h2>
            
            {/* Week 2 Feedback Request */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-yellow-500 text-white rounded-full flex items-center justify-center font-semibold text-sm">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">Week 2: Design & Wireframes Feedback</h3>
                  <p className="text-gray-600 mb-4">Please review the user journey wireframes and provide your feedback on the user experience flow.</p>
                  
                  {/* Rating */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Overall satisfaction</label>
                    {renderStars(rating, true)}
                  </div>

                  {/* Thumbs Rating */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Quick feedback</label>
                    <div className="flex items-center space-x-4">
                      <Button
                        variant={thumbsRating === 'up' ? 'default' : 'outline'}
                        onClick={() => setThumbsRating('up')}
                        className={thumbsRating === 'up' ? 'bg-green-500 hover:bg-green-600' : 'text-green-700 border-green-300 hover:bg-green-50'}
                      >
                        <i className="fas fa-thumbs-up mr-2"></i>Approve
                      </Button>
                      <Button
                        variant={thumbsRating === 'down' ? 'default' : 'outline'}
                        onClick={() => setThumbsRating('down')}
                        className={thumbsRating === 'down' ? 'bg-gray-500 hover:bg-gray-600' : 'text-gray-700 border-gray-300 hover:bg-gray-100'}
                      >
                        <i className="fas fa-thumbs-down mr-2"></i>Needs Work
                      </Button>
                    </div>
                  </div>

                  {/* Comment Box */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Comments & Suggestions</label>
                    <Textarea
                      placeholder="Share your thoughts, specific feedback, or suggestions for improvement..."
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      rows={4}
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    <Button 
                      onClick={() => handleSubmitFeedback('approve')}
                      className="bg-fliptech-green hover:bg-fliptech-green-dark"
                      disabled={submitFeedbackMutation.isPending}
                    >
                      <i className="fas fa-check mr-2"></i>Approve & Continue
                    </Button>
                    <Button 
                      onClick={() => handleSubmitFeedback('changes')}
                      className="bg-yellow-500 hover:bg-yellow-600"
                      disabled={submitFeedbackMutation.isPending}
                    >
                      <i className="fas fa-edit mr-2"></i>Request Changes
                    </Button>
                    <Button 
                      onClick={() => handleSubmitFeedback('meeting')}
                      className="bg-blue-500 hover:bg-blue-600"
                      disabled={submitFeedbackMutation.isPending}
                    >
                      <i className="fas fa-calendar mr-2"></i>Schedule Meeting
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Feedback */}
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-3">General Project Feedback</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">What's working well?</label>
                  <Textarea
                    placeholder="Tell us what you're happy with..."
                    value={generalFeedback.positive}
                    onChange={(e) => setGeneralFeedback(prev => ({ ...prev, positive: e.target.value }))}
                    rows={2}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">What could be improved?</label>
                  <Textarea
                    placeholder="Share any concerns or suggestions..."
                    value={generalFeedback.improvement}
                    onChange={(e) => setGeneralFeedback(prev => ({ ...prev, improvement: e.target.value }))}
                    rows={2}
                  />
                </div>
                <Button 
                  onClick={handleGeneralFeedback}
                  className="bg-fliptech-green hover:bg-fliptech-green-dark"
                  disabled={submitFeedbackMutation.isPending}
                >
                  Submit Feedback
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Feedback History */}
      <div>
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Feedback History</h3>
            
            <div className="space-y-6">
              {currentFeedbackHistory.map((feedback) => (
                <div key={feedback.id} className="border-l-4 border-fliptech-green pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{feedback.title}</h4>
                    <Badge className={
                      feedback.status === 'approved' ? 'bg-fliptech-green' : 'bg-blue-500'
                    }>
                      {feedback.status === 'approved' ? 'Approved' : 'Completed'}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    {renderStars(feedback.rating)}
                    <span className="text-sm text-gray-500">{feedback.rating}/5 stars</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{feedback.comments}</p>
                  <p className="text-xs text-gray-500">
                    Submitted {Math.floor((Date.now() - feedback.createdAt.getTime()) / (1000 * 60 * 60 * 24))} days ago
                  </p>
                </div>
              ))}
            </div>

            {/* Summary Stats */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h4 className="font-medium text-gray-900 mb-3">Feedback Summary</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-fliptech-surface rounded-lg">
                  <p className="text-2xl font-bold text-fliptech-green">4.5</p>
                  <p className="text-sm text-gray-600">Average Rating</p>
                </div>
                <div className="text-center p-3 bg-fliptech-surface rounded-lg">
                  <p className="text-2xl font-bold text-fliptech-green">2</p>
                  <p className="text-sm text-gray-600">Milestones Approved</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
