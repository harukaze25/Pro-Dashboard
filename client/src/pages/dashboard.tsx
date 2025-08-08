import { useState } from "react";
import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import DashboardHeader from "@/components/dashboard/dashboard-header";
import TabNavigation from "@/components/dashboard/tab-navigation";
import OnboardingPanel from "@/components/dashboard/onboarding-panel";
import TimelineTab from "@/components/dashboard/timeline-tab";
import AgentChatPanel from "@/components/dashboard/agent-chat-panel";
import DeliverablesTab from "@/components/dashboard/deliverables-tab";
import FeedbackTab from "@/components/dashboard/feedback-tab";
import HumanSupportTab from "@/components/dashboard/human-support-tab";
import { Skeleton } from "@/components/ui/skeleton";

type TabType = 'onboarding' | 'timeline' | 'chat' | 'deliverables' | 'feedback' | 'support';

export default function Dashboard() {
  const { projectId } = useParams();
  const [activeTab, setActiveTab] = useState<TabType>('onboarding');

  // For demo purposes, using a default project ID
  const currentProjectId = projectId || "demo-project-1";

  const { data: project, isLoading: projectLoading } = useQuery({
    queryKey: ['/api/projects', currentProjectId],
  });

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['/api/users', 'demo-user-1'],
  });

  if (projectLoading || userLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Skeleton className="h-16 w-full mb-8" />
          <Skeleton className="h-12 w-full mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-48 w-full" />
            </div>
            <div className="lg:col-span-1">
              <Skeleton className="h-96 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <DashboardHeader 
        project={project || {
          name: "Project Alpha Dashboard",
          type: "E-commerce Platform",
          timeline: "8 weeks",
          teamSize: "4 specialists"
        }}
        user={user || {
          firstName: "John",
          lastName: "Smith", 
          company: "Acme Corp",
          profileImageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
        }}
      />

      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mt-0">
          {activeTab === 'onboarding' && <OnboardingPanel projectId={currentProjectId} />}
          {activeTab === 'timeline' && <TimelineTab projectId={currentProjectId} />}
          {activeTab === 'chat' && <AgentChatPanel projectId={currentProjectId} />}
          {activeTab === 'deliverables' && <DeliverablesTab projectId={currentProjectId} />}
          {activeTab === 'feedback' && <FeedbackTab projectId={currentProjectId} />}
          {activeTab === 'support' && <HumanSupportTab projectId={currentProjectId} />}
        </div>
      </div>
    </div>
  );
}
