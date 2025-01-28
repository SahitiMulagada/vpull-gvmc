'use client';
import { useLanguage } from '@/context/LanguageContext';
import React from 'react';

const ObjectivesPage = () => {
  const { language } = useLanguage();

  const objectives = [
    {
      title: {
        en: 'Urban Cleanliness',
        te: 'పట్టణ పరిశుభ్రత'
      },
      description: {
        en: 'Ensure cleanliness and sanitation in urban areas through systematic waste management',
        te: 'క్రమబద్ధమైన వ్యర్థ నిర్వహణ ద్వారా పట్టణ ప్రాంతాల్లో పరిశుభ్రత మరియు పారిశుధ్యాన్ని నిర్ధారించడం'
      }
    },
    {
      title: {
        en: 'Rural Development',
        te: 'గ్రామీణ అభివృద్ధి'
      },
      description: {
        en: 'Promote cleanliness and hygiene practices in rural communities',
        te: 'గ్రామీణ సమాజాల్లో పరిశుభ్రత మరియు పారిశుధ్య అలవాట్లను ప్రోత్సహించడం'
      }
    },
    {
      title: {
        en: 'Public Awareness',
        te: 'ప్రజా చైతన్యం'
      },
      description: {
        en: 'Create awareness about cleanliness and its importance among citizens',
        te: 'పౌరులలో పరిశుభ్రత మరియు దాని ప్రాముఖ్యత గురించి అవగాహన కల్పించడం'
      }
    },
    {
      title: {
        en: 'Infrastructure',
        te: 'మౌలిక సదుపాయాలు'
      },
      description: {
        en: 'Develop and maintain sanitation infrastructure across the state',
        te: 'రాష్ట్రవ్యాప్తంగా పారిశుధ్య మౌలిక సదుపాయాలను అభివృద్ధి చేయడం మరియు నిర్వహించడం'
      }
    },
    {
      title: {
        en: 'Waste Management',
        te: 'వ్యర్థ నిర్వహణ'
      },
      description: {
        en: 'Implement effective waste collection and disposal systems',
        te: 'సమర్థవంతమైన వ్యర్థ సేకరణ మరియు పారవేత వ్యవస్థలను అమలు చేయడం'
      }
    },
    {
      title: {
        en: 'Community Engagement',
        te: 'సామాజిక భాగస్వామ్యం'
      },
      description: {
        en: 'Foster community participation in cleanliness initiatives',
        te: 'పరిశుభ్రత కార్యక్రమాల్లో సమాజ భాగస్వామ్యాన్ని పెంపొందించడం'
      }
    },
    {
      title: {
        en: 'Sustainable Practices',
        te: 'స్థిరమైన పద్ధతులు'
      },
      description: {
        en: 'Promote eco-friendly and sustainable cleanliness practices',
        te: 'పర్యావరణ అనుకూల మరియు స్థిరమైన పరిశుభ్రత పద్ధతులను ప్రోత్సహించడం'
      }
    }
  ];

  return (
    <main className="min-h-screen py-16 px-4">
      <div className="container mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="relative inline-flex flex-col items-center">
              <span className="text-sm font-medium text-blue-600 mb-2">
                {language === 'en' ? 'OUR MISSION' : 'మా లక్ష్యం'}
              </span>
              <h1 className="text-4xl font-bold relative">
                <span className="relative z-10">
                  {language === 'en' ? 'Our Objectives' : 'మా ఉద్దేశ్యాలు'}
                </span>
                <div className="absolute -bottom-3 left-0 w-full h-3 bg-yellow-200 -skew-x-3 opacity-50"></div>
              </h1>
              <div className="w-20 h-1 bg-blue-600 mt-6 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Objectives Layout */}
        <div className="relative max-w-6xl mx-auto">
          {/* Center SAC Logo */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-32 h-32 rounded-full bg-white border-4 border-blue-600 shadow-xl flex items-center justify-center">
              <span className="text-3xl font-bold text-blue-600">SAC</span>
            </div>
          </div>

          {/* Objectives Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
            {objectives.map((objective, index) => (
              <div
                key={index}
                className={`
                  transform transition-all duration-300 hover:-translate-y-2
                  bg-white p-6 rounded-lg shadow-lg
                  border-2 border-blue-600
                `}
              >
                <h3 className="text-xl font-semibold mb-3 text-gray-800">
                  {objective.title[language]}
                </h3>
                <p className="text-gray-600">
                  {objective.description[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ObjectivesPage;
