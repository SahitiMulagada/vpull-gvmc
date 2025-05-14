export const menuItems = [
  { title: 'Home', href: '/' },
  {
    title: 'About VPULL',
    submenu: [
      { title: 'Organizational Structure', href: '/about/organization-structure' },
      { title: 'About VPULL', href: '/about/about-vpull' },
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
    ],
  },
  {
    title: 'Resources',
    submenu: [
      { title: 'Reports & Publications', href: '/resources/reports' },
      // { title: 'Data & Tools', href: '/resources/data-tools' },
      { title: 'Events', href: '/resources/events' },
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
      { title: 'Why Join VPULL', href: '/get-involved/why-join' },
      // { title: 'Roles of Stakeholders', href: '/get-involved/stakeholder-roles' },
      // { title: 'Submit Your Ideas', href: '/get-involved/submit-ideas' },
      { title: 'Existing Partners', href: '/get-involved/partners' },
    ],
  },
  {
    title: 'Contact Us',
    submenu: [
      { title: 'Contact Information', href: '/contact' },
      { title: 'FAQ', href: '/contact/faq' },
    ],
  },
];

export const socialLinks = [
  {
    icon: 'facebook',
    href: 'https://www.facebook.com/SwachhAndhra',
    label: 'Facebook'
  },
  {
    icon: 'twitter',
    href: 'https://twitter.com/SwachhAndhra',
    label: 'Twitter'
  },
  {
    icon: 'instagram',
    href: 'https://www.instagram.com/swachhandhra',
    label: 'Instagram'
  },
  {
    icon: 'youtube',
    href: 'https://www.youtube.com/c/SwachhAndhra',
    label: 'YouTube'
  }
]
