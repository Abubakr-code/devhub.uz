import React from 'react';
import { ArrowRight, Users, Code, Briefcase, MessageCircle } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-purple-50 to-green-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent">
              DevHub.Uz
            </span>
            <br />
            <span className="text-gray-900 text-3xl md:text-4xl">
              Yoshlar uchun TechnoPlatforma
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto">
            O'zbekistonlik yosh dasturchilar, dizaynerlar, AI mutaxassislari va freelancerni 
            bir joyga to'playdigan platforma
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button
              onClick={onGetStarted}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 flex items-center gap-2"
            >
              Boshlash <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-all">
              Batafsil ma'lumot
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">500+</div>
              <div className="text-gray-600">Faol foydalanuvchi</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Code className="w-8 h-8 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">200+</div>
              <div className="text-gray-600">Loyihalar</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Briefcase className="w-8 h-8 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">150+</div>
              <div className="text-gray-600">Ish imkoniyatlari</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <MessageCircle className="w-8 h-8 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">1000+</div>
              <div className="text-gray-600">Muhokamalar</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};