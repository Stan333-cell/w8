import React from 'react';
import { Sparkles, Shield, Droplets, Palette, Car, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Sparkles,
      title: 'AUTO DETAILING',
      description: 'Complete exterior and interior detailing services',
      image: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    },
    {
      icon: Shield,
      title: 'CERAMIC PRO COATING',
      description: 'Professional ceramic coating protection',
      image: 'https://images.pexels.com/photos/3807386/pexels-photo-3807386.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    },
    {
      icon: Droplets,
      title: 'WINDOW TINTING',
      description: 'Premium window tinting services',
      image: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    },
    {
      icon: Palette,
      title: 'PAINT PROTECTION FILM',
      description: 'Clear protective film installation',
      image: 'https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    },
    {
      icon: Car,
      title: 'AUTO WRAPPING',
      description: 'Custom vehicle wrapping and graphics',
      image: 'https://images.pexels.com/photos/1629212/pexels-photo-1629212.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    },
    {
      icon: Zap,
      title: 'POWDER COATING',
      description: 'Wheel and parts powder coating',
      image: 'https://images.pexels.com/photos/1554597/pexels-photo-1554597.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
    }
  ];

  return (
    <section id="services" className="relative py-20 bg-gradient-to-b from-black via-dark-charcoal to-black overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-soft"></div>
      <div className="absolute top-20 right-10 w-64 h-64 bg-brand-yellow/4 rounded-full blur-3xl animate-gentle-pulse"></div>
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-brand-yellow/6 rounded-full blur-2xl animate-subtle-drift"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Professional car detailing services designed to keep your vehicle looking its absolute best
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-500 hover:shadow-3xl hover:-translate-y-2 cursor-pointer h-64 lg:h-80"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/70 group-hover:from-black/70 group-hover:via-black/50 group-hover:to-black/80 transition-all duration-500"></div>
                  {/* Brand color overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-yellow/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-between p-6 lg:p-8">
                  {/* Icon */}
                  <div className="flex justify-start">
                    <div className="p-3 bg-black/50 backdrop-blur-sm rounded-xl border border-brand-yellow/30 group-hover:bg-brand-yellow/20 group-hover:border-brand-yellow/60 transition-all duration-300">
                      <Icon size={24} className="text-brand-yellow" />
                    </div>
                  </div>

                  {/* Title and Description */}
                  <div className="space-y-3">
                    <h3 className="text-2xl lg:text-3xl font-bold text-white leading-tight tracking-wide">
                      {service.title}
                    </h3>
                    <p className="text-gray-200 text-sm lg:text-base leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                      {service.description}
                    </p>
                    
                    {/* Learn More Button */}
                    <div className="pt-2">
                      <div className="inline-flex items-center space-x-2 text-brand-yellow font-semibold text-sm lg:text-base group-hover:text-yellow-300 transition-colors duration-300">
                        <span>Learn More</span>
                        <div className="w-6 h-0.5 bg-brand-yellow group-hover:w-8 group-hover:bg-yellow-300 transition-all duration-300"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-brand-yellow/50 rounded-2xl transition-all duration-300"></div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="px-8 py-4 bg-brand-yellow text-black font-bold rounded-xl hover:bg-yellow-400 transition-all duration-200 shadow-lg hover:shadow-xl">
              View All Services
            </button>
            <button className="px-8 py-4 border-2 border-brand-yellow text-brand-yellow font-bold rounded-xl hover:bg-brand-yellow hover:text-black transition-all duration-200">
              Get Custom Quote
            </button>
          </div>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/20 to-transparent"></div>
    </section>
  );
};

export default Services;