'use client';

import { Eye, Target } from 'lucide-react';

export default function VisionMission() {
  return (
    <section id="vision" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-zinc-900 to-zinc-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Our Vision & <span className="text-[#bed1f0]">Mission</span>
          </h2>
          <div className="w-24 h-1 bg-[#bed1f0] mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Vision */}
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-[#bed1f0]/50 transition-all duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-[#001f3f] p-4 rounded-xl">
                <Eye size={32} />
              </div>
              <h3 className="text-3xl font-bold">Vision</h3>
            </div>
            <p className="text-lg text-gray-300 leading-relaxed">
              To become a leading, trusted, and transformative black-owned property development company in South Africa — recognized for excellence in supply, service delivery, and sustainable community impact.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-[#bed1f0]/50 transition-all duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-[#001f3f] p-4 rounded-xl">
                <Target size={32} />
              </div>
              <h3 className="text-3xl font-bold">Mission</h3>
            </div>
            <p className="text-lg text-gray-300 leading-relaxed">
              To transform a journey of perseverance into purposeful action — delivering transparent, ethical, and impactful procurement, construction, and property solutions that drive inclusive growth and lasting value.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
