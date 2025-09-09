'use client'

import { useLanguage } from '../contexts/LanguageContext'
// import { AnimatedBanner } from '../components/animated-banner'
import {
  Leaf,
  Droplet,
  Recycle,
  Factory,
  Trash,
  Users,
  Lightbulb,
  Filter,
  Check,
  Puzzle,
  Rocket,
  BookOpen,
  TrendingUp,
  Waves,
  CloudSunRain,
  TabletSmartphone
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import NewsPlaceholder from '../components/placeholders/news-placeholder'
import PersonPlaceholder from '../components/placeholders/person-placeholder'
import AnimatedSection from '../components/animated-section'
import ImageShowcase from '../components/image-showcase'
import LeadershipTeamCompact from '../components/leadership-team-compact'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useRef } from 'react'
import '../styles/card-animation.css'
import '../styles/card-border-animation.css'
import { HomeFace } from '../components/home-face'
import HomeServices from '../components/home-services'
import AnimatedShapes from '../components/animated-shapes'
import MainLayout from '@/components/layouts/MainLayout'
import React from "react";
import Masonry from "react-masonry-css";
import LightGallery from "lightgallery/react";
import lgZoom from "lightgallery/plugins/zoom";
import lgThumbnail from "lightgallery/plugins/thumbnail";

import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";

import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { MdOutlineWork } from "react-icons/md";
import '../app/globals.css';

const useScrollAnimation = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  return {
    ref, controls, variants: {
      hidden: { opacity: 0, y: 50 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.6,
          ease: [0.4, 0, 0.2, 1],
        },
      },
    }
  };
};

const keyPeople = [
  // Political Leadership
  {
    name: {
      en: "Sri Nara Chandrababu Naidu",
      te: "శ్రీ నారా చంద్రబాబు నాయుడు"
    },
    title: {
      en: "Hon'ble Chief Minister of Andhra Pradesh",
      te: "ఆంధ్రప్రదేశ్ ముఖ్యమంత్రి"
    },
    image: '/assets/profile-pics/chandrababu.png'
  },
  {
    name: {
      en: "Sri Konidala Pawan Kalyan",
      te: "శ్రీ కొణిదల పవన్ కళ్యాణ్"
    },
    title: {
      en: "Hon'ble Deputy Chief Minister & Minister for Panchayat Raj & Rural Development",
      te: "గౌరవనీయ ఉప ముఖ్యమంత్రి & పంచాయతీరాజ్ మరియు గ్రామీణాభివృద్ధి శాఖ మంత్రి"
    },
    image: '/assets/profile-pics/pawan.jpg'
  },
  {
    name: {
      en: "Sri Ponguru Narayana",
      te: "శ్రీ పొంగురు నారాయణ"
    },
    title: {
      en: "Hon'ble Minister for Municipal Administration & Urban Development",
      te: "గౌరవనీయ పురపాలక సంఘాలు మరియు పట్టణాభివృద్ధి శాఖ మంత్రి"
    },
    image: '/assets/profile-pics/narayana.jpg'
  },
  {
    name: {
      en: "Sri Pattabhi Ram",
      te: ""
    },
    title: {
      en: "Chairman, Swachh Andhra Corporation",
      te: "స్వచ్ఛ ఆంధ్ర కార్పొరేషన్ ఛైర్మన్"
    },
    image: '/assets/profile-pics/pattabhi_ram.jpg'
  },
  // Administrative Leadership
  {
    name: {
      en: "Sri K. Kannababu, IAS",
      te: "శ్రీ కె. కన్నబాబు, ఐఎఎస్"
    },
    title: {
      en: "Secretary, MA&UD Department",
      te: "సెక్రెటరీ, మార్ఫాల్ మరియు ఉద్యోగం విభాగం"
    },
    image: '/assets/profile-pics/k_kanna-babu.jpg'
  },

  {
    name: {
      en: "Sri P. Rammohan Rao",
      te: "శ్రీ పి. రామమోహన్ రావు"
    },
    title: {
      en: "Principal Secretary, Panchayat Raj & Rural Development",
      te: "పంచాయత్ రాజ్ ఆంధ్ర రాజ్యం మరియు రుచి విభాగం సేకరణ శాఖ మంత్రి"
    },
    image: '/assets/profile-pics/pattabhi_ram2.jpg'
  }, {
    name: {
      en: "Sri B. Anil Kumar Reddy, IAS",
      te: "శ్రీ బె. అనిల్ కుమార్ రెడ్డి, ఐఎఎస్"
    },
    title: {
      en: "MD, SWACHH ANDHRA CORPORATION",
      te: "మడ్, స్వచ్ఛ ఆంధ్ర కార్పొరేషన్"
    },
    image: '/assets/profile-pics/md-anil.jpg'
  }
]

