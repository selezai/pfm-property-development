'use client';

import { 
  Wrench, 
  ClipboardList, 
  PaintBucket, 
  Hammer, 
  Droplets, 
  Package, 
  HardHat, 
  Building 
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Wrench,
      title: 'Facilities Maintenance',
      description: 'Comprehensive upkeep of buildings and infrastructure',
      color: 'from-[#001f3f] to-[#001529]',
    },
    {
      icon: ClipboardList,
      title: 'Project Management',
      description: 'End-to-end planning, execution, and monitoring',
      color: 'from-[#001f3f] to-[#001529]',
    },
    {
      icon: PaintBucket,
      title: 'Renovations & Maintenance',
      description: 'Refurbishment and repairs for all structures',
      color: 'from-[#001f3f] to-[#001529]',
    },
    {
      icon: Hammer,
      title: 'Carpentry',
      description: 'Custom woodwork and installation',
      color: 'from-[#001f3f] to-[#001529]',
    },
    {
      icon: Droplets,
      title: 'Waterproofing & Ceilings',
      description: 'Structural protection and ceiling installations',
      color: 'from-[#001f3f] to-[#001529]',
    },
    {
      icon: Package,
      title: 'Import & Distribution',
      description: 'Construction materials and equipment procurement',
      color: 'from-[#001f3f] to-[#001529]',
    },
    {
      icon: HardHat,
      title: 'Construction',
      description: 'Small to medium-scale building projects',
      color: 'from-[#001f3f] to-[#001529]',
    },
    {
      icon: Building,
      title: 'Property Development',
      description: 'Real estate acquisition and development',
      color: 'from-[#001f3f] to-[#001529]',
    },
  ];

  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 mb-4">
            Our Comprehensive <span className="text-[#001f3f]">Services</span>
          </h2>
          <div className="w-24 h-1 bg-[#001f3f] mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Delivering excellence across all aspects of property development and construction
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className={`bg-gradient-to-br ${service.color} w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="font-bold text-xl text-zinc-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
