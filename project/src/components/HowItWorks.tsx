import React from 'react';
import { Calendar, MapPin, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: Calendar,
      number: '01',
      title: 'Choose package & book online',
      description: 'Select your perfect package and book your appointment in under 60 seconds through our easy online system.',
      color: 'bg-blue-500'
    },
    {
      icon: MapPin,
      number: '02',
      title: 'We arrive or you drop off',
      description: 'Choose mobile service at your location or visit our professional shop - whatever works best for your schedule.',
      color: 'bg-purple-500'
    },
    {
      icon: CheckCircle,
      number: '03',
      title: 'Drive away happy with a guarantee',
      description: 'Enjoy your freshly detailed vehicle with our satisfaction guarantee and ongoing customer support.',
      color: 'bg-green-500'
    }
  ];

  return (
    <section id="how-it-works" className="relative py-20 bg-gradient-to-r from-black via-dark-charcoal to-black overflow-hidden">
      {/* Flowing background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-yellow/4 via-transparent to-brand-yellow/2"></div>
      <div className="absolute top-1/3 right-20 w-44 h-44 bg-brand-yellow/6 rounded-full blur-2xl animate-gentle-pulse"></div>
      <div className="absolute bottom-1/3 left-20 w-36 h-36 bg-brand-yellow/8 rounded-full blur-xl animate-subtle-drift"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            How It Works
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Getting your car detailed has never been easier. Our streamlined process gets you back on the road with a showroom-quality shine.
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative text-center">
                  {/* Step Circle */}
                  <div className="relative mx-auto mb-8">
                    <div className="w-24 h-24 bg-medium-charcoal rounded-full shadow-2xl flex items-center justify-center mx-auto border-4 border-brand-yellow/30 relative z-10">
                      <Icon size={32} className="text-brand-yellow" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand-yellow text-black rounded-full flex items-center justify-center text-sm font-bold">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Mobile Connection */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center mt-8">
                      <div className="w-1 h-12 bg-medium-charcoal"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-16">
          <a
            href="#booking"
            className="inline-flex items-center space-x-3 px-8 py-4 bg-brand-yellow text-black text-lg font-bold rounded-xl hover:bg-yellow-400 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
          >
            <span>Start Your Booking</span>
            <Calendar size={20} />
          </a>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/20 to-transparent"></div>
    </section>
  );
};

export default HowItWorks;