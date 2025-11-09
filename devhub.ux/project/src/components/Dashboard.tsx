import React, { useState } from 'react';
import { 
  MessageSquare, 
  FolderOpen, 
  BookOpen, 
  MessageCircle, 
  User, 
  Briefcase, 
  Palette,
  Settings,
  Bell,
  Search,
  Home,
  LogOut,
  X,
  Circle
} from 'lucide-react';
import { useNotifications } from '../hooks/useNotifications';
import { DashboardHome } from './dashboard/DashboardHome';
import { Forum } from './dashboard/Forum';
import { Projects } from './dashboard/Projects';
import { Content } from './dashboard/Content';
import { Chat } from './dashboard/Chat';
import { Portfolio } from './dashboard/Portfolio';
import { FreelanceBoard } from './dashboard/FreelanceBoard';
import { DesignLibrary } from './dashboard/DesignLibrary';

interface DashboardProps {
  onLogout: () => void;
  userRole: 'user' | 'admin';
  onAdminPanel: () => void;
}

type ActiveSection = 'home' | 'forum' | 'projects' | 'content' | 'chat' | 'portfolio' | 'freelance' | 'design';

export const Dashboard: React.FC<DashboardProps> = ({ onLogout, userRole, onAdminPanel }) => {
  const [activeSection, setActiveSection] = useState<ActiveSection>('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  const menuItems = [
    { id: 'home', label: 'Bosh sahifa', icon: Home },
    { id: 'forum', label: 'Forum', icon: MessageSquare },
    { id: 'projects', label: 'Loyihalar', icon: FolderOpen },
    { id: 'content', label: 'Kontent', icon: BookOpen },
    { id: 'chat', label: 'Chat', icon: MessageCircle },
    { id: 'portfolio', label: 'Portfolio', icon: User },
    { id: 'freelance', label: 'Freelance', icon: Briefcase },
    { id: 'design', label: 'Dizayn', icon: Palette },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return <DashboardHome />;
      case 'forum':
        return <Forum />;
      case 'projects':
        return <Projects />;
      case 'content':
        return <Content />;
      case 'chat':
        return <Chat />;
      case 'portfolio':
        return <Portfolio />;
      case 'freelance':
        return <FreelanceBoard />;
      case 'design':
        return <DesignLibrary />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 lg:translate-x-0 lg:static`}>
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold text-gray-900">DevHub.Uz</h2>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map(item => (
              <li key={item.id}>
                <button
                  onClick={() => {
                    setActiveSection(item.id as ActiveSection);
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    activeSection === item.id 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
          {userRole === 'admin' && (
            <button
              onClick={onAdminPanel}
              className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors mb-2"
            >
              <Settings className="w-5 h-5" />
              <span>Admin Panel</span>
            </button>
          )}
          <button
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Chiqish</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <h1 className="text-xl font-semibold text-gray-900">
                {menuItems.find(item => item.id === activeSection)?.label}
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Qidirish..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 rounded-lg hover:bg-gray-100 relative"
                >
                <Bell className="w-5 h-5 text-gray-600" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </button>
                
                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 top-12 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                    <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900">Bildirishnomalar</h3>
                      {unreadCount > 0 && (
                        <button 
                          onClick={markAllAsRead}
                          className="text-sm text-blue-600 hover:text-blue-800"
                        >
                          Barchasini o'qilgan qilish
                        </button>
                      )}
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-4 text-center text-gray-500">
                          Bildirishnoma yo'q
                        </div>
                      ) : (
                        notifications.map(notification => (
                          <div 
                            key={notification.id}
                            onClick={() => markAsRead(notification.id)}
                            className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                              !notification.read ? 'bg-blue-50' : ''
                            }`}
                          >
                            <div className="flex items-start space-x-3">
                              <Circle className={`w-2 h-2 mt-2 ${
                                notification.type === 'success' ? 'text-green-500 fill-current' :
                                notification.type === 'warning' ? 'text-yellow-500 fill-current' :
                                notification.type === 'error' ? 'text-red-500 fill-current' :
                                'text-blue-500 fill-current'
                              }`} />
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-900">{notification.title}</h4>
                                <p className="text-sm text-gray-600">{notification.message}</p>
                                <p className="text-xs text-gray-500 mt-1">{notification.timestamp}</p>
                              </div>
                              {!notification.read && (
                                <Circle className="w-2 h-2 text-blue-500 fill-current" />
                              )}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-6">
          {renderContent()}
        </main>
      </div>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      
      {/* Notifications Overlay */}
      {showNotifications && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setShowNotifications(false)}
        />
      )}
    </div>
  );
};