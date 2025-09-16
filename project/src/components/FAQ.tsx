import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([0]);

  const faqs = [
    {
      question: 'How long does a detail take?',
      answer: 'Typically 2–5 hours depending on the package and vehicle size. Bronze packages usually take 2-3 hours, Gold packages 3-4 hours, and our Platinum service can take 4-5 hours for the most thorough results.'
    },
    {
      question: 'What products do you use?',
      answer: 'We use eco-friendly, professional-grade detailing products from trusted brands like Chemical Guys, Meguiar\'s, and Adam\'s. All products are safe for your vehicle\'s surfaces and environmentally responsible.'
    },
    {
      question: 'Do you guarantee your work?',
      answer: 'Absolutely! We offer a 100% satisfaction guarantee. If you\'re not completely happy with our service, we\'ll come back within 48 hours to make it right at no additional charge.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, cash, and digital payments including Apple Pay and Google Pay. Payment is due upon completion of service.'
    }
  ];

  const toggleItem = (index: number) => {
    setOpenItems(prevOpen => 
      prevOpen.includes(index)
        ? prevOpen.filter(item => item !== index)
        : [...prevOpen, index]
    );
  };

  return (
    <section id="faq" className="relative py-20 bg-gradient-to-br from-black via-dark-charcoal to-black overflow-hidden">
      {/* Subtle animated background */}
      <div className="absolute inset-0 bg-gradient-soft -z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-brand-yellow/3 via-transparent to-brand-yellow/4 -z-10"></div>
      <div className="absolute top-20 right-1/4 w-48 h-48 bg-brand-yellow/5 rounded-full blur-2xl animate-gentle-pulse -z-10"></div>
      <div className="absolute bottom-20 left-1/4 w-56 h-56 bg-brand-yellow/3 rounded-full blur-3xl animate-subtle-drift -z-10"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-300">
            Everything you need to know about our car detailing services
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-medium-charcoal rounded-xl shadow-2xl border border-brand-yellow/20 overflow-hidden hover:border-brand-yellow/40 transition-all duration-300"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-light-charcoal transition-colors duration-200"
              >
                <h3 className="text-lg font-bold text-white pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openItems.includes(index) ? (
                    <Minus size={20} className="text-brand-yellow" />
                  ) : (
                    <Plus size={20} className="text-brand-yellow" />
                  )}
                </div>
              </button>
              
              <div className={`transition-all duration-300 ease-in-out ${
                openItems.includes(index) 
                  ? 'max-h-96 opacity-100' 
                  : 'max-h-0 opacity-0'
              }`}>
                <div className="px-6 pb-6">
                  <div className="border-t border-brand-yellow/20 pt-4">
                    <p className="text-gray-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-300 mb-6">
            Still have questions? We're here to help!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="tel:+1234567890"
              className="px-6 py-3 bg-brand-yellow text-black font-bold rounded-xl hover:bg-yellow-400 transition-all duration-200 shadow-lg"
            >
              Call Us Now
            </a>
            <a
              href="mailto:info@warehousedetailing.com"
              className="px-6 py-3 border-2 border-brand-yellow text-brand-yellow font-bold rounded-xl hover:bg-brand-yellow hover:text-black transition-colors duration-200"
            >
              Send Email
            </a>
          </div>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/20 to-transparent"></div>
    </section>
  );
};

export default FAQ;