const initiatives = [
  {
    icon: <Waves className="w-8 h-8" />,
    title: "Urban Flooding",
    description: "Enhancing community preparedness and infrastructure to manage stormwater and reduce urban flooding risks, especially in vulnerable low-lying areas.",
    href: "/initiatives/urban-flooding"
  },
  {
    icon: <TabletSmartphone className="w-8 h-8" />,
    title: "M-Governance",
    description: "Leveraging mobile and digital tools for real-time reporting, community feedback, and transparency in climate-resilient urban planning.",
    href: "/initiatives/m-governance"
  },
  {
    icon: <CloudSunRain className="w-8 h-8" />,
    title: "Urban Heat Island Hazards",
    description: "Mitigating rising city temperatures through nature-based solutions, cool roofing, and inclusive urban greening for heat-vulnerable populations.",
    href: "/initiatives/urban-heat-island-hazards"
  },
  {
    icon: <Recycle className="w-8 h-8" />,
    title: "Infrastructure-Related Hazards",
    description: "Identifying and addressing risks in public infrastructure, with a focus on safety audits, climate-proofing, and proactive risk reduction strategies.",
    href: "/initiatives/infrastructure-related-hazards"
  },
  {
    icon: <Trash className="w-8 h-8" />,
    title: "Waste Management",
    description: "Promoting decentralized and inclusive solid waste practices that support segregation, recycling, and livelihood resilience for informal waste workers.",
    href: "/initiatives/waste-management"
  },
  // {
  //   icon: <Users className="w-8 h-8" />,
  //   title: "Swachh Varotsavalu",
  //   description: "Celebrating and promoting cleanliness through community participation and awareness programs.",
  //   href: "/initiatives/swachh-varotsavalu"
  // }
]

const latestNews = [
  {
    title: {
      en: "New Waste Processing Plant Inauguration",
      te: "కొత్త వ్యర్థ ప్రక్రియ ప్లాంట్ ప్రారంభోత్సవం"
    },
    date: "2024-01-05",
    description: {
      en: "State-of-the-art waste processing facility inaugurated in Vijayawada",
      te: "విజయవాడలో అత్యాధునిక వ్యర్థ ప్రక్రియ సౌకర్యం ప్రారంభం"
    }
  },
  {
    title: {
      en: "Cleanliness Drive Success",
      te: "పరిశుభ్రత కార్యక్రమం విజయం"
    },
    date: "2024-01-03",
    description: {
      en: "Massive cleanliness drive conducted across 13 districts",
      te: "13 జిల్లాల్లో భారీ పరిశుభ్రత కార్యక్రమం నిర్వహణ"
    }
  },
  {
    title: {
      en: "Major Progress in Waste Management",
      te: "వ్యర్థ నిర్వహణలో ప్రధాన పురోగతి"
    },
    date: "2024-01-15",
    description: {
      en: "Implementation of new waste segregation system across major cities",
      te: "ప్రధాన నగరాలలో కొత్త వ్యర్థ వేరు చేయు వ్యవస్థ అమలు"
    }
  },
  {
    title: {
      en: "Swachh Survekshan 2024 Preparation",
      te: "స్వచ్ఛ్ సర్వేక్షణ్ 2024 సన్నాహాలు"
    },
    date: "2024-01-10",
    description: {
      en: "Cities gear up for annual cleanliness survey",
      te: "వార్షిక పరిశుభ్రత సర్వే కోసం నగరాలు సిద్ధం"
    }
  },
  {
    title: {
      en: "Plastic-Free Initiative Success",
      te: "ప్లాస్టిక్ రహిత చొరవ విజయం"
    },
    date: "2024-01-05",
    description: {
      en: "Over 100 villages declare themselves plastic-free",
      te: "100 పైగా గ్రామాలు తమను తాము ప్లాస్టిక్ రహితంగా ప్రకటించుకున్నాయి"
    }
  },
  {
    title: {
      en: "Clean Andhra Pradesh Campaign",
      te: "క్లీన్ ఆంధ్ర ప్రదేశ్ ప్రచారం"
    },
    date: "2024-01-03",
    description: {
      en: "Massive cleanliness drive conducted across 13 districts",
      te: "13 జిల్లాల్లో భారీ పరిశుభ్రత కార్యక్రమం నిర్వహణ"
    }
  }
]

