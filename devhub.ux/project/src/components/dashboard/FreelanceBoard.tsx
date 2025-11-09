import React, { useState } from 'react';
import { Plus, Search, Filter, MapPin, Clock, DollarSign, User } from 'lucide-react';

export const FreelanceBoard: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'jobs' | 'my-jobs'>('jobs');

  const filters = [
    { id: 'all', label: 'Barchasi' },
    { id: 'web', label: 'Web Development' },
    { id: 'mobile', label: 'Mobile Development' },
    { id: 'design', label: 'UI/UX Design' },
    { id: 'ai', label: 'AI/ML' },
  ];

  const jobs = [
    {
      id: 1,
      title: 'E-commerce Website Development',
      description: 'Online magazin uchun to\'liq website kerak. React va Node.js ishlatish kerak. Payment integration va admin panel bilan.',
      client: 'TechStore',
      budget: '$800-1200',
      deadline: '2 hafta',
      location: 'Remote',
      skills: ['React', 'Node.js', 'MongoDB', 'Payment Gateway'],
      posted: '2 soat oldin',
      proposals: 8,
      category: 'web'
    },
    {
      id: 2,
      title: 'Mobile App UI/UX Design',
      description: 'Fitness tracking app uchun zamonaviy va user-friendly dizayn kerak. Figma da ishlash va prototype yaratish.',
      client: 'FitLife',
      budget: '$500-800',
      deadline: '1 hafta',
      location: 'Toshkent',
      skills: ['Figma', 'UI/UX', 'Prototyping', 'Mobile Design'],
      posted: '5 soat oldin',
      proposals: 12,
      category: 'design'
    },
    {
      id: 3,
      title: 'AI Chatbot Development',
      description: 'Customer service uchun AI chatbot yaratish kerak. O\'zbek va ingliz tillarini qo\'llab-quvvatlashi kerak.',
      client: 'ServicePro',
      budget: '$1000-1500',
      deadline: '3 hafta',
      location: 'Remote',
      skills: ['Python', 'AI/ML', 'NLP', 'API Integration'],
      posted: '1 kun oldin',
      proposals: 5,
      category: 'ai'
    },
    {
      id: 4,
      title: 'React Native Mobile App',
      description: 'Cross-platform mobil dastur yaratish. iOS va Android uchun. Real-time chat va push notifications bilan.',
      client: 'ConnectApp',
      budget: '$1200-2000',
      deadline: '1 oy',
      location: 'Remote',
      skills: ['React Native', 'Firebase', 'Push Notifications', 'Real-time'],
      posted: '2 kun oldin',
      proposals: 15,
      category: 'mobile'
    }
  ];

  const myJobs = [
    {
      id: 1,
      title: 'Portfolio Website',
      client: 'Ali Valiyev',
      status: 'In Progress',
      budget: '$400',
      deadline: '3 kun',
      progress: 75
    },
    {
      id: 2,
      title: 'Task Management App',
      client: 'StartupLab',
      status: 'Completed',
      budget: '$800',
      deadline: 'Completed',
      progress: 100
    },
    {
      id: 3,
      title: 'E-learning Platform',
      client: 'EduTech',
      status: 'Pending',
      budget: '$1500',
      deadline: '2 hafta',
      progress: 0
    }
  ];

  const filteredJobs = jobs.filter(job => 
    selectedFilter === 'all' || job.category === selectedFilter
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Freelance Board</h2>
          <p className="text-gray-600">Ish topish va berish uchun platforma</p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('jobs')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'jobs'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Ishlar
          </button>
          <button
            onClick={() => setViewMode('my-jobs')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'my-jobs'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Mening ishlarim
          </button>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Ish e'lon qilish</span>
          </button>
        </div>
      </div>

      {viewMode === 'jobs' ? (
        <>
          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Ishlar ichida qidirish..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
              <Filter className="w-4 h-4" />
              <span>Filtr</span>
            </button>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedFilter === filter.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Jobs List */}
          <div className="space-y-4">
            {filteredJobs.map(job => (
              <div key={job.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                    <p className="text-gray-600 mb-3">{job.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{job.client}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{job.posted}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{job.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1 text-lg font-semibold text-green-600 mb-1">
                      <DollarSign className="w-5 h-5" />
                      <span>{job.budget}</span>
                    </div>
                    <p className="text-sm text-gray-500">Deadline: {job.deadline}</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {job.skills.map(skill => (
                    <span key={skill} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {job.proposals} ta taklif
                  </span>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Taklif berish
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        /* My Jobs */
        <div className="space-y-4">
          {myJobs.map(job => (
            <div key={job.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{job.client}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <DollarSign className="w-4 h-4" />
                      <span>{job.budget}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{job.deadline}</span>
                    </div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(job.status)}`}>
                  {job.status}
                </span>
              </div>
              
              {job.status === 'In Progress' && (
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                    <span>Progress</span>
                    <span>{job.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${job.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    Batafsil
                  </button>
                  {job.status === 'In Progress' && (
                    <button className="px-4 py-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                      Update Progress
                    </button>
                  )}
                </div>
                {job.status === 'Pending' && (
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Boshlash
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};