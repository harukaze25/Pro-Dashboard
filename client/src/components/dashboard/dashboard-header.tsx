import { Project, User } from "@shared/schema";

interface DashboardHeaderProps {
  project: Partial<Project>;
  user: Partial<User>;
}

export default function DashboardHeader({ project, user }: DashboardHeaderProps) {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm backdrop-blur-xl bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18 py-3">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-fliptech-green to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                <i className="fas fa-bolt text-white text-lg"></i>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">FlipTech Pro</h1>
                <p className="text-sm font-medium text-gray-600">{project.name || "Project Dashboard"}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-xs font-medium text-gray-500">{user.company}</p>
              </div>
              <img 
                src={user.profileImageUrl || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"} 
                alt="User profile" 
                className="w-11 h-11 rounded-full object-cover border-3 border-white shadow-md ring-2 ring-gray-100"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
