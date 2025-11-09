import React, { useState } from 'react';
import { Plus, Download, Heart, Eye, Search, Filter, Figma, Palette } from 'lucide-react';

export const DesignLibrary: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = [
    { id: 'all', label: 'Barchasi', count: 45 },
    { id: 'ui-kits', label: 'UI Kits', count: 12 },
    { id: 'icons', label: 'Icons', count: 8 },
    { id: 'templates', label: 'Templates', count: 15 },
    { id: 'components', label: 'Components', count: 10 },
  ];

  const designItems = [
    {
      id: 1,
      title: 'Modern Dashboard UI Kit',
      description: 'To\'liq admin dashboard uchun zamonaviy UI kit. 50+ component va dark mode qo\'llab-quvvatlash.',
      author: 'Ali Valiyev',
      category: 'ui-kits',
      downloads: 234,
      likes: 45,
      views: 1200,
      price: 'Free',
      tags: ['Dashboard', 'Admin', 'Modern', 'Dark Mode'],
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
      figmaLink: '#',
      uploadDate: '2 kun oldin'
    },
    {
      id: 2,
      title: 'E-commerce Mobile App UI',
      description: 'Mobile e-commerce app uchun to\'liq UI/UX dizayn. User-friendly va zamonaviy dizayn.',
      author: 'Malika Karimova',
      category: 'templates',
      downloads: 189,
      likes: 67,
      views: 890,
      price: '$15',
      tags: ['Mobile', 'E-commerce', 'Shopping', 'UI/UX'],
      image: 'https://images.pexels.com/photos/267389/pexels-photo-267389.jpeg?auto=compress&cs=tinysrgb&w=400',
      figmaLink: '#',
      uploadDate: '5 kun oldin'
    },
    {
      id: 3,
      title: 'Minimalist Icon Set',
      description: '100+ minimalist icon to\'plami. SVG formatida va har xil o\'lchamlarda.',
      author: 'Bobur Rahimov',
      category: 'icons',
      downloads: 456,
      likes: 89,
      views: 2100,
      price: 'Free',
      tags: ['Icons', 'Minimalist', 'SVG', 'Vector'],
      image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=400',
      figmaLink: '#',
      uploadDate: '1 hafta oldin'
    },
    {
      id: 4,
      title: 'Blog Website Template',
      description: 'Zamonaviy blog website template. Responsive va SEO optimized.',
      author: 'Shahzod Tursunov',
      category: 'templates',
      downloads: 167,
      likes: 34,
      views: 780,
      price: '$25',
      tags: ['Blog', 'Website', 'Responsive', 'SEO'],
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=400',
      figmaLink: '#',
      uploadDate: '3 kun oldin'
    },
    {
      id: 5,
      title: 'Form Components Library',
      description: 'Har xil form componentlari to\'plami. Input, select, checkbox va boshqalar.',
      author: 'Nigora Alieva',
      category: 'components',
      downloads: 298,
      likes: 52,
      views: 1340,
      price: 'Free',
      tags: ['Forms', 'Components', 'Input', 'UI'],
      image: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=400',
      figmaLink: '#',
      uploadDate: '4 kun oldin'
    },
    {
      id: 6,
      title: 'Landing Page UI Kit',
      description: 'Startup va mahsulot landing page uchun to\'liq UI kit. CTA va hero sectionlar bilan.',
      author: 'Temur Karimov',
      category: 'ui-kits',
      downloads: 345,
      likes: 78,
      views: 1560,
      price: '$20',
      tags: ['Landing Page', 'Startup', 'CTA', 'Hero'],
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
      figmaLink: '#',
      uploadDate: '6 kun oldin'
    }
  ];

  const filteredItems = designItems.filter(item => 
    selectedCategory === 'all' || item.category === selectedCategory
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dizayn kutubxonasi</h2>
          <p className="text-gray-600">UI/UX kitlar, resurslar va open source dizaynlar</p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'grid'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
              <div className="bg-current rounded-sm"></div>
              <div className="bg-current rounded-sm"></div>
              <div className="bg-current rounded-sm"></div>
              <div className="bg-current rounded-sm"></div>
            </div>
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'list'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <div className="w-4 h-4 flex flex-col gap-0.5">
              <div className="bg-current h-0.5 rounded-sm"></div>
              <div className="bg-current h-0.5 rounded-sm"></div>
              <div className="bg-current h-0.5 rounded-sm"></div>
              <div className="bg-current h-0.5 rounded-sm"></div>
            </div>
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Yuklash</span>
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Dizayn resurslar ichida qidirish..."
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
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === category.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category.label} ({category.count})
          </button>
        ))}
      </div>

      {/* Design Items */}
      <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
        {filteredItems.map(item => (
          <div key={item.id} className={`bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow ${
            viewMode === 'list' ? 'p-4 flex items-center space-x-4' : 'overflow-hidden'
          }`}>
            {viewMode === 'grid' ? (
              <>
                <div className="relative">
                  <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                  <div className="absolute top-3 right-3 flex space-x-2">
                    <button className="p-2 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow">
                      <Heart className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow">
                      <Eye className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                  {item.price === 'Free' ? (
                    <div className="absolute top-3 left-3 px-2 py-1 bg-green-600 text-white text-xs rounded-full">
                      Free
                    </div>
                  ) : (
                    <div className="absolute top-3 left-3 px-2 py-1 bg-blue-600 text-white text-xs rounded-full">
                      {item.price}
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {item.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <span>@{item.author}</span>
                    <span>{item.uploadDate}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Download className="w-4 h-4" />
                        <span>{item.downloads}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Heart className="w-4 h-4" />
                        <span>{item.likes}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="w-4 h-4" />
                        <span>{item.views}</span>
                      </div>
                    </div>
                    <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100">
                      <Figma className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-lg" />
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.description}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className="text-sm text-gray-500">@{item.author}</span>
                        <span className="text-sm text-gray-500">•</span>
                        <span className="text-sm text-gray-500">{item.uploadDate}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Download className="w-4 h-4" />
                          <span>{item.downloads}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4" />
                          <span>{item.likes}</span>
                        </div>
                      </div>
                      <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100">
                        <Figma className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};