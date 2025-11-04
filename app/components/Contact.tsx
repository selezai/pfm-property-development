'use client';

import { Phone, Mail, MapPin } from 'lucide-react';

export default function Contact() {

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 mb-4">
            Get In <span className="text-[#001f3f]">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-[#001f3f] mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to start your project? Contact us today for a consultation
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[#001f3f] p-3 rounded-lg flex-shrink-0">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-zinc-900 mb-1">Phone</p>
                    <a href="tel:0814864514" className="text-gray-600 hover:text-[#001f3f] transition-colors">
                      081 486 4514
                    </a>
                    <br />
                    <a href="tel:0792676801" className="text-gray-600 hover:text-[#001f3f] transition-colors">
                      079 267 6801
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#001f3f] p-3 rounded-lg flex-shrink-0">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-zinc-900 mb-1">Email</p>
                    <a
                      href="mailto:mashelelulama09@gmail.com"
                      className="text-gray-600 hover:text-[#001f3f] transition-colors"
                    >
                      mashelelulama09@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#001f3f] p-3 rounded-lg flex-shrink-0">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-zinc-900 mb-1">Head Office</p>
                    <p className="text-gray-600">
                      19 Tafelboom Road<br />
                      Randpark Ridge<br />
                      Johannesburg, Gauteng
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-gradient-to-br from-[#bed1f0]/20 to-[#bed1f0]/30 p-6 rounded-xl border border-[#bed1f0]/40">
              <h4 className="font-bold text-xl text-zinc-900 mb-4">Business Hours</h4>
              <div className="space-y-2 text-gray-700">
                <p><strong>Monday - Friday:</strong> 8:00 AM - 5:00 PM</p>
                <p><strong>Saturday:</strong> 9:00 AM - 1:00 PM</p>
                <p><strong>Sunday:</strong> Closed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
