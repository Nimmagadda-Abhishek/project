import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-blue-200 to-teal-200 rounded-full opacity-50 animate-bounce" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-40 left-1/4 w-20 h-20 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-full opacity-40 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20 flex flex-col justify-center items-center text-center min-h-screen">
        <div className="mb-8 animate-fade-in-up">
          <Sparkles className="w-16 h-16 mx-auto mb-6 text-purple-500 animate-pulse" />
        </div>
        
        <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent animate-fade-in-up" style={{animationDelay: '0.2s'}}>
          Asian Digital World
          <br />
          <span className="text-5xl md:text-6xl">Experiences</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-3xl leading-relaxed animate-fade-in-up" style={{animationDelay: '0.4s'}}>
          Full-stack development, AI/ML solutions, digital marketing, and professional training programs. 
          We transform businesses and empower the next generation of tech professionals.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
          <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 hover:scale-105">
            Start Your Project
          </button>
          <button className="px-8 py-4 border-2 border-purple-300 text-purple-600 font-semibold rounded-full hover:bg-purple-50 transition-all duration-300 hover:border-purple-400">
            View Our Work
          </button>
        </div>
        
        <div className="absolute bottom-10 animate-bounce">
          <ArrowDown className="w-8 h-8 text-purple-400" />
        </div>
      </div>
    </section>
  );
};

export default Hero;