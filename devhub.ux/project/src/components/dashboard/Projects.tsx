import React, { useState } from 'react';
import { Plus, Github, ExternalLink, Star, Eye, GitBranch, Calendar, Heart } from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [starredProjects, setStarredProjects] = useState<Set<number>>(new Set());
  const filters = [
    { id: 'all', label: 'Barchasi' },
    { id: 'my', label: 'Mening loyihalarim' },
    { id: 'starred', label: 'Yulduzli' },
    { id: 'trending', label: 'Trend' },
  ];

  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'DevHub Mobile App',
      description: 'React Native da yozilgan mobil dastur. Push notification va offline qo\'llab-quvvatlash bilan.',
      author: 'Ali Valiyev',
      language: 'React Native',
      stars: 45,
      views: 230,
      forks: 12,
      lastUpdate: '2 kun oldin',
      tags: ['react-native', 'mobile', 'typescript'],
      status: 'active',
      isOwner: true
    },
    {
      id: 2,
      title: 'AI Chat Bot',
      description: 'OpenAI API ishlatgan intelligent chat bot. O\'zbek tilini ham qo\'llab-quvvatlaydi.',
      author: 'Malika Karimova',
      language: 'Python',
      stars: 38,
      views: 180,
      forks: 8,
      lastUpdate: '5 kun oldin',
      tags: ['python', 'ai', 'chatbot', 'openai'],
      status: 'completed',
      isOwner: false
    },
    {
      id: 3,
      title: 'E-commerce Dashboard',
      description: 'React.js va Node.js ishlatgan to\'liq e-commerce admin panel. Chart.js bilan analytics.',
      author: 'Bobur Rahimov',
      language: 'React',
      stars: 32,
      views: 150,
      forks: 6,
      lastUpdate: '1 hafta oldin',
      tags: ['react', 'node.js', 'ecommerce', 'dashboard'],
      status: 'active',
      isOwner: false
    },
    {
      id: 4,
      title: 'Portfolio Website',
      description: 'Next.js va Tailwind CSS ishlatgan zamonaviy portfolio. Dark mode va animatsiyalar bilan.',
      author: 'Shahzod Tursunov',
      language: 'Next.js',
      stars: 28,
      views: 120,
      forks: 4,
      lastUpdate: '3 kun oldin',
      tags: ['nextjs', 'tailwind', 'portfolio', 'dark-mode'],
      status: 'active',
      isOwner: false
    }
  ]);

  const handleStar = (projectId: number) => {
    const newStarredProjects = new Set(starredProjects);
    if (starredProjects.has(projectId)) {
      newStarredProjects.delete(projectId);
      setProjects(prev => prev.map(project => 
        project.id === projectId ? { ...project, stars: project.stars - 1 } : project
      ));
    } else {
      newStarredProjects.add(projectId);
      setProjects(prev => prev.map(project => 
        project.id === projectId ? { ...project, stars: project.stars + 1 } : project
      ));
    }
    setStarredProjects(newStarredProjects);
  };

  const handleView = (projectId: number) => {
    setProjects(prev => prev.map(project => 
      project.id === projectId ? { ...project, views: project.views + 1 } : project
    ));
  };

  const filteredProjects = projects.filter(project => {
    switch (selectedFilter) {
      case 'my':
        return project.isOwner;
      case 'starred':
        return project.stars > 30;
      case 'trending':
        return project.views > 150;
      default:
        return true;
    }
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Loyihalar</h2>
          <p className="text-gray-600">Jamoa loyihalarini ko'ring va ulashing</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Yangi loyiha</span>
        </button>
      </div>

      {/* Filters */}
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

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map(project => (
          <div key={project.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-3">{project.description}</p>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <span>@{project.author}</span>
                  <span>•</span>
                  <Calendar className="w-4 h-4" />
                  <span>{project.lastUpdate}</span>
                </div>
              </div>
              <span className={`px-2 py-1 text-xs rounded-full ${
                project.status === 'active' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {project.status}
              </span>
            </div>

            <div className="flex flex-wrap gap-1 mb-4">
              {project.tags.map(tag => (
                <span key={tag} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span>{project.language}</span>
                </div>
                <button 
                  onClick={() => handleStar(project.id)}
                  className={`flex items-center space-x-1 transition-colors ${
                    starredProjects.has(project.id) 
                      ? 'text-yellow-600' 
                      : 'text-gray-600 hover:text-yellow-600'
                  }`}
                >
                  <Star className={`w-4 h-4 ${starredProjects.has(project.id) ? 'fill-current' : ''}`} />
                  <span>{project.stars}</span>
                </button>
                <div className="flex items-center space-x-1">
                  <GitBranch className="w-4 h-4" />
                  <span>{project.forks}</span>
                </div>
                <button 
                  onClick={() => handleView(project.id)}
                  className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  <span>{project.views}</span>
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => window.open('#', '_blank')}
                  className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => {
                    handleView(project.id);
                    window.open('#', '_blank');
                  }}
                  className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};