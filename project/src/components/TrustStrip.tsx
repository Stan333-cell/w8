import React, { useState, useEffect, useRef } from 'react';
import { Users, Award, Clock, Star } from 'lucide-react';

const TrustStrip = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    clients: 0,
    projects: 0,
    experience: 0,
    satisfaction: 0
  });
  const sectionRef = useRef<HTMLElement>(null);

  const stats = [
    {
      icon: Users,
      number: 1200,
      suffix: '+',
      title: 'Clienți Mulțumiți',
      description: 'Au ales serviciile noastre premium',
      key: 'clients'
    },
    {
      icon: Award,
      number: 1200,
      suffix: '+',
      title: 'Proiecte Finalizate',
      description: 'Transformări de la zgârieturi la WOW',
      key: 'projects'
    },
    {
      icon: Clock,
      number: 5,
      suffix: '',
      title: 'Ani Experiență',
      description: 'În detailing auto profesional',
      key: 'experience'
    },
    {
      icon: Star,
      number: 100,
      suffix: '%',
      title: 'Satisfacție Clienți',
      description: 'Rating mediu pe Google Reviews',
      key: 'satisfaction'
    }
  ];

  // Intersection Observer to trigger animation when section is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  // Counting animation effect
  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // 2 seconds
    const steps = 60; // 60 steps for smooth animation
    const stepDuration = duration / steps;

    const intervals = stats.map((stat) => {
      const increment = stat.number / steps;
      let currentCount = 0;
      let step = 0;

      return setInterval(() => {
        step++;
        currentCount = Math.min(Math.ceil(increment * step), stat.number);
        
        setCounts(prev => ({
          ...prev,
          [stat.key]: currentCount
        }));

        if (step >= steps) {
          clearInterval(intervals.find(interval => interval === this));
        }
      }, stepDuration);
    });

    return () => {
      intervals.forEach(interval => clearInterval(interval));
    };
  }, [isVisible]);

  return (
    <section 
      ref={sectionRef}
      className="relative py-16 bg-gradient-to-r from-black via-dark-charcoal to-black text-white overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-soft"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-yellow/3 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const currentCount = counts[stat.key as keyof typeof counts];
            
            return (
              <div 
                key={index} 
                className="flex flex-col items-center text-center space-y-4 p-6 rounded-xl bg-medium-charcoal border border-brand-yellow/20 hover:border-brand-yellow/40 hover:bg-light-charcoal transition-all duration-300 shadow-lg group"
              >
                <div className="p-4 bg-brand-yellow/10 rounded-xl border border-brand-yellow/30 group-hover:bg-brand-yellow/20 transition-all duration-300">
                  <Icon size={32} className="text-brand-yellow" />
                </div>
                
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-brand-yellow">
                    {isVisible ? currentCount : 0}{stat.suffix}
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {stat.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/20 to-transparent"></div>
    </section>
  );
};

export default TrustStrip;