const vpullProcessSteps = [
  {
    title: 'Open Call for Ideas',
    description: 'Hybrid Mode Call for Ideas/Feedback',
    icon: Lightbulb,
    subtext: 'Selection Matrix Alignment with V-PULL scope'
  },
  {
    title: 'Screening Ideas',
    description: 'Selection Matrix Alignment with V-PULL scope',
    icon: Filter,
    subtext: 'Multi-stakeholder consultation'
  },
  {
    title: 'Shortlisting Ideas',
    description: 'Multi-stakeholder consultation Participatory decision making',
    icon: Check,
    subtext: 'Participatory decision making'
  },
  {
    title: 'Aligning Resources',
    description: 'Forming Execution Team Project Financing Resource Mobilisation',
    icon: Users,
    subtext: 'Project Financing'
  },
  {
    title: 'Co-designing and Testing Solutions',
    description: 'Co-create, Pilot, Test Solution Stakeholder workshops',
    icon: Puzzle,
    subtext: 'Stakeholder workshops'
  },
  {
    title: 'Learning and Reflection',
    description: 'Compiling Feedback Documenting and Disseminating Results',
    icon: BookOpen,
    subtext: 'Documenting Results'
  },
  {
    title: 'Scale Up',
    description: 'Sharing report to Senior Officials and Public Representatives for city level implementation',
    icon: TrendingUp,
    subtext: 'City level implementation'
  }
]

