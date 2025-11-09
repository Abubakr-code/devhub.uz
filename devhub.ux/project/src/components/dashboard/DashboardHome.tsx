import React from 'react';
import { TrendingUp, Users, MessageSquare, FolderOpen, Star, Award } from 'lucide-react';

export const DashboardHome: React.FC = () => {
  const stats = [
    { label: 'Jami loyihalar', value: '24', icon: FolderOpen, color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { label: 'Forum postlar', value: '156', icon: MessageSquare, color: 'text-green-600', bgColor: 'bg-green-100' },
    { label: 'Takipchilar', value: '89', icon: Users, color: 'text-purple-600', bgColor: 'bg-purple-100' },
    { label: 'Reyting', value: '4.8', icon: Star, color: 'text-orange-600', bgColor: 'bg-orange-100' },
  ];

  const recentActivity = [
    { type: 'project', title: 'Yangi loyiha yuklandi', desc: 'E-commerce website', time: '2 soat oldin' },
    { type: 'forum', title: 'Forumda savol berildi', desc: 'React Hook haqida', time: '5 soat oldin' },
    { type: 'message', title: 'Yangi xabar', desc: 'Ali Valiyev dan', time: '1 kun oldin' },
    { type: 'portfolio', title: 'Portfolio yangilandi', desc: 'Yangi skill qo\'shildi', time: '2 kun oldin' },
  ];

  const topProjects = [
    { name: 'DevHub Mobile App', stars: 45, language: 'React Native', status: 'active' },
    { name: 'AI Chat Bot', stars: 38, language: 'Python', status: 'active' },
    { name: 'E-commerce Dashboard', stars: 32, language: 'React', status: 'completed' },
    { name: 'Portfolio Website', stars: 28, language: 'Next.js', status: 'active' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Xush kelibsiz, Foydalanuvchi!</h2>
        <p className="opacity-90">Bugun 12 ta yangi loyiha va 25 ta forum posti mavjud</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">So'nggi faoliyat</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{activity.title}</p>
                  <p className="text-sm text-gray-600">{activity.desc}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Projects */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Eng mashhur loyihalar</h3>
          <div className="space-y-4">
            {topProjects.map((project, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">{project.name}</h4>
                  <p className="text-sm text-gray-600">{project.language}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    project.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {project.status}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm text-gray-600">{project.stars}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Achievement */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center space-x-3 mb-4">
          <Award className="w-6 h-6 text-yellow-600" />
          <h3 className="text-lg font-semibold text-gray-900">Yutuqlar</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600 mb-1">10+</div>
            <div className="text-sm text-gray-600">Loyihalar yaratildi</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600 mb-1">50+</div>
            <div className="text-sm text-gray-600">Forum javoblari</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600 mb-1">5</div>
            <div className="text-sm text-gray-600">Maqolalar yozildi</div>
          </div>
        </div>
      </div>
    </div>
  );
};