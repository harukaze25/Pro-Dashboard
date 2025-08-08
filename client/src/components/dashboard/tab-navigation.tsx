import { Badge } from "@/components/ui/badge";

type TabType = 'onboarding' | 'timeline' | 'chat' | 'deliverables' | 'feedback' | 'support';

interface TabNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  const tabs = [
    { id: 'onboarding', label: 'Onboarding', icon: 'fas fa-rocket', badge: undefined },
    { id: 'timeline', label: 'Timeline', icon: 'fas fa-calendar-alt', badge: undefined },
    { id: 'chat', label: 'Agent Chat', icon: 'fas fa-comments', badge: 2 },
    { id: 'deliverables', label: 'Deliverables', icon: 'fas fa-folder', badge: undefined },
    { id: 'feedback', label: 'Feedback', icon: 'fas fa-star', badge: undefined },
    { id: 'support', label: 'Human Support', icon: 'fas fa-headset', badge: undefined },
  ] as const;

  return (
    <div className="border-b border-gray-100 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="-mb-px flex space-x-8 overflow-x-auto py-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id as TabType)}
              className={`whitespace-nowrap py-3 px-3 border-b-3 font-semibold text-sm relative transition-all duration-200 rounded-t-lg ${
                activeTab === tab.id
                  ? 'border-fliptech-green text-fliptech-green bg-white shadow-sm'
                  : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300 hover:bg-white/70'
              }`}
            >
              <i className={`${tab.icon} mr-2 text-base`}></i>
              <span className="font-medium">{tab.label}</span>
              {tab.badge && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 text-xs flex items-center justify-center p-0 font-bold shadow-sm"
                >
                  {tab.badge}
                </Badge>
              )}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
