'use client';

import { Shield, Star, Users, MessageSquare, TrendingUp, Handshake } from 'lucide-react';

export default function Values() {
  const values = [
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Honest and transparent transactions in all our dealings',
      color: 'from-[#001f3f] to-[#001529]',
    },
    {
      icon: Star,
      title: 'Service Excellence',
      description: 'Maintaining the highest quality standards in every project',
      color: 'from-[#001f3f] to-[#001529]',
    },
    {
      icon: Users,
      title: 'Community Empowerment',
      description: 'Prioritizing local labour and supplier development',
      color: 'from-[#001f3f] to-[#001529]',
    },
    {
      icon: MessageSquare,
      title: 'Accountability',
      description: 'Reliable delivery and open communication with stakeholders',
      color: 'from-[#001f3f] to-[#001529]',
    },
    {
      icon: TrendingUp,
      title: 'Growth & Perseverance',
      description: 'Continuous learning, improvement, and resilience',
      color: 'from-[#001f3f] to-[#001529]',
    },
    {
      icon: Handshake,
      title: 'Collaboration',
      description: 'Creating shared opportunities and building partnerships',
      color: 'from-[#001f3f] to-[#001529]',
    },
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 mb-4">
            Our Core <span className="text-[#001f3f]">Values</span>
          </h2>
          <div className="w-24 h-1 bg-[#001f3f] mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 hover:border-[#bed1f0] hover:shadow-xl transition-all duration-300"
              >
                <div className={`bg-gradient-to-br ${value.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-zinc-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
