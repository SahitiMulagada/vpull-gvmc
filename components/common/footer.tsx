'use client'

import React from 'react'
import Link from 'next/link'
import { Facebook, Twitter, Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react'
import { socialLinks } from '../../data/menuItems'
import { useLanguage } from '../../contexts/LanguageContext'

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

      <div className="container mx-auto px-4 py-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{language === 'en' ? 'About Us' : 'మా గురించి'}</h3>
            <p className="text-gray-300 text-sm">
              {language === 'en'
                ? 'Commissioner & Director of Municipal Administration is dedicated to implementing and monitoring cleanliness initiatives across Andhra Pradesh, ensuring a cleaner and healthier environment for all citizens.'
                : 'స్వచ్ఛ ఆంధ్ర కార్పొరేషన్ ఆంధ్రప్రదేశ్ అంతటా శుభ్రపరిచే కార్యక్రమాలను అమలు చేయడానికి మరియు పర్యవేక్షించడానికి నిబద్ధతతో ఉంది, అన్ని పౌరులకు శుభ్రమైన మరియు ఆరోగ్యకరమైన వాతావరణాన్ని నిర్ధారిస్తుంది.'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{language === 'en' ? 'Quick Links' : 'త్వరిత లింకులు'}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  {language === 'en' ? 'About Us' : 'మా గురించి'}
                </Link>
              </li>
              <li>
                <Link href="/schemes" className="text-gray-300 hover:text-white transition-colors">
                  {language === 'en' ? 'Schemes' : 'పథకాలు'}
                </Link>
              </li>
              <li>
                <Link href="/initiatives" className="text-gray-300 hover:text-white transition-colors">
                  {language === 'en' ? 'Initiatives' : 'కార్యక్రమాలు'}
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-gray-300 hover:text-white transition-colors">
                  {language === 'en' ? 'Resources' : 'వనరులు'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{language === 'en' ? 'Contact Us' : 'సంప్రదించండి'}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2">
                <Phone size={16} className="text-blue-400" />
                <span className="text-gray-300">+91 123-456-7890</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} className="text-blue-400" />
                <a href="mailto:info@swachhap.gov.in" className="text-gray-300 hover:text-white transition-colors">
                  info@swachhap.gov.in
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin size={16} className="text-blue-400 mt-1" />
                <span className="text-gray-300">
                  {language === 'en'
                    ? 'Commissioner & Director of Municipal Administration, Vijayawada, Andhra Pradesh'
                    : 'స్వచ్ఛ ఆంధ్ర కార్పొరేషన్, విజయవాడ, ఆంధ్రప్రదేశ్'}
                </span>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{language === 'en' ? 'Connect With Us' : 'మాతో కనెక్ట్ అవ్వండి'}</h3>
            <div className="flex space-x-4">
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

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p> {new Date().getFullYear()} {language === 'en' ? 'Commissioner & Director of Municipal Administration. All rights reserved.' : 'స్వచ్ఛ ఆంధ్ర కార్పొరేషన్. అన్ని హక్కులు రక్షించబడ్డాయి.'}</p>
            <div className="mt-4 md:mt-0 flex space-x-4">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
                {language === 'en' ? 'Privacy Policy' : 'గోప్యతా విధానం'}
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                {language === 'en' ? 'Terms of Use' : 'వినియోగ నిబంధనలు'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
