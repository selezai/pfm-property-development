'use client';

import { Building2, Users, Award } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 mb-4">
            About <span className="text-[#001f3f]">PFM</span>
          </h2>
          <div className="w-24 h-1 bg-[#001f3f] mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              PFM Property Development is a <strong className="text-[#001f3f]">100% black-owned South African enterprise</strong> committed to providing integrated procurement, supply, maintenance, and construction solutions. Founded in 1998, we bridge the gap between ethical service delivery and community-based economic empowerment.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our operations are built on <strong className="text-[#001f3f]">integrity, accountability, and empowerment</strong>. With our experienced team of specialists, we deliver measurable results on every project while developing local capacity, skills, and sustainable opportunities.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid gap-6">
            <div className="bg-gradient-to-br from-[#bed1f0]/20 to-[#bed1f0]/30 p-6 rounded-xl border border-[#bed1f0]/40 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="bg-[#001f3f] p-3 rounded-lg">
                  <Building2 className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-zinc-900 mb-2">Integrated Solutions</h3>
                  <p className="text-gray-700">
                    Comprehensive procurement, supply, maintenance, and construction services under one roof.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#bed1f0]/20 to-[#bed1f0]/30 p-6 rounded-xl border border-[#bed1f0]/40 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="bg-[#001f3f] p-3 rounded-lg">
                  <Users className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-zinc-900 mb-2">Community Empowerment</h3>
                  <p className="text-gray-700">
                    Developing local capacity, skills, and creating sustainable economic opportunities.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#bed1f0]/20 to-[#bed1f0]/30 p-6 rounded-xl border border-[#bed1f0]/40 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="bg-[#001f3f] p-3 rounded-lg">
                  <Award className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-zinc-900 mb-2">Proven Excellence</h3>
                  <p className="text-gray-700">
                    Over two decades of delivering quality results with integrity and accountability.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
