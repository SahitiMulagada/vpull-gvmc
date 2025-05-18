'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
// import Image from 'next/image'
import { useLanguage } from '../../contexts/LanguageContext'
import { useTheme, type ThemeId } from '../../contexts/ThemeContext'
import { useFontSize } from '../../contexts/FontSizeContext'
import { ChevronDown, Palette, Type, Menu, X, LogIn, Map, LayoutDashboard, Home, Building2, Construction, Recycle, Languages, Linkedin, Twitter, Youtube, Instagram, Facebook, User } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { Sitemap } from './../common/Sitemap'
import {menuItems, socialLinks } from '@/data/menuItems'
import '../../app/styles/menu-animations.css';
import FontSizeChanger from '@/app/font-size-changer'
import CustomCursor from '@/app/custom-cursor'
import '../../app/globals.css';


// Utility function for conditional class names
const cn = (...inputs: any) => {
  return twMerge(clsx(inputs))
}

const iconComponents: { [key: string]: any } = {
  LayoutDashboard,
  Home,
  Building2,
  Construction,
  Recycle,
}


interface SocialLink {
  icon: string
  href: string
  label: string
  labelTe: string
}



const AccessibilityToolbar = ({ setTheme, language, setLanguage }) => {

 

  return (
    <div className="accessibility-toolbar">
      {/* <a href="#main-content" className="skip-link">Skip to main content</a> */}

      <div className="social-links">
        {socialLinks.map((link, index) => (
          <a
            key={index}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-100 transition-colors"
            aria-label={`Visit our ${language === 'en' ? link.label : link.labelTe} page`}
          >
            {link.icon === 'instagram' && <Instagram size={16} className="hover:scale-110 transition-transform" />}
            {link.icon === 'facebook' && <Facebook size={16} className="hover:scale-110 transition-transform" />}
            {link.icon === 'youtube' && <Youtube size={16} className="hover:scale-110 transition-transform" />}
            {link.icon === 'twitter' && <Twitter size={16} className="hover:scale-110 transition-transform" />}
            {link.icon === 'linkedin' && <Linkedin size={16} className="hover:scale-110 transition-transform" />}
          </a>
        ))}

      </div>
      <FontSizeChanger />

      {/* <CustomCursor /> */}


      {/* <div className="theme-toggle-container mblN">
        <div className={`theme-toggle-switch ${currentTheme === 'dark' ? 'dark-active' : ''}`}>
          <input
            type="checkbox"
            id="theme-toggle"
            checked={currentTheme === 'dark'}
            onChange={() => setTheme(currentTheme === 'dark' ? 'default' : 'dark')}
          />
          <label htmlFor="theme-toggle">
            <span className="toggle-track">
              <span className="sun-icon">☀️</span>
              <span className="moon-icon">🌙</span>
              <span className="toggle-indicator"></span>
            </span>
          </label>
        </div>
      </div> */}

      {/* <div className="screen-reader">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
          <circle cx="12" cy="12" r="3"></circle>
        </svg>
        <span>Screen Reader Access</span>
      </div> */}

      {/* <div className="language-selector">
        <button style={{ border: '0px solid #be8c3c' }}
          onClick={() => {
            const newLanguage = language === 'en' ? 'te' : 'en';
            setLanguage(newLanguage);
          }}
          className="language-switch-button"
          aria-label={`Switch to ${language === 'en' ? 'Telugu' : 'English'}`}
        >
          <div className="language-switch-icon">
            <Languages size={16} className="language-icon" />
            <span className="language-text">
              {language === 'en' ? 'తె' : 'EN'}
            </span>
          </div>
        </button>
      </div> */}


      <Link
        href="/sitemap"
        className="flex items-center hover:opacity-80 p-1"
      >
        <Map size={20} />
      </Link>

      {/* <Link
        href="/auth/login"
        className={`flex items-center space-x-1 px-3 py-1 rounded-md  bg-[#1e54c9] text-white hover:bg-[#0a348e]`}
      >
        <div className="rounded-md" style={{fontSize: '12px'}}>Engage with us</div>
      </Link> */}


    </div>
  );
};

