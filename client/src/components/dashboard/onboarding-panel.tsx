import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface OnboardingPanelProps {
  projectId: string;
}

export default function OnboardingPanel({ projectId }: OnboardingPanelProps) {
  const { data: project } = useQuery({
    queryKey: ['/api/projects', projectId],
  });

  const { data: timelineWeeks } = useQuery({
    queryKey: ['/api/projects', projectId, 'timeline'],
  });

  const mockProject = {
    name: "Project Alpha",
    description: "We're excited to build your custom e-commerce platform with advanced inventory management.",
    type: "E-commerce Platform",
    timeline: "8 weeks",
    teamSize: "4 specialists",
    startDate: "January 15, 2024",
    progress: 25
  };

  const mockWeeks = [
    { weekNumber: 1, title: "Discovery & Planning", description: "Requirements gathering", status: "completed" },
    { weekNumber: 2, title: "Design & Wireframes", description: "UI/UX creation", status: "in_progress" },
    { weekNumber: 3, title: "Development Phase 1", description: "Core functionality", status: "todo" },
    { weekNumber: 4, title: "Development Phase 2", description: "Advanced features", status: "todo" },
  ];

  const currentProject = project || mockProject;
  const weeks = (timelineWeeks as any[]) || mockWeeks;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        {/* Welcome Section */}
        <div className="bg-gradient-to-br from-fliptech-green via-emerald-500 to-teal-600 rounded-2xl p-8 text-white mb-8 shadow-xl">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-3 tracking-tight">Welcome to Your Project Dashboard!</h2>
              <p className="text-green-50 text-lg mb-6 leading-relaxed max-w-2xl">{currentProject.description}</p>
              <div className="flex items-center space-x-3 text-green-50 bg-white/10 rounded-lg px-4 py-2 w-fit">
                <i className="fas fa-calendar text-lg"></i>
                <span className="font-medium">Started: {currentProject.startDate}</span>
              </div>
            </div>
            <div className="w-20 h-20 bg-white/15 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <i className="fas fa-rocket text-3xl"></i>
            </div>
          </div>
        </div>

        {/* Project Summary */}
        <Card className="mb-8 shadow-lg border-0 bg-white">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 tracking-tight">Project Summary</h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between py-4 border-b border-gray-100">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-md">
                    <i className="fas fa-shopping-cart text-white text-lg"></i>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-lg">Project Type</p>
                    <p className="text-sm text-gray-600 font-medium">{currentProject.type}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between py-4 border-b border-gray-100">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-md">
                    <i className="fas fa-clock text-white text-lg"></i>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-lg">Timeline</p>
                    <p className="text-sm text-gray-600 font-medium">{currentProject.timeline}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between py-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-md">
                    <i className="fas fa-users text-white text-lg"></i>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-lg">Team Size</p>
                    <p className="text-sm text-gray-600 font-medium">{currentProject.teamSize}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Welcome Video Message */}
        <Card className="shadow-lg border-0 bg-white">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 tracking-tight">Welcome Message from Your PM</h3>
            <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-6 flex items-center space-x-6">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100" 
                alt="Project Manager AI Agent" 
                className="w-16 h-16 rounded-full object-cover shadow-lg ring-4 ring-white"
              />
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <h4 className="font-bold text-gray-900 text-lg">Alex Thompson</h4>
                  <Badge className="bg-gradient-to-r from-fliptech-green to-emerald-500 text-white font-semibold px-3 py-1">AI Agent</Badge>
                </div>
                <p className="text-gray-700 leading-relaxed font-medium">Hi there! I'm your dedicated project manager. I'll keep you updated every step of the way and ensure your project exceeds expectations.</p>
              </div>
              <Button className="bg-gradient-to-r from-fliptech-green to-emerald-500 hover:from-fliptech-green-dark hover:to-emerald-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                <i className="fas fa-play mr-3"></i>Play Video
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Timeline Preview Sidebar */}
      <div className="lg:col-span-1">
        <Card className="sticky top-24">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Timeline Preview</h3>
            <div className="space-y-4">
              {weeks.map((week, index) => (
                <div 
                  key={`week-${week.weekNumber}-${index}`}
                  className={`flex items-center space-x-3 p-3 rounded-lg ${
                    week.status === 'completed' ? 'bg-fliptech-surface' :
                    week.status === 'in_progress' ? 'bg-yellow-50' : 'bg-gray-50'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium text-white ${
                    week.status === 'completed' ? 'bg-fliptech-green' :
                    week.status === 'in_progress' ? 'bg-yellow-500' : 'bg-gray-300'
                  }`}>
                    {week.weekNumber}
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${
                      week.status === 'todo' ? 'text-gray-600' : 'text-gray-900'
                    }`}>
                      {week.title}
                    </p>
                    <p className={`text-sm ${
                      week.status === 'todo' ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      {week.description}
                    </p>
                  </div>
                  {week.status === 'completed' && (
                    <i className="fas fa-check text-fliptech-green"></i>
                  )}
                  {week.status === 'in_progress' && (
                    <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-900">Overall Progress</span>
                <span className="text-sm text-gray-500">{currentProject?.progress || mockProject.progress}%</span>
              </div>
              <Progress value={currentProject?.progress || mockProject.progress} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
