import React from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';

interface HeroProps {
  eventData: {
    title: string;
    date: string;
    time: string;
    location: string;
    description: string;
  };
}

const Hero: React.FC<HeroProps> = ({ eventData }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-sage-600 via-sage-500 to-sage-700 overflow-hidden pt-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-sage-200 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-sage-300 rounded-full blur-3xl"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-white/20 rounded-full animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="mb-12 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-light text-white mb-6 leading-tight">
            Find Your
            <span className="block text-sage-100 font-extralight">Inner Peace</span>
          </h1>
          <p className="text-xl md:text-2xl text-sage-100 font-light max-w-2xl mx-auto leading-relaxed">
            Join us for guided meditation sessions designed to bring tranquility and mindfulness into your daily life
          </p>
        </div>
        
        {/* Event Info Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sage-100 max-w-2xl mx-auto mb-12 hover:shadow-xl transition-shadow duration-300">
          <h2 className="text-2xl md:text-3xl text-sage-800 mb-6 font-light">{eventData.title}</h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="flex items-center justify-center md:justify-start text-sage-600">
              <Calendar className="w-5 h-5 mr-3 text-sage-500" />
              <span className="font-medium">{eventData.date}</span>
            </div>
            <div className="flex items-center justify-center md:justify-start text-sage-600">
              <Clock className="w-5 h-5 mr-3 text-sage-500" />
              <span className="font-medium">{eventData.time}</span>
            </div>
            <div className="flex items-center justify-center md:justify-start text-sage-600">
              <MapPin className="w-5 h-5 mr-3 text-sage-500" />
              <span className="font-medium">{eventData.location}</span>
            </div>
          </div>
          
          <p className="text-sage-700 leading-relaxed">{eventData.description}</p>
        </div>

        <a 
          href="#register" 
          className="inline-flex items-center px-8 py-4 bg-white text-sage-700 rounded-full text-lg font-medium hover:bg-sage-50 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Reserve Your Spot
        </a>
      </div>
    </section>
  );
};

export default Hero;