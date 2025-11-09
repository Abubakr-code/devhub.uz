import React, { useState } from 'react';
import { ArrowLeft, Users, MessageSquare, FolderOpen, Settings, BarChart3, Shield, AlertTriangle } from 'lucide-react';

interface AdminPanelProps {
  onBack: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: 'Jami foydalanuvchilar', value: '1,234', icon: Users, color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { label: 'Faol postlar', value: '5,678', icon: MessageSquare, color: 'text-green-600', bgColor: 'bg-green-100' },
    { label: 'Loyihalar', value: '890', icon: FolderOpen, color: 'text-purple-600', bgColor: 'bg-purple-100' },
    { label: 'Shikoyatlar', value: '12', icon: AlertTriangle, color: 'text-red-600', bgColor: 'bg-red-100' },
  ];

  const recentUsers = [
    { id: 1, name: 'Ali Valiyev', email: 'ali@example.com', role: 'Developer', status: 'active', joined: '2 kun oldin' },
    { id: 2, name: 'Malika Karimova', email: 'malika@example.com', role: 'Designer', status: 'active', joined: '5 kun oldin' },
    { id: 3, name: 'Bobur Rahimov', email: 'bobur@example.com', role: 'AI Specialist', status: 'inactive', joined: '1 hafta oldin' },
    { id: 4, name: 'Shahzod Tursunov', email: 'shahzod@example.com', role: 'Developer', status: 'active', joined: '3 kun oldin' },
  ];

  const recentReports = [
    { id: 1, type: 'Spam', reporter: 'Ali Valiyev', reported: 'Fake User', reason: 'Spam postlar yubormoqda', status: 'pending' },
    { id: 2, type: 'Harassment', reporter: 'Malika Karimova', reported: 'Bad User', reason: 'Noto\'g\'ri xatti-harakat', status: 'resolved' },
    { id: 3, type: 'Inappropriate Content', reporter: 'Bobur Rahimov', reported: 'Content User', reason: 'Nomaqbul kontent', status: 'investigating' },
  ];

  const tabs = [
    { id: 'overview', label: 'Umumiy', icon: BarChart3 },
    { id: 'users', label: 'Foydalanuvchilar', icon: Users },
    { id: 'content', label: 'Kontent', icon: MessageSquare },
    { id: 'reports', label: 'Shikoyatlar', icon: AlertTriangle },
    { id: 'settings', label: 'Sozlamalar', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
              <p className="text-gray-600">Platforma boshqaruvi</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-red-100 rounded-lg">
              <Shield className="w-5 h-5 text-red-600" />
            </div>
            <span className="text-sm text-gray-600">Super Admin</span>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white h-screen shadow-sm">
          <nav className="p-4">
            <ul className="space-y-2">
              {tabs.map(tab => (
                <li key={tab.id}>
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      activeTab === tab.id 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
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

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">So'nggi foydalanuvchilar</h3>
                  <div className="space-y-3">
                    {recentUsers.slice(0, 5).map(user => (
                      <div key={user.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-medium">{user.name.charAt(0)}</span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{user.name}</p>
                            <p className="text-sm text-gray-500">{user.role}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          user.status === 'active' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {user.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">So'nggi shikoyatlar</h3>
                  <div className="space-y-3">
                    {recentReports.map(report => (
                      <div key={report.id} className="border-l-4 border-red-500 pl-4">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-gray-900">{report.type}</p>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            report.status === 'resolved' 
                              ? 'bg-green-100 text-green-800' 
                              : report.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {report.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{report.reason}</p>
                        <p className="text-xs text-gray-500">@{report.reporter} → @{report.reported}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Foydalanuvchilar</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Foydalanuvchi</th>
                        <th className="text-left py-3 px-4">Email</th>
                        <th className="text-left py-3 px-4">Rol</th>
                        <th className="text-left py-3 px-4">Holat</th>
                        <th className="text-left py-3 px-4">Qo'shilgan</th>
                        <th className="text-left py-3 px-4">Harakat</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentUsers.map(user => (
                        <tr key={user.id} className="border-b">
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                                <span className="text-white text-sm font-medium">{user.name.charAt(0)}</span>
                              </div>
                              <span className="font-medium text-gray-900">{user.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{user.email}</td>
                          <td className="py-3 px-4 text-gray-600">{user.role}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              user.status === 'active' 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {user.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{user.joined}</td>
                          <td className="py-3 px-4">
                            <button className="text-blue-600 hover:text-blue-800 text-sm">
                              Boshqarish
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Shikoyatlar</h3>
                <div className="space-y-4">
                  {recentReports.map(report => (
                    <div key={report.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="font-medium text-gray-900">{report.type}</h4>
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              report.status === 'resolved' 
                                ? 'bg-green-100 text-green-800' 
                                : report.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}>
                              {report.status}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-2">{report.reason}</p>
                          <p className="text-sm text-gray-500">
                            Shikoyatchi: @{report.reporter} → Shikoyat qilingan: @{report.reported}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
                            Tekshirish
                          </button>
                          <button className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700">
                            Yechish
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Platforma sozlamalari</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Yangi ro'yxatdan o'tish</h4>
                      <p className="text-sm text-gray-600">Yangi foydalanuvchilar ro'yxatdan o'tishi mumkinmi</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600 transition-colors">
                      <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Kontent moderatsiyasi</h4>
                      <p className="text-sm text-gray-600">Yangi kontentni nashr etishdan oldin tekshirish</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors">
                      <span className="translate-x-1 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Email xabarnomalar</h4>
                      <p className="text-sm text-gray-600">Foydalanuvchilarga email xabarnomalar yuborish</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600 transition-colors">
                      <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};