import { useState } from "react"


export function menuItems() {
  // Check if we're running on the browser before accessing localStorage
  const isBrowser = typeof window !== 'undefined';
  
  let userDetails = null;
  
  // Only try to access localStorage if we're in the browser
  if (isBrowser) {
    try {
      const usrDtls = localStorage.getItem('gglUsrDtls');
      if (usrDtls) {
        try {
          // First try to decode as base64
          userDetails = JSON.parse(atob(usrDtls));
        } catch (decodeError) {
          // If that fails, try parsing it directly
          try {
            userDetails = JSON.parse(atob(usrDtls));
          } catch (parseError) {
            console.error('Error parsing user details:', parseError);
          }
        }
      }
    } catch (error) {
      console.error('Error accessing user details:', error);
    }
  }


  return [
  { title: 'Home', href: '/' },
  {
    title: 'About V-PULL',
    submenu: [
      { title: 'Organizational Structure', href: '/about/organization-structure' },
      { title: 'About V-PULL', href: '/about/about-vpull' },
      // { title: 'About Us', href: '/about/about-us' },
    ],
  },

  {
    title: 'Projects',
    submenu: [
      { title: 'Our Focus Areas', href: '/projects/focus-areas' },
      // { title: 'Our Key Initiatives', href: '/projects/current-initiatives' },
      // { title: 'Climate Action', href: '/projects/climate-action' },
      { title: 'Success Stories', href: '/projects/success-stories' },
      { title: 'Reports & Publications', href: '/resources/reports' },
      // { title: 'Data & Tools', href: '/resources/data-tools' },
      // { title: 'Events', href: '/resources/events' },
    ],
  },
  {
    title: 'GVMC',
    submenu: [
      
      { title: 'GVMC Map', href: '/resources/map' },
      { title: 'GVMC Profile', href: '/resources/gvmc-profile' },
    ],
  },
  { 
    title: 'Citizen Engagement',
    titleTel: 'పౌర సంస్థానం',
    href: '/media/communication-engagement/event-list' 
  },
  {
    title: 'Get Involved',
    submenu: [
      { title: 'Why Join V-PULL', href: '/get-involved/why-join' },
      // { title: 'Roles of Stakeholders', href: '/get-involved/stakeholder-roles' },
      // { title: 'Submit Your Ideas', href: '/get-involved/submit-ideas' },
      { title: 'Existing Partners', href: '/get-involved/partners' },
    ],
  },
  { 
    title: 'Gallery',
    titleTel: 'గ్యాలరీ',
    href: '/gallery' 
  },
  {
    title: 'Contact Us',
    titleTel: 'సంప్రదించండి',
    submenu: [
      { title: 'Contact Information', href: '/contact' },
      { title: 'FAQ', href: '/contact/faq' },
    ],
  },


  { 
    title: 'Engage with V-PULL',
    titleTel: 'వ్యాప్తి సహకారం',
    href: userDetails && userDetails.user_name ? "/partners/ideaspace" : "/auth/login"
  },


  
  
]
}


export const socialLinks = [
  {
    icon: 'instagram',
    href: 'https://www.instagram.com/gvmc_visakhapatnam/',
    label: 'Instagram',
    labelTe: 'ఇన్‌స్టాగ్రామ్'
  },
  {
    icon: 'facebook',
    href: 'https://www.facebook.com/TERIIN',
    label: 'Facebook',
    labelTe: 'ఫేస్‌బుక్'
  },
  {
    icon: 'youtube',
    href: 'https://www.youtube.com/@teri',
    label: 'YouTube',
    labelTe: 'యూట్యూబ్'
  },
  {
    icon: 'twitter',
    href: 'https://www.youtube.com/@teri',
    label: 'Twitter',
    labelTe: 'ట్విటర్'
  },
  // {
  //   icon: 'linkedin',
  //   href: 'https://www.linkedin.com/company/prajarajadhani',
  //   label: 'LinkedIn',
  //   labelTe: 'లింక్డ్ఇన్'
  // }
]

