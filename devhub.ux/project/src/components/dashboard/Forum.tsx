import React, { useState } from 'react';
import { Plus, MessageCircle, Heart, Share2, User, Search, Filter, ThumbsUp, Eye } from 'lucide-react';

export const Forum: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const categories = [
    { id: 'all', label: 'Barchasi', count: 245 },
    { id: 'react', label: 'React', count: 89 },
    { id: 'python', label: 'Python', count: 67 },
    { id: 'javascript', label: 'JavaScript', count: 54 },
    { id: 'ai', label: 'AI/ML', count: 35 },
  ];

  const [posts, setPosts] = useState([
    {
      id: 1,
      title: 'React Hook\'lari haqida savolim bor',
      content: 'useState va useEffect hook\'larini qanday to\'g\'ri ishlatish kerak? Ayniqsa dependency array bilan...',
      author: 'Ali Valiyev',
      category: 'react',
      replies: 12,
      likes: 25,
      time: '2 soat oldin',
      tags: ['react', 'hooks', 'javascript'],
      views: 156
    },
    {
      id: 2,
      title: 'Python Django loyihasi deploy qilish',
      content: 'Django loyihamni Heroku\'ga deploy qilmoqchiman, lekin xatolik chiqyapti. Kimdir yordam bera olasizmi?',
      author: 'Malika Karimova',
      category: 'python',
      replies: 8,
      likes: 15,
      time: '4 soat oldin',
      tags: ['python', 'django', 'deployment'],
      views: 89
    },
    {
      id: 3,
      title: 'AI model training uchun dataset tayyorlash',
      content: 'Computer vision loyiham uchun dataset tayyorlash kerak. Qanday tool\'lar ishlatishni tavsiya qilasiz?',
      author: 'Bobur Rahimov',
      category: 'ai',
      replies: 20,
      likes: 42,
      time: '1 kun oldin',
      tags: ['ai', 'dataset', 'computer-vision'],
      views: 234
    }
  ]);

  const handleLike = (postId: number) => {
    const newLikedPosts = new Set(likedPosts);
    if (likedPosts.has(postId)) {
      newLikedPosts.delete(postId);
      setPosts(prev => prev.map(post => 
        post.id === postId ? { ...post, likes: post.likes - 1 } : post
      ));
    } else {
      newLikedPosts.add(postId);
      setPosts(prev => prev.map(post => 
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      ));
    }
    setLikedPosts(newLikedPosts);
  };

  const filteredPosts = posts.filter(post => 
    (selectedCategory === 'all' || post.category === selectedCategory) &&
    (searchQuery === '' || post.title.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Forum</h2>
          <p className="text-gray-600">Savollar bering, bilimlaringizni ulashing</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Yangi post</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Postlar ichida qidirish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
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

      {/* Posts */}
      <div className="space-y-4">
        {filteredPosts.map(post => (
          <div key={post.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{post.author}</h3>
                  <p className="text-sm text-gray-500">{post.time}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1">
                {post.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
            
            <h2 className="text-xl font-semibold text-gray-900 mb-2">{post.title}</h2>
            <p className="text-gray-600 mb-4">{post.content}</p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => handleLike(post.id)}
                  className={`flex items-center space-x-2 transition-colors ${
                    likedPosts.has(post.id) 
                      ? 'text-red-600' 
                      : 'text-gray-600 hover:text-red-600'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                  <span className="text-sm">{post.likes}</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">{post.replies}</span>
                </button>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Eye className="w-4 h-4" />
                  <span className="text-sm">{post.views}</span>
                </div>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors">
                  <Share2 className="w-4 h-4" />
                  <span className="text-sm">Ulashish</span>
                </button>
              </div>
              <button 
                onClick={() => {
                  setPosts(prev => prev.map(p => 
                    p.id === post.id ? { ...p, views: p.views + 1 } : p
                  ));
                }}
                className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                To'liq o'qish
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};