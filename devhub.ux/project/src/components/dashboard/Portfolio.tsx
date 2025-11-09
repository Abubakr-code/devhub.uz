import React, { useState } from 'react';
import { Plus, Edit, Eye, ExternalLink, Github, Download, Share2 } from 'lucide-react';

export const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const portfolioData = {
    name: 'Ali Valiyev',
    title: 'Full Stack Developer',
    bio: 'React, Node.js va Python ishlatgan 3 yillik tajribaga ega dasturchi. AI va Machine Learning sohasida qiziqaman.',
    location: 'Toshkent, O\'zbekiston',
    email: 'ali.valiyev@email.com',
    website: 'https://alivaliyev.uz',
    github: 'https://github.com/alivaliyev',
    skills: ['React', 'Node.js', 'Python', 'JavaScript', 'TypeScript', 'MongoDB', 'PostgreSQL', 'Docker'],
    experience: [
      {
        title: 'Senior Frontend Developer',
        company: 'TechCorp',
        duration: '2023 - Hozir',
        description: 'React va TypeScript ishlatib enterprise dasturlar yaratish'
      },
      {
        title: 'Full Stack Developer',
        company: 'StartupLab',
        duration: '2021 - 2023',
        description: 'MERN stack ishlatib startup loyihalari yaratish'
      }
    ],
    projects: [
      {
        title: 'E-commerce Platform',
        description: 'To\'liq e-commerce platformasi React va Node.js ishlatilgan',
        tech: ['React', 'Node.js', 'MongoDB'],
        link: '#',
        github: '#',
        image: 'https://images.pexels.com/photos/34577/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=400'
      },
      {
        title: 'Task Management App',
        description: 'Jamoaviy ish uchun vazifa boshqaruv dasturi',
        tech: ['React', 'Express', 'PostgreSQL'],
        link: '#',
        github: '#',
        image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      {
        title: 'Weather App',
        description: 'Ob-havo ma\'lumotlari uchun mobil dastur',
        tech: ['React Native', 'API'],
        link: '#',
        github: '#',
        image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=400'
      }
    ]
  };

  const tabs = [
    { id: 'overview', label: 'Umumiy' },
    { id: 'projects', label: 'Loyihalar' },
    { id: 'experience', label: 'Tajriba' },
    { id: 'skills', label: 'Ko\'nikmalar' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Portfolio</h2>
          <p className="text-gray-600">Shaxsiy portfolio va yutuqlarni boshqarish</p>
        </div>
        <div className="flex items-center space-x-2">
          <button className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <Eye className="w-4 h-4" />
            <span>Ko'rish</span>
          </button>
          <button className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <Share2 className="w-4 h-4" />
            <span>Ulashish</span>
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Edit className="w-4 h-4" />
            <span>Tahrirlash</span>
          </button>
        </div>
      </div>

      {/* Profile Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-white">{portfolioData.name.charAt(0)}</span>
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-900">{portfolioData.name}</h3>
            <p className="text-lg text-gray-600">{portfolioData.title}</p>
            <p className="text-gray-500">{portfolioData.location}</p>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100">
              <Github className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100">
              <ExternalLink className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100">
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>
        <p className="mt-4 text-gray-700">{portfolioData.bio}</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Haqimda</h3>
              <p className="text-gray-600">{portfolioData.bio}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Bog'lanish</h3>
              <div className="space-y-2">
                <p className="text-gray-600">📧 {portfolioData.email}</p>
                <p className="text-gray-600">🌐 {portfolioData.website}</p>
                <p className="text-gray-600">📍 {portfolioData.location}</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Asosiy ko'nikmalar</h3>
              <div className="flex flex-wrap gap-2">
                {portfolioData.skills.slice(0, 6).map(skill => (
                  <span key={skill} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Loyihalar</h3>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Loyiha qo'shish</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {portfolioData.projects.map((project, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">{project.title}</h4>
                    <p className="text-gray-600 mb-3">{project.description}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {project.tech.map(tech => (
                        <span key={tech} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100">
                        <Github className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Ish tajribasi</h3>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Tajriba qo'shish</span>
              </button>
            </div>
            <div className="space-y-4">
              {portfolioData.experience.map((exp, index) => (
                <div key={index} className="border-l-4 border-blue-600 pl-4">
                  <h4 className="font-semibold text-gray-900">{exp.title}</h4>
                  <p className="text-blue-600 font-medium">{exp.company}</p>
                  <p className="text-sm text-gray-500 mb-2">{exp.duration}</p>
                  <p className="text-gray-600">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Ko'nikmalar</h3>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Ko'nikma qo'shish</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Frontend</h4>
                <div className="flex flex-wrap gap-2">
                  {['React', 'JavaScript', 'TypeScript', 'HTML/CSS', 'Tailwind CSS'].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Backend</h4>
                <div className="flex flex-wrap gap-2">
                  {['Node.js', 'Python', 'Express', 'Django', 'REST API'].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Database</h4>
                <div className="flex flex-wrap gap-2">
                  {['MongoDB', 'PostgreSQL', 'MySQL', 'Redis'].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Tools</h4>
                <div className="flex flex-wrap gap-2">
                  {['Git', 'Docker', 'AWS', 'Vercel', 'Figma'].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};