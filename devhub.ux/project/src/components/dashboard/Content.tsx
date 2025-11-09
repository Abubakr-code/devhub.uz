import React, { useState } from 'react';
import { Plus, BookOpen, Eye, Heart, MessageCircle, Calendar, Search } from 'lucide-react';

export const Content: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Barchasi' },
    { id: 'tutorial', label: 'Darslar' },
    { id: 'article', label: 'Maqolalar' },
    { id: 'guide', label: 'Qo\'llanmalar' },
    { id: 'news', label: 'Yangiliklar' },
  ];

  const articles = [
    {
      id: 1,
      title: 'React Hook\'larni to\'g\'ri ishlatish yo\'llari',
      excerpt: 'useState, useEffect va boshqa hook\'larni professional darajada ishlatish uchun qo\'llanma...',
      author: 'Ali Valiyev',
      category: 'tutorial',
      readTime: '8 daqiqa',
      views: 245,
      likes: 32,
      comments: 12,
      publishedAt: '2 kun oldin',
      tags: ['react', 'hooks', 'javascript', 'frontend'],
      featured: true
    },
    {
      id: 2,
      title: 'Python Django bilan API yaratish',
      excerpt: 'Django REST Framework ishlatib, professional API yaratish bo\'yicha batafsil qo\'llanma...',
      author: 'Malika Karimova',
      category: 'guide',
      readTime: '12 daqiqa',
      views: 189,
      likes: 28,
      comments: 8,
      publishedAt: '5 kun oldin',
      tags: ['python', 'django', 'api', 'backend'],
      featured: false
    },
    {
      id: 3,
      title: 'AI va Machine Learning O\'zbekistonda',
      excerpt: 'O\'zbekistonda AI sohasining rivojlanishi va kelajak istiqbollari haqida tahlil...',
      author: 'Bobur Rahimov',
      category: 'article',
      readTime: '6 daqiqa',
      views: 156,
      likes: 45,
      comments: 18,
      publishedAt: '1 hafta oldin',
      tags: ['ai', 'machine-learning', 'uzbekistan', 'future'],
      featured: true
    },
    {
      id: 4,
      title: 'Tailwind CSS: Utility-first CSS framework',
      excerpt: 'Tailwind CSS nima va nima uchun uni ishlatishni o\'rganish kerak? Praktik misollar bilan...',
      author: 'Shahzod Tursunov',
      category: 'tutorial',
      readTime: '10 daqiqa',
      views: 134,
      likes: 22,
      comments: 6,
      publishedAt: '3 kun oldin',
      tags: ['css', 'tailwind', 'frontend', 'design'],
      featured: false
    }
  ];

  const filteredArticles = articles.filter(article => 
    selectedCategory === 'all' || article.category === selectedCategory
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Kontent</h2>
          <p className="text-gray-600">O'zbek tilida dasturlash maqolalari va darslar</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Yangi maqola</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Maqolalar ichida qidirish..."
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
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
            {category.label}
          </button>
        ))}
      </div>

      {/* Featured Articles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredArticles.filter(article => article.featured).map(article => (
          <div key={article.id} className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
            <div className="flex items-center space-x-2 mb-3">
              <span className="px-2 py-1 bg-blue-600 text-white text-xs rounded-full">Featured</span>
              <span className="px-2 py-1 bg-white text-blue-600 text-xs rounded-full">
                {categories.find(c => c.id === article.category)?.label}
              </span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{article.title}</h3>
            <p className="text-gray-600 mb-4">{article.excerpt}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span>@{article.author}</span>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>{article.publishedAt}</span>
                </div>
                <span>{article.readTime}</span>
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                O'qish
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* All Articles */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-900">Barcha maqolalar</h3>
        {filteredArticles.map(article => (
          <div key={article.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    {categories.find(c => c.id === article.category)?.label}
                  </span>
                  <span className="text-sm text-gray-500">{article.readTime}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{article.title}</h3>
                <p className="text-gray-600 mb-3">{article.excerpt}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>@{article.author}</span>
                  <span>•</span>
                  <span>{article.publishedAt}</span>
                </div>
              </div>
              <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                O'qish
              </button>
            </div>
            
            <div className="flex flex-wrap gap-1 mb-4">
              {article.tags.map(tag => (
                <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Eye className="w-4 h-4" />
                <span>{article.views}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Heart className="w-4 h-4" />
                <span>{article.likes}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MessageCircle className="w-4 h-4" />
                <span>{article.comments}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};