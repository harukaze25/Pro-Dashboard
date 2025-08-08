import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface TimelineTabProps {
  projectId: string;
}

export default function TimelineTab({ projectId }: TimelineTabProps) {
  const { data: timelineWeeks } = useQuery({
    queryKey: ['/api/projects', projectId, 'timeline'],
  });

  const mockWeeks = [
    {
      weekNumber: 1,
      title: "Discovery & Planning",
      description: "Requirements gathering, stakeholder interviews, and technical architecture planning.",
      status: "completed",
      startDate: "Jan 15 - Jan 21, 2024",
      tasks: [
        "Requirements document completed",
        "Technical architecture finalized", 
        "Project timeline approved"
      ],
      progress: 100
    },
    {
      weekNumber: 2,
      title: "Design & Wireframes",
      description: "Creating user interface designs, wireframes, and interactive prototypes for your e-commerce platform.",
      status: "in_progress",
      startDate: "Jan 22 - Jan 28, 2024",
      tasks: [
        "User journey mapping completed",
        "Wireframes in progress",
        "High-fidelity mockups pending"
      ],
      progress: 60
    },
    {
      weekNumber: 3,
      title: "Development Phase 1",
      description: "Core functionality development including user authentication, product catalog, and shopping cart.",
      status: "todo",
      startDate: "Jan 29 - Feb 4, 2024",
      tasks: [
        "Database setup",
        "User authentication system",
        "Product catalog development"
      ],
      progress: 0
    }
  ];

  const weeks = (timelineWeeks as any[]) || mockWeeks;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-fliptech-green border-green-200';
      case 'in_progress': return 'bg-yellow-500 border-yellow-200';
      default: return 'bg-gray-300 border-gray-200';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed': return <Badge className="bg-fliptech-green">Completed</Badge>;
      case 'in_progress': return <Badge className="bg-yellow-500">In Progress</Badge>;
      default: return <Badge variant="secondary">To Do</Badge>;
    }
  };

  const getCardStyle = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-50 border-green-200';
      case 'in_progress': return 'bg-yellow-50 border-yellow-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Project Timeline</h2>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
              <span className="text-gray-600">To Do</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-gray-600">In Progress</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <div className="w-3 h-3 bg-fliptech-green rounded-full"></div>
              <span className="text-gray-600">Completed</span>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {weeks.map((week) => (
            <div key={week.weekNumber} className="relative">
              <div className="flex items-start space-x-4">
                <div className={`flex-shrink-0 w-12 h-12 text-white rounded-full flex items-center justify-center font-semibold ${getStatusColor(week.status)}`}>
                  {week.weekNumber}
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`border rounded-lg p-6 ${getCardStyle(week.status)}`}>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        Week {week.weekNumber}: {week.title}
                      </h3>
                      {getStatusBadge(week.status)}
                    </div>
                    <p className="text-gray-600 mb-4">{week.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      {week.tasks?.map((task: string, index: number) => (
                        <div key={index} className="flex items-center space-x-2">
                          {week.status === 'completed' || (week.status === 'in_progress' && index === 0) ? (
                            <i className="fas fa-check text-fliptech-green text-sm"></i>
                          ) : week.status === 'in_progress' && index === 1 ? (
                            <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                          ) : (
                            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                          )}
                          <span className={`text-sm ${
                            week.status === 'todo' ? 'text-gray-500' : 'text-gray-700'
                          }`}>
                            {task}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className={`text-sm ${
                        week.status === 'todo' ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        {week.startDate}
                      </span>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        disabled={week.status === 'todo'}
                        className="text-fliptech-green hover:text-fliptech-green-dark"
                      >
                        <i className="fas fa-comment mr-1"></i>Add Comment
                      </Button>
                    </div>

                    {week.status === 'in_progress' && (
                      <div className="mt-4">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-600">Week Progress</span>
                          <span className="text-xs text-gray-600">{week.progress}%</span>
                        </div>
                        <Progress value={week.progress} className="h-2" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
