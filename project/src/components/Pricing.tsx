import React from 'react';
import { Check, Star, ArrowRight } from 'lucide-react';

const Pricing = () => {
  const tiers = [
    {
      name: 'Bronze',
      price: 99,
      popular: false,
      description: 'Perfect for regular maintenance and basic cleaning',
      features: [
        'Exterior wash with professional shampoo',
        'Interior vacuum & sanitation',
        'Window cleaning inside & out',
        'Tire cleaning & dressing',
        'Basic interior wipe down',
        'Air freshener application'
      ],
      color: 'from-amber-600 to-amber-800',
      borderColor: 'border-amber-500/30',
      hoverBorderColor: 'hover:border-amber-500/60'
    },
    {
      name: 'Gold',
      price: 149,
      popular: true,
      description: 'Most popular choice for comprehensive detailing',
      features: [
        'Everything in Bronze package',
        'Upholstery/leather cleaning & conditioning',
        'Dashboard & plastics hydration',
        'Deep floor mat cleaning',
        'Door jamb cleaning',
        'Paint decontamination',
        'Wheel well cleaning',
        'Chrome & trim polishing'
      ],
      color: 'from-yellow-500 to-yellow-600',
      borderColor: 'border-brand-yellow/50',
      hoverBorderColor: 'hover:border-brand-yellow'
    },
    {
      name: 'Platinum',
      price: 249,
      popular: false,
      description: 'Ultimate protection and showroom finish',
      features: [
        'Everything in Gold package',
        'Solid wax or ceramic protection',
        'Leather & plastic ceramic coating',
        'Engine bay cleaning & dressing',
        'Headlight restoration',
        'Paint correction (minor scratches)',
        'Interior UV protection',
        '3-month protection guarantee'
      ],
      color: 'from-slate-400 to-slate-600',
      borderColor: 'border-slate-400/30',
      hoverBorderColor: 'hover:border-slate-400/60'
    }
  ];

  return (
    <section id="pricing" className="relative py-20 bg-gradient-to-br from-black via-medium-charcoal to-black overflow-hidden">
      {/* Enhanced background effects */}
      <div className="absolute inset-0 bg-gradient-soft"></div>
      <div className="absolute inset-0 bg-pattern-subtle"></div>
      <div className="absolute top-20 left-1/4 w-64 h-64 bg-brand-yellow/4 rounded-full blur-3xl animate-gentle-pulse"></div>
      <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-brand-yellow/3 rounded-full blur-3xl animate-subtle-drift"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Packages & Pricing
          </h2>
          <p className="text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto mb-4">
            Choose the perfect package for your vehicle's needs
          </p>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            All packages include our 100% satisfaction guarantee and professional-grade products
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={`relative group bg-gradient-to-br from-dark-charcoal to-medium-charcoal rounded-3xl shadow-2xl border-2 overflow-hidden transition-all duration-500 hover:shadow-3xl hover:-translate-y-2 ${
                tier.popular 
                  ? 'border-brand-yellow ring-4 ring-brand-yellow/20 scale-105' 
                  : `${tier.borderColor} ${tier.hoverBorderColor}`
              }`}
            >
              {/* Popular badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-30">
                  <div className="bg-gradient-to-r from-brand-yellow to-yellow-400 text-black px-6 py-2 rounded-full text-sm font-bold shadow-lg flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-current" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              {/* Gradient accent */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tier.color}`}></div>
              
              <div className={`p-8 ${tier.popular ? 'pt-12' : 'pt-8'}`}>
                {/* Package name and description */}
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-white mb-3">
                    {tier.name}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    {tier.description}
                  </p>
                  
                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline justify-center">
                      <span className="text-5xl font-bold text-white">
                        ${tier.price}
                      </span>
                      <span className="text-gray-400 ml-2">starting at</span>
                    </div>
                    <p className="text-sm text-gray-400 mt-2">
                      *Price may vary based on vehicle size and condition
                    </p>
                  </div>
                </div>
                
                {/* Features list */}
                <div className="space-y-4 mb-8">
                  {tier.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-0.5">
                        <div className={`w-5 h-5 rounded-full bg-gradient-to-r ${tier.color} flex items-center justify-center`}>
                          <Check size={12} className="text-white" />
                        </div>
                      </div>
                      <span className="text-gray-300 text-sm leading-relaxed">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
                
                {/* CTA Button */}
                <button className={`w-full py-4 font-bold rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 ${
                  tier.popular
                    ? 'bg-brand-yellow text-black hover:bg-yellow-400 hover:shadow-xl shadow-lg'
                    : 'bg-transparent border-2 border-white/20 text-white hover:bg-white hover:text-black hover:shadow-lg'
                }`}>
                  <span>Choose {tier.name}</span>
                  <ArrowRight size={16} />
                </button>
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-yellow/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>
        
        {/* Bottom CTA section */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-dark-charcoal to-medium-charcoal rounded-2xl border border-brand-yellow/20">
          <h3 className="text-2xl font-bold text-white mb-4">
            Need something custom?
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            We offer fleet services, custom packages, and specialized treatments. 
            Contact us for a personalized quote tailored to your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="px-8 py-3 bg-brand-yellow text-black font-bold rounded-xl hover:bg-yellow-400 transition-all duration-200 shadow-lg">
              Get Custom Quote
            </button>
            <button className="px-8 py-3 border-2 border-brand-yellow text-brand-yellow font-bold rounded-xl hover:bg-brand-yellow hover:text-black transition-all duration-200">
              Call for Fleet Pricing
            </button>
          </div>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/20 to-transparent"></div>
    </section>
  );
};

export default Pricing;