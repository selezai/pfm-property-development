'use client';

import Image from 'next/image';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About Us' },
    { href: '#services', label: 'Services' },
    { href: '#vision', label: 'Vision & Mission' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <footer className="bg-zinc-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <Image
              src="/images/logo3.png"
              alt="PFM Property Development"
              width={200}
              height={50}
              className="h-12 w-auto mb-4"
            />
            <p className="text-gray-400 mb-4 max-w-md">
              Empowering Communities Through Quality Supply and Service since 1998. 
              A 100% black-owned South African enterprise committed to excellence.
            </p>
            <div className="flex items-center gap-2 bg-[#bed1f0]/10 border border-[#bed1f0]/30 rounded-lg px-4 py-2 inline-block">
              <span className="text-[#bed1f0] font-semibold">🇿🇦 Proudly South African</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#bed1f0]">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#bed1f0] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#bed1f0]">Contact</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-2">
                <Phone size={18} className="mt-1 flex-shrink-0 text-[#bed1f0]" />
                <div>
                  <a href="tel:0814864514" className="hover:text-[#bed1f0] transition-colors">
                    081 486 4514
                  </a>
                  <br />
                  <a href="tel:0792676801" className="hover:text-[#bed1f0] transition-colors">
                    079 267 6801
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={18} className="mt-1 flex-shrink-0 text-[#bed1f0]" />
                <a
                  href="mailto:mashelelulama09@gmail.com"
                  className="hover:text-[#bed1f0] transition-colors break-all"
                >
                  mashelelulama09@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-[#bed1f0]" />
                <span>
                  19 Tafelboom Road<br />
                  Randpark Ridge<br />
                  Johannesburg, Gauteng
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-zinc-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} PFM Property Development (Pty) Ltd. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span className="bg-[#bed1f0]/10 border border-[#bed1f0]/30 rounded px-3 py-1 text-[#bed1f0]">
                100% Black-Owned
              </span>
              <span className="bg-[#bed1f0]/10 border border-[#bed1f0]/30 rounded px-3 py-1 text-[#bed1f0]">
                BBBEE Compliant
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
