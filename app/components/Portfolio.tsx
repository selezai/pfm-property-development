'use client';

import Image from 'next/image';
import { useState } from 'react';
import { X } from 'lucide-react';

export default function Portfolio() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const portfolioItems = [
    {
      image: '/images/painting wall.png',
      title: 'Interior Painting',
      description: 'Professional interior painting services for residential and commercial properties',
    },
    {
      image: '/images/roof painting.png',
      title: 'Roof Maintenance',
      description: 'Expert roof painting and maintenance services ensuring long-lasting protection',
    },
    {
      image: '/images/laying pipe.png',
      title: 'Plumbing Infrastructure',
      description: 'Professional plumbing installation and infrastructure development',
    },
    {
      image: '/images/pipes.png',
      title: 'Complex Installations',
      description: 'Specialized plumbing systems and complex pipe installations',
    },
  ];

  return (
    <section id="portfolio" className="py-12 sm:py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 mb-4">
            Our <span className="text-[#001f3f]">Work Portfolio</span>
          </h2>
          <div className="w-24 h-1 bg-[#001f3f] mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Showcasing our expertise across various service areas
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedImage(index)}
            >
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-zinc-900 mb-2 group-hover:text-[#001f3f] transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-[#bed1f0] transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <div className="relative max-w-5xl w-full h-[80vh]">
            <Image
              src={portfolioItems[selectedImage].image}
              alt={portfolioItems[selectedImage].title}
              fill
              className="object-contain"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                {portfolioItems[selectedImage].title}
              </h3>
              <p className="text-gray-300">
                {portfolioItems[selectedImage].description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
