'use client'

import React from 'react'
import Link from 'next/link'
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react'
import { socialLinks } from '../../data/menuItems'
import { useLanguage } from '../../contexts/LanguageContext'
import Image from 'next/image'

export function Footer() {
  const { language } = useLanguage()

  return (
    <footer className="relative bg-gray-900 text-white">
      {/* SVG Background Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
        <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="footer-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M0 0h100v100H0z" fill="none"/>
              <circle cx="50" cy="50" r="40" fill="currentColor" fillOpacity="0.1"/>
              <path d="M50 10L90 50L50 90L10 50z" fill="currentColor" fillOpacity="0.1"/>
            </pattern>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#footer-pattern)"/>
        </svg>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">About V-PULL</h3>
            <p className="text-gray-300 text-sm mb-4">
              Vizag Prajamukhi Urban Living Lab (V-PULL) is dedicated to making Visakhapatnam better through collaborative efforts and innovative solutions.
            </p>
            <div className="flex items-center space-x-2 text-sm">
              <Mail size={16} className="text-blue-400" />
              <a href="mailto:vizag.prajamukhi.ull@gmail.com" className="text-gray-300 hover:text-white transition-colors">
                vizag.prajamukhi.ull@gmail.com
              </a>
            </div>
          </div>

          {/* Partners */}
          {/* <div>
            <h3 className="text-lg font-semibold mb-4">In Collaboration With</h3>
            <div className="flex items-center mb-4">
              <div className="relative w-32 h-16">
                <Image
                  src="/assets/logos/gvmc.png"
                  alt="GVMC"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            <p className="text-sm text-gray-300">Greater Visakhapatnam Municipal Corporation</p>
          </div> */}

          {/* Implementation Partner */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Implementation Partner</h3>
            <div className="space-y-4">
              <div>
                <div className="relative w-32 h-16 mb-2">
                  <Image
                    src="/assets/logos/main_teri_logo.png"
                    alt="TERI"
                    fill
                    className="object-contain"
                  />
                </div>
                <p className="text-sm text-gray-300">The Energy and Resources Institute (TERI)</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/resources/map" className="text-gray-300 hover:text-white transition-colors">
                  GVMC Map
                </Link>
              </li>
              <li>
                <Link href="/resources/events" className="text-gray-300 hover:text-white transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/resources/reports" className="text-gray-300 hover:text-white transition-colors">
                  Reports & Publications
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p> {new Date().getFullYear()} Vizag Prajamukhi Urban Living Lab. All rights reserved.</p>
            <div className="mt-4 md:mt-0 flex space-x-4">
              {socialLinks?.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                  aria-label={link.label}
                >
                  {link.icon === 'facebook' && <Facebook size={20} />}
                  {link.icon === 'twitter' && <Twitter size={20} />}
                  {link.icon === 'instagram' && <Instagram size={20} />}
                  {link.icon === 'youtube' && <Youtube size={20} />}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