export function Header({
  theme: defaultTheme = 'ocean',
  onMobileMenuToggle,
  isMobileMenuOpen
}: {
  theme?: string
  onMobileMenuToggle: (isOpen: boolean) => void
  isMobileMenuOpen: boolean
}) {
  const { language, setLanguage } = useLanguage()
  const { theme, setTheme } = useTheme()
  const { fontSize, setFontSize } = useFontSize()
  const pathname = usePathname()
  const [isAboutOpen, setIsAboutOpen] = useState(false)
  const [isSchemesOpen, setIsSchemesOpen] = useState(false)
  const [isInitiativesOpen, setIsInitiativesOpen] = useState(false)
  const [isResourcesOpen, setIsResourcesOpen] = useState(false)
  const [isMediaOpen, setIsMediaOpen] = useState(false)
  const [isTopBarVisible, setIsTopBarVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [showThemeColors, setShowThemeColors] = useState(false)
  const [showFontControls, setShowFontControls] = useState(false)
  // const { theme: currentTheme, setTheme } = useTheme();
  const isBrowser = typeof window !== 'undefined';
  const [userDetails, setUserDetails] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsTopBarVisible(currentScrollY <= lastScrollY || currentScrollY < 50)
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  useEffect(() => {
    // console.log('Header: Component mounted');
    // Only access localStorage after component mounts on client
    try {
      const usrDtls = localStorage.getItem('gglUsrDtls') ? localStorage.getItem('gglUsrDtls') : localStorage.getItem('UsrDtls');
      // console.log(usrDtls);
      if (usrDtls) {
        setUserDetails(JSON.parse(atob(usrDtls)));
      }
    } catch (error) {
      console.error('Error parsing user details:', error);
    }
  }, []);

  const themes = [
    //  { id: 'default', name: 'Default Theme', color: '#1a5fb4' },
    { id: 'nature', name: 'Nature Theme', color: '#2ec27e' },
    { id: 'ocean', name: 'Ocean Theme', color: '#1c71d8' },
    { id: 'tdp', name: 'TDP Theme', color: '#ffcc00' },
    { id: 'bjp', name: 'BJP Theme', color: '#ff9933' },
    { id: 'janasena', name: 'Janasena Theme', color: '#FF0000' },
    { id: 'light', name: 'Light Theme', color: '#FFFFFF' },
  ]

  useEffect(() => {
    if (defaultTheme && (
      defaultTheme === 'default' || 
      defaultTheme === 'nature' || 
      defaultTheme === 'ocean' || 
      defaultTheme === 'lighter' || 
      defaultTheme === 'tdp' || 
      defaultTheme === 'bjp' || 
      defaultTheme === 'janasena'
    )) {
      setTheme(defaultTheme as ThemeId)
    }
  }, [defaultTheme, setTheme])

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === href;
    }
    return pathname.startsWith(href);
  }

  const isSubmenuActive = (submenu: { href: string }[]) => {
    return submenu.some(item => isActive(item.href))
  }

  const toggleThemeColors = () => {
    setShowThemeColors(!showThemeColors)
    setShowFontControls(false)
  }

  const toggleFontControls = () => {
    setShowFontControls(!showFontControls)
    setShowThemeColors(false)
  }

  const gradientTextStyle = {
    background: 'linear-gradient(to right, #3b82f6, #2563eb)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    color: 'transparent'
  }

  const handleMobileMenuToggle = () => {
    onMobileMenuToggle(!isMobileMenuOpen);
  };

  return (
    <header
      className="fixed w-full z-[60]"
      style={{
        height: 'var(--header-height)',
        '--header-height': '80px'
      } as React.CSSProperties}
    >
      {/* Top Bar */}
      <div
        className={cn(
          "h-[44px] transition-transform duration-300",
          isTopBarVisible ? 'transform translate-y-0' : 'transform -translate-y-full',
          'w-full py-1 px-4',
          'relative z-30 bg-blue-600 text-white',

        )}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-2_5">
            <div className="flex items-center space-x-4 mblN">
              {/* <div style={{ width: '120px', height: '120px', backgroundColor: '#ffa10b', filter: 'blur(130px)', zIndex: 1 }}></div> */}
            </div>

            <div className="flex items-center space-x-4">
              <AccessibilityToolbar
                // currentTheme={currentTheme}
                setTheme={setTheme}
                language={language}
                setLanguage={setLanguage}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Groove Line */}
      <div className={cn(
        "relative hidden md:block",
        isTopBarVisible ? 'transform translate-y-0' : 'transform -translate-y-[44px]'
      )}>
        <div className={cn(
          "h-[1px] bg-blue-200 shadow-[0_1px_0_rgba(255,255,255,0.5)]"
        )}></div>
      </div>

      {/* Main Navigation Bar - Valley Effect */}
      <div
        className={cn(
          "shadow-lg transition-transform duration-300",
          isTopBarVisible ? 'transform translate-y-0' : 'transform -translate-y-[44px]',
          'relative z-10',
          'mt-[-8px] bg-white text-blue-900',

        )}
      // style={{ 
      //   backgroundImage: 'repeating-conic-gradient(#474bff00 0% 25%, #47d3ff12 0% 50%)',
      //   backgroundColor: '#fff',
      //   backgroundImage: 'url(/assets/banner.png)',
      //   backgroundPosition: '0 0, 32px 32px',
      //   backgroundSize: '64px 64px',
      // } as React.CSSProperties}
      >
        <div>
          {/* Logo and Title Section with Ministers */}
         {isTopBarVisible && <div className="container mx-auto mblB_bg">


            <div className='mblB'>
            <div className="flex justify-between items-center py-2 ">
                {/* Logo and Title */}
                <div className="flex items-center pl-30">
                <Link href="/" className="flex items-center space-x-3">
                  <img
                    src="/assets/logos/vpull_logo.png"
                    alt="VPULL Logo"
                    className="object-contain home_logo"
                  />
                  <div>
                    <h1 className="text-xl font-bold tracking-wide leading-tight hd_ttl" >
                      Vizag Prajamukhi 
                    </h1>
                    <h1 className="text-xl font-bold tracking-wide leading-tight hd_ttl" >
                      Urban Living Lab - VPULL
                    </h1>
                    <p className="text-xs tracking-wider font-bold mblN" style={{ color: '#078003 !important' }}>
                      Transformative Climate Action Using Participatory<br></br>
                      Data Driven Decision Making Platforms (T-CAP)
                    </p>
                  </div>
                </Link>
                </div>

                {/* GVMC Logo (Right aligned) */}
                <div className="flex items-center pr-30">
                  <div className="flex items-center space-x-3">
                  <img
                    src="/assets/GVMC_logo.jpg.png"
                    alt="GVMC Logo"
                    className="object-contain home_gvm_logo"
                    width={75}
                    height={75}
                  />
                  </div> 
                </div>
              </div>
            </div>
             

          </div> }

          {/* Full-width line */}
          {/* <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div> */}

          {/* Navigation Container */}
          <div className="relative z-20 py-1 mt-2 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] bg-blue-100/80" style={{justifyContent: isMobileMenuOpen ? 'end' : 'center', display: 'grid'}}>
            <div className="container mx-auto">
              <div className="flex justify-between items-center muPdng">
                {/* Desktop Navigation */}
                <nav className="hidden md:flex space-x-1">
                  {menuItems().map((item, index) => (
                    <div key={index} className="relative group h-full flex items-center">
                      {item.submenu ? (
                        <div className="h-full flex items-center">
                          <button
                            className={cn(
                              "px-3 py-2 text-sm font-medium h-full flex items-center relative transition-all duration-200",
                              "before:absolute before:bottom-0 before:left-0 before:w-full before:h-0.5",
                              "before:transition-all before:duration-200 before:transform before:scale-x-0",
                              "hover:before:scale-x-100 before:bg-blue-600",

                              isSubmenuActive(item.submenu) && {
                                'bg-amber-200/60 text-amber-900': theme === 'default',
                                'bg-white text-blue-700 shadow-md': theme === 'lighter',
                                'bg-emerald-100 text-emerald-600': theme === 'nature',
                                'bg-blue-800 text-white': theme === 'ocean'
                              }
                            )}
                          >
                            {item.title}
                          </button>

                          {/* Vertical Separator */}
                          {index < menuItems().length - 1 && (
                            <div className={cn(
                              "h-5 w-px mx-1",
                              {
                                'bg-amber-200/40': theme === 'default',
                                'bg-gray-300': theme === 'lighter',
                                'bg-emerald-200': theme === 'nature',
                                'bg-blue-200': theme === 'ocean'
                              }
                            )} />
                          )}

                          {/* Dropdown Menu */}
                          <div className={cn(
                            "absolute left-0 mt-0 w-48 rounded-md shadow-lg py-1 z-50",
                            "invisible group-hover:visible opacity-0 group-hover:opacity-100",
                            "transition-all duration-200 ease-in-out top-full",
                            {
                              'bg-white': theme === 'default',
                              'bg-white border border-gray-300 shadow-lg': theme === 'lighter',
                              'bg-emerald-50': theme === 'nature',
                              'bg-blue-50': theme === 'ocean'
                            }
                          )}>
                            {item.submenu.map((subItem, subIndex) => (
                              <Link
                                key={subIndex}
                                href={subItem.href}
                                className={cn(
                                  "block px-4 py-2 text-sm",
                                  {
                                    'hover:bg-blue-50 hover:text-blue-600': theme === 'default',
                                    'hover:bg-gray-50 hover:text-blue-600': theme === 'lighter',
                                    'hover:bg-emerald-100': theme === 'nature',
                                    'hover:bg-blue-500 hover:text-white': theme === 'ocean'
                                  },
                                  isActive(subItem.href) && {
                                    'bg-blue-50 text-blue-600': theme === 'default',
                                    'bg-gray-50 text-blue-600': theme === 'lighter',
                                    'bg-emerald-100 text-emerald-600': theme === 'nature',
                                    'bg-blue-800 text-white': theme === 'ocean'
                                  }
                                )}
                              >
                                {subItem.title}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <>
                          <Link
                            href={item.href}
                            className={cn(
                              "px-3 py-2 text-sm font-medium h-full flex items-center relative transition-all duration-200",
                              "before:absolute before:bottom-0 before:left-0 before:w-full before:h-0.5",
                              "before:transition-all before:duration-200 before:transform before:scale-x-0",
                              "hover:before:scale-x-100",
                              {
                                'hover:bg-amber-200/50': theme === 'default',
                                'hover:bg-white hover:text-blue-700 hover:shadow-sm': theme === 'lighter',
                                'hover:bg-emerald-100': theme === 'nature',
                                'hover:bg-blue-500 hover:text-white': theme === 'ocean',
                                'before:bg-blue-600': theme === 'default',
                                'before:bg-blue-700-lighter': theme === 'lighter',
                                'before:bg-emerald-600-nature': theme === 'nature',
                                'before:bg-blue-600-ocean': theme === 'ocean'
                              },
                              isActive(item.href) && {
                                'bg-amber-200/60 text-amber-900': theme === 'default',
                                'bg-white text-blue-700 shadow-md': theme === 'lighter',
                                'bg-emerald-100 text-emerald-600': theme === 'nature',
                                'bg-blue-800 text-white': theme === 'ocean'
                              }
                            )}
                          >
                            {item.title}
                          </Link>

                          {/* Vertical Separator */}
                          {index < menuItems().length - 1 && (
                            <div className={cn(
                              "h-5 w-px mx-1",
                              {
                                'bg-amber-200/40': theme === 'default',
                                'bg-gray-300': theme === 'lighter',
                                'bg-emerald-200': theme === 'nature',
                                'bg-blue-200': theme === 'ocean'
                              }
                            )} />
                          )}
                        </>
                      )}
                    </div>
                  ))}


                {userDetails && (
                  <div className="flex items-center space-x-4">
                     
                    <Link href={userDetails.user_name ? "/auth/login" : "/partners/ideaspace"} className="text-sm usrNm">
                      <p className="text-sm usrNm flex items-center gap-2 hover:text-blue-600">
                        <User size={16} className="flex-shrink-0" />
                        <span>{userDetails.user_name}</span>
                      </p>
                    </Link>
                    {/* <p className="text-sm">{userDetails.email}</p> */}
                  </div>
                )}

                </nav>

                {/* Mobile Menu Button - Make sure this is visible on mobile */}
                <button 
                  onClick={handleMobileMenuToggle}
                  className="md:hidden block p-3 text-blue-900 focus:outline-none"
                  aria-label="Toggle menu"
                >
                  {isMobileMenuOpen ? 
                    <X className="w-6 h-6" /> : 
                    <Menu className="w-6 h-6" />
                  }
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
      {/* <div className="container flex h-14 items-center">
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
        </div>
      </div> */}
      <Sitemap isOpen={false} onClose={() => {}} menuItems={menuItems()} />

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => onMobileMenuToggle(false)} />
          <div className="fixed top-0 right-0 w-[75%] h-screen bg-white shadow-xl">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="font-bold">Menu</h2>
              <button 
                onClick={() => onMobileMenuToggle(false)}
                className="p-2"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="p-4">
              {/* Mobile menu items */}
              {menuItems().map((item) => (
                <Link 
                  key={item.href} 
                  href={item.href}
                  className="block py-2 px-4 hover:bg-blue-50 rounded"
                  onClick={() => onMobileMenuToggle(false)}
                >
                  {item.title}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
