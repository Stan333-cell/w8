import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop" 
          alt="Car detailing process"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/70 to-black/90"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50"></div>
        
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-brand-yellow/8 rounded-full blur-xl animate-gentle-pulse"></div>
        <div className="absolute bottom-32 right-20 w-48 h-48 bg-brand-yellow/4 rounded-full blur-2xl animate-subtle-drift"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-brand-yellow/6 rounded-full blur-lg animate-float"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
        <div className="lg:flex lg:items-center lg:justify-between">
          <div className="lg:w-1/2 space-y-8">
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
              Showroom Shine
              <span className="block text-brand-yellow">At Your Doorstep.</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-gray-200 max-w-2xl">
              Premium detailing, coatings, and protection for your vehicle. 
              Mobile or in-shop — book in under 60 seconds.
            </p>

            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a
                href="#booking"
                className="w-full sm:w-auto px-8 py-4 bg-brand-yellow text-black text-lg font-bold rounded-xl hover:bg-yellow-400 hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Book Now</span>
                <ArrowRight size={20} />
              </a>
              
              <a
                href="#pricing"
                className="w-full sm:w-auto px-8 py-4 border-2 border-brand-yellow text-brand-yellow text-lg font-bold rounded-xl hover:bg-brand-yellow hover:text-black transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>See Packages</span>
                <Play size={16} />
              </a>
            </div>

            <div className="flex items-center justify-center lg:justify-start space-x-2 text-white">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-brand-yellow text-lg">⭐</span>
                ))}
              </div>
              <span className="text-sm">
                Trusted by 500+ local drivers • Fully insured.
              </span>
            </div>
          </div>

          <div className="lg:w-1/2 mt-12 lg:mt-0 flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 bg-brand-yellow rounded-full opacity-10 animate-pulse"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-dark-charcoal/80 backdrop-blur-sm rounded-2xl p-8 border border-brand-yellow/30">
                  <div className="text-center text-white space-y-4">
                    <div className="text-4xl font-bold text-brand-yellow">60s</div>
                    <div className="text-lg">Average Booking Time</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-brand-yellow/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-brand-yellow rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/30 to-transparent"></div>
    </section>
  );
};

export default Hero;