function VPULLProcessFlow() {
  return (
    <section
      id="vpull-process"
      className="bg-gradient-to-b from-gray-50 to-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="space-y-8 animate-fadeIn">
            <div className="relative inline-block">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl relative z-10">
                About V-PULL
                <div className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-blue-500 transform -skew-x-12"></div>
                <div className="absolute -bottom-4 left-[20%] w-3/5 h-0.5 bg-blue-300 transform -skew-x-12"></div>
              </h2>
              <div className="absolute -inset-x-6 -inset-y-4 bg-gradient-to-l from-blue-50 via-purple-50 to-blue-50 rounded-2xl -z-10 transform rotate-1 opacity-75"></div>
            </div>

            <div className="prose prose-lg max-w-none space-y-6 animate-slideUp">
              <p className="text-gray-600 leading-relaxed">
                Vizag Prajamukhi Living Lab (V-PULL) emerged through extensive stakeholder consultations,
                including the Greater Visakhapatnam Municipal Corporation (GVMC), local NGOs, academic
                institutions, and community leaders.
              </p>

              <p className="text-gray-600 leading-relaxed">
                The name "Prajamukhi - Face of the People" was chosen through a city-wide competition,
                with its logo symbolizing citizen participation. The lab was officially launched in the
                presence of the Mayor of Visakhapatnam and the GVMC Commissioner.
              </p>

              <p className="text-gray-600 leading-relaxed">
                Prajamukhi unites diverse stakeholders to address urban challenges and climate risks
                in Visakhapatnam, focusing on informed, collaborative actions tailored to the city's needs.
                It provides a new avenue for urban actors to collaborate and develop solutions that effectively
                address the city's unique climate risks, transforming the business-as-usual approach into
                transformative action.
              </p>
            </div>
          </div>

          {/* Right side - Animated Diagram */}
          <div className="relative flex justify-center items-center">
            <div className="w-[400px] h-[400px] relative">
              {/* Spinning Borders */}
              <div className="aspect-square rounded-full border-4 border-blue-100 p-8 animate-spin-slow">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-3/4 h-3/4 rounded-full border-4 border-blue-200 animate-reverse-spin">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-2/3 h-2/3 rounded-full border-4 border-blue-300 animate-spin-slow">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-1/2 h-1/2 rounded-full bg-blue-400/10 animate-pulse flex items-center justify-center p-2">
                            {/* Empty Center, logo will be placed separately */}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stakeholder Nodes */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-bounce-slow">
                  <div className="bg-green-500 text-white px-3 py-2 rounded-full shadow-lg text-sm whitespace-nowrap">
                    Government
                  </div>
                </div>
                <div className="absolute top-[15%] right-0 translate-x-1/2 animate-bounce-slow delay-100">
                  <div className="bg-yellow-500 text-white px-3 py-2 rounded-full shadow-lg text-sm whitespace-nowrap">
                    NGOs
                  </div>
                </div>
                <div className="absolute bottom-[15%] right-0 translate-x-1/2 animate-bounce-slow delay-200">
                  <div className="bg-purple-500 text-white px-3 py-2 rounded-full shadow-lg text-sm whitespace-nowrap">
                    Academia
                  </div>
                </div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 animate-bounce-slow delay-300">
                  <div className="bg-blue-500 text-white px-3 py-2 rounded-full shadow-lg text-sm whitespace-nowrap">
                    Business Sector
                  </div>
                </div>
                <div className="absolute bottom-[15%] left-0 -translate-x-1/2 animate-bounce-slow delay-400">
                  <div className="bg-orange-500 text-white px-3 py-2 rounded-full shadow-lg text-sm whitespace-nowrap">
                    Civil Society
                  </div>
                </div>
                <div className="absolute top-[15%] left-0 -translate-x-1/2 animate-bounce-slow delay-500">
                  <div className="bg-red-500 text-white px-3 py-2 rounded-full shadow-lg text-sm whitespace-nowrap">
                    Private Sector
                  </div>
                </div>
              </div>

              {/* ✅ Static Center Logo */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-1/2 h-1/2 p-2">
                  <img
                    src="/assets/logos/vpull_logo.png"
                    alt="V-PULL Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

const images = [
  { src: "/assets/VPULL1.jpg", alt: "Image 1", gridClass: "grid-item-large" },
  { src: "/assets/VPULL2.JPG", alt: "Image 2", gridClass: "grid-item" },
  { src: "/assets/VPULL3.png", alt: "Image 3", gridClass: "grid-item-tall" },
  { src: "/assets/VPULL4.jpg", alt: "Image 4", gridClass: "grid-item-wide" },
  { src: "/assets/VPULL5.jpg", alt: "Image 5", gridClass: "grid-item-wide" },
  { src: "/assets/VPULL6.jpg", alt: "Image 6", gridClass: "grid-item" },
  // { src: "/assets/VPULL7.JPG", alt: "Image 7", gridClass: "grid-item-large"  },
  // { src: "/assets/VPULL8.jpg", alt: "Image 8" , gridClass: "grid-item-tall" },
  // { src: "/assets/VPULL9.jpg", alt: "Image 9" , gridClass: "grid-item-tall" },
  // { src: "/assets/VPULL10.jpg", alt: "Image 10" , gridClass: "grid-item-wide"  },
  // { src: "/assets/VPULL11.jpg", alt: "Image 11" , gridClass: "grid-item-wide" },
  // { src: "/assets/VPULL13.jpg", alt: "Image 13" , gridClass: "grid-item-wide" },
  // { src: "/assets/VPULL12.jpg", alt: "Image 12" , gridClass: "grid-item"  },
];

const breakpointColumnsObj = {
  default: 4,
  1100: 3,
  700: 2,
  500: 1
};


const timelineData = [
  {
    date: "2021",
    title: "T-CAP Planning Phase",
    description: "TERI collaborated with Telangana government to frame climate action roadmap.",
  },
  {
    date: "2022",
    title: "District Climate Profiles",
    description: "Climate vulnerability assessments were conducted across Telangana districts.",
  },
  {
    date: "2023",
    title: "Action Plan Finalization",
    description: "Sector-wise adaptation and mitigation plans were developed.",
  },
  {
    date: "2024",
    title: "Implementation Kickoff",
    description: "TERI supported implementation of initial climate-resilient infrastructure projects.",
  },
  {
    date: "2025",
    title: "Monitoring and Evaluation",
    description: "Progress indicators are tracked and updated annually by TERI & state bodies.",
  },
];



export default function Home() {
  const { language } = useLanguage()
  const initiativesRef = useRef<HTMLDivElement>(null)

  const scrollToInitiatives = () => {
    if (initiativesRef.current) {
      const yOffset = -100; // Adjust this value to account for header height
      const element = initiativesRef.current;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      
      window.scrollTo({
        top: y,
        behavior: 'smooth'
      });
    }
  }

  return (
    <MainLayout>
      {/* <AnimatedBanner /> */}

      {/* HomeFace Section */}
      <HomeFace />

      {/* About V-Pull Section */}
      <VPULLProcessFlow />


      {/* Services Section */}
      <section className="bg-[#fff7f7c2]">
        <HomeServices />
      </section>



      {/* Key Initiatives Section */}
      <AnimatedSection ref={initiativesRef} className="py-20 relative overflow-hidden bg-[#fff7f7c2]">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-yellow-50" />
        <div className="absolute inset-0" style={{ opacity: 0.1 }}>
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="initiatives-hex" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M25 0l25 14.43v28.14L25 57 0 42.57V14.43L25 0z" fill="none" stroke="#4CAF50" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#initiatives-hex)" />
          </svg>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block">
              <div className="relative inline-flex flex-col items-center">
                <span className="text-sm font-medium text-blue-600 mb-2">
                  {language === 'en'
                    ? 'MAKING A DIFFERENCE'
                    : 'మార్పు తీసుకురావడం'}
                </span>
                <h2 className="text-4xl font-bold relative">
                  <span className="relative z-10">
                    {language === 'en'
                      ? 'Our Focus Areas'
                      : 'మా ముఖ్య కార్యక్రమాలు'}
                  </span>
                  <div className="absolute -bottom-3 left-0 w-full h-3 bg-yellow-200 -skew-x-3 opacity-50"></div>
                </h2>
                <div className="w-20 h-1 bg-blue-600 mt-6 rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {initiatives.map((initiative, index) => (
              // <Link 
              //   key={index}
              //   href={initiative.href}
              //   className="block group"
              // >
              <motion.div
                key={index}
                className="initiative-card bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 h-full flex flex-col"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-green-600 mb-4">
                  {initiative.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{initiative.title}</h3>
                <p className="text-gray-600 mb-4 flex-grow">{initiative.description}</p>
                {/* <div 
                    className="inline-flex items-center text-blue-600 group-hover:text-blue-700 font-medium transition-colors duration-200"
                  >
                    Get more details
                    <svg
                      className="w-4 h-4 ml-1 transform transition-transform duration-200 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div> */}
              </motion.div>
              // </Link>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Latest News Section */}
      <section className="relative py-20 overflow-hidden" style={{ background: '#f2f0e5' }}>
        <AnimatedShapes />
        {/* V-PULL Backdrop */}
        <div
          className="absolute pointer-events-none"
          style={{
            backgroundImage: 'url(/assets/logos/vpull_logo.png)',
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            width: '500px',
            height: '500px',
            right: '0',
            top: '50%',
            transform: 'translateY(-50%)',
            opacity: 0.1,
            zIndex: 1
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block">
              <div className="relative inline-flex flex-col items-center">
                {/* <span className="text-sm font-medium text-blue-600 mb-2">
                  {language === 'en' 
                    ? 'STAY INFORMED' 
                    : 'తాజా సమాచారం'}
                </span> */}
                <h2 className="text-4xl font-bold relative">
                  <span className="relative z-10">
                    {language === 'en'
                      ? 'Latest Updates'
                      : 'తాజా విశేషాలు'}
                  </span>
                  <div className="absolute -bottom-3 left-0 w-full h-3 bg-yellow-200 -skew-x-3 opacity-50"></div>
                </h2>
                <div className="w-20 h-1 bg-blue-600 mt-6 rounded-full"></div>
              </div>
              <p className="text-gray-600 mt-6 text-lg max-w-2xl mx-auto">
                {language === 'en'
                  ? 'Stay updated with the latest news and developments from TERI-AP'
                  : 'TERI-AP నుండి తాజా వార్తలు మరియు పరిణామాలతో అప్‌డేట్‌గా ఉండండి'}
              </p>
            </div>
          </div>
          {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestNews.map((news, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
              >
                <div className="relative h-48 overflow-hidden">
                  {news.image ? (
                    <Image
                      src={news.image}
                      alt={news.title.en}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <NewsPlaceholder />
                  )}
                  <div className="absolute bottom-0 left-0 bg-blue-600 text-white px-4 py-2 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {new Date(news.date).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric'
                    }).replace(/\//g, '-')}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {news.title[language]}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {news.description[language]}
                  </p>
                </div>
              </div>
            ))}
          </div> */}

<div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12 gap-6">

<div className="col-span-12 md:col-span-6 lg:col-span-6">
<LightGallery speed={500} plugins={[lgThumbnail, lgZoom]} elementClassNames="collage-grid">
      {images.map((img, index) => (
        <a key={index} href={img.src} className={`collage-img ${img.gridClass}`}>
          <img src={img.src} alt={img.alt} />
        </a>
      ))}
    </LightGallery>

    <div className="mt-4 text-center" style={{justifyContent: 'end',
    position: 'relative',
    display: 'flex'}}>
      <Link 
        href="/gallery" 
        className="inline-block px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
      >
        View More Images
      </Link>
    </div>


    <div className="bg-gradient-to-br from-[#2cbce0] via-[#2563eb] to-[#19496a] text-white flex items-center justify-center rounded-3xl mt-10" style={{width: 'fit-content'}}>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="max-w-2xl text-center bg-black bg-opacity-40 p-10 rounded-3xl shadow-2xl backdrop-blur-md"
      >
        <motion.h1
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-4xl md:text-5xl font-extrabold mb-4 tracking-wide text-yellow-300 drop-shadow-lg"
        >
           Engage with TERI-AP 
        </motion.h1>

        <p className="text-lg md:text-xl mb-6 font-medium text-white">
          Join us as we unveil climate milestones in Vishakhapatnam.
        </p>

        <Link href="/media/communication-engagement/event-list">
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="bg-yellow-300 text-black font-bold px-6 py-3 rounded-full shadow-xl hover:bg-white transition"
        >
          Click Here
        </motion.button>
        </Link>
      </motion.div>
    </div>
</div>

<div className="col-span-12 md:col-span-6 lg:col-span-6">
  <div style={{ minHeight: "500px", position: "relative", zIndex: 1 }}>
    <h2 className="text-2xl font-bold text-center my-6">TERI's Milestones</h2>
    <VerticalTimeline lineColor="#2563eb">
      {timelineData.map((item, index) => (
        <VerticalTimelineElement
          key={index}
          date={item.date}
          icon={<MdOutlineWork />}
          iconStyle={{ background: '#fff', color: '#2563eb', zIndex: 10, border: '4px solid #2563eb', boxShadow: 'none' }}
          contentStyle={{ background: '#f4f4f5', color: '#111', boxShadow: '0 3px 10px rgba(0, 0, 0, 0.2)' }}
          contentArrowStyle={{ borderRight: '7px solid #f4f4f5' }}
          visible={true}
        >
          <h3 className="font-semibold tmln-hdr">{item.title}</h3>
          <p>{item.description}</p>
        </VerticalTimelineElement>
      ))}
    </VerticalTimeline>
  </div>
</div>

</div>


        </div>
      </section>
    </MainLayout>
  )
}
