import React from 'react';
import { 
  MessageSquare, 
  FolderOpen, 
  BookOpen, 
  MessageCircle, 
  User, 
  Briefcase, 
  Palette,
  ArrowRight
} from 'lucide-react';

const features = [
  {
    icon: MessageSquare,
    title: 'Forum/Community',
    description: 'Har kim post qiladi, savol beradi, javob yozadi (StackOverflowga o\'xshash)',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100'
  },
  {
    icon: FolderOpen,
    title: 'Loyiha devboard',
    description: 'Odamlar o\'z loyihalarini joylaydi (github link, demolar)',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100'
  },
  {
    icon: BookOpen,
    title: 'Dasturlash kontentlari',
    description: 'O\'zbek tilida maqolalar, darslar (markdown editor bilan)',
    color: 'text-green-600',
    bgColor: 'bg-green-100'
  },
  {
    icon: MessageCircle,
    title: 'Chat & Feedback',
    description: 'Real vaqtda yozish (xabarlar, tag qilish, DM)',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100'
  },
  {
    icon: User,
    title: 'Portfolio Builder',
    description: 'Har bir foydalanuvchi o\'z loyihasini profiliga joylaydi',
    color: 'text-pink-600',
    bgColor: 'bg-pink-100'
  },
  {
    icon: Briefcase,
    title: 'Freelance Board',
    description: 'Ish qidiruvchilar va ish beruvchilar uchun e\'lonlar',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-100'
  },
  {
    icon: Palette,
    title: 'Dizayn kutubxonasi',
    description: 'UI/UX kitlar, Figma resurslar, Open Source dizaynlar',
    color: 'text-teal-600',
    bgColor: 'bg-teal-100'
  }
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Platforma imkoniyatlari
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Fikr almashish, loyihalar qilish, kod ulashish, AI yordam, freelance ishlarga ulanadigan yagona joy
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all duration-300 hover:transform hover:-translate-y-1"
            >
              <div className={`inline-flex p-3 rounded-lg ${feature.bgColor} mb-4`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {feature.description}
              </p>
              <div className="flex items-center text-sm font-medium text-blue-600 group-hover:text-blue-700">
                Batafsil
                <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};