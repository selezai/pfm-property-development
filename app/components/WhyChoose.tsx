'use client';

import { Check } from 'lucide-react';

export default function WhyChoose() {
  const features = [
    '100% Black-Owned & BBBEE Compliant',
    'Established Since 1996',
    'Integrated Business Model',
    'Community Empowerment Focus',
    'Proven Track Record',
    'Transparent & Ethical Operations',
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 mb-4">
            Why Choose <span className="text-[#001f3f]">PFM</span>
          </h2>
          <div className="w-24 h-1 bg-[#001f3f] mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted partner in property development and construction excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-start gap-4 bg-gradient-to-br from-[#bed1f0]/20 to-[#bed1f0]/30 p-6 rounded-xl border border-[#bed1f0]/40 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-[#001f3f] rounded-full p-1 flex-shrink-0 mt-1">
                <Check className="text-white" size={20} />
              </div>
              <p className="text-lg font-semibold text-zinc-900">{feature}</p>
            </div>
          ))}
        </div>

        {/* Additional Info Box */}
        <div className="mt-12 bg-gradient-to-r from-[#001f3f] to-[#001529] rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Start Your Project?
          </h3>
          <p className="text-lg mb-6 opacity-90">
            Let's discuss how we can bring your vision to life with our expertise and commitment to excellence.
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-[#001f3f] px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            Contact Us Today
          </a>
        </div>
      </div>
    </section>
  );
}
