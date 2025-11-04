'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 pt-20"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231e3a5f' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 md:py-32 text-center">
        <div className="space-y-4 sm:space-y-6 md:space-y-8">
          {/* Logo */}
          <div className="flex justify-center">
            <Image
              src="/images/logo3.png"
              alt="PFM Property Development (Pty) Ltd"
              width={800}
              height={120}
              className="w-full max-w-4xl h-auto"
              priority
            />
          </div>

          {/* Tagline */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto px-4">
            Empowering Communities Through Quality Supply and Service
          </p>

          {/* Est. Badge */}
          <div className="inline-block">
            <div className="bg-[#bed1f0]/10 border border-[#bed1f0]/30 rounded-full px-6 py-2">
              <p className="text-[#bed1f0] font-semibold">Established 1998</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 sm:pt-6 md:pt-8">
            <a
              href="#contact"
              className="group bg-[#001f3f] hover:bg-[#001529] text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-[#001f3f]/50"
            >
              Get a Quote
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a
              href="#services"
              className="border-2 border-[#bed1f0] text-[#bed1f0] hover:bg-[#001f3f] hover:text-white px-8 py-4 rounded-full font-semibold transition-all duration-300"
            >
              Our Services
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 pt-8 sm:pt-12 md:pt-16 max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <p className="text-4xl font-bold text-[#bed1f0]">20+</p>
              <p className="text-gray-300 mt-2">Years of Excellence</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <p className="text-4xl font-bold text-[#bed1f0]">100%</p>
              <p className="text-gray-300 mt-2">Black-Owned</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <p className="text-4xl font-bold text-[#bed1f0]">BBBEE</p>
              <p className="text-gray-300 mt-2">Compliant</p>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
