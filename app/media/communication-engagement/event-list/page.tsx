'use client'
import React from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader'
import { useLanguage } from '@/contexts/LanguageContext';
import Link from 'next/link';

export default function Page() {
  const { language } = useLanguage();
 
  const events = [
    {
      id: 1,
      title: "V-PULL Empowers Community-Led Climate Resilience in Visakhapatnam through JanMela and Social Cartography",
      date: "14 Feb, 2025",
      time: "10:00 AM",
      location: "Gnanapuram, ward 41, zone 5",
      description: `"V-PULL Empowers Community-Led Climate Resilience in Visakhapatnam through JanMela and Social Cartography.`,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRrBjExePecQMdQjHcQS1PqGtpMiT5usgtNL9aECGBfrpaPhVOOXkbAkNzYn-WmHIcLds&usqp=CAU",
      fallbackImage: "https://via.placeholder.com/400x250?text=Image+Unavailable",
      category: "Engagement",
      gallery: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRrBjExePecQMdQjHcQS1PqGtpMiT5usgtNL9aECGBfrpaPhVOOXkbAkNzYn-WmHIcLds&usqp=CAU",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYcBX2pA0g0JLVRApJWn4W9FE7p0pfruAbwR6q7SMg69j_7tEo5D6ffZzH6ImyRhvMB6skW7GcKPxWsFzOIXgI&usqp=CAU",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmzLfjgB38esAZHzFwqJraRe7oLmmFwL-WsHckJpfYr2V55GHGJtMlbgCy3a0bPiXnzcLM&usqp=CAU"
      ]
    },
    
  ];
  
  
  
  

  return (
    <div className="min-h-screen">
      <main className="relative overflow-hidden">
        <PageHeader
          title="Community Events"
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'Citizen Engagement', href: '/media/communication-engagement/event-list' }
          ]}
        />

        <div className="bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <div 
                  key={event.id} 
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1"
                >
                  <div className="relative h-48 w-full">
                    <img
                      src={event.image ? event.image : event.fallbackImage}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="p-6">
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full">
                        {event.category}
                      </span>
                    </div>

                    <h2 className="text-xl font-semibold text-gray-900 mb-2">
                      {event.title}
                    </h2>

                    <p className="text-gray-600 mb-4 text-sm">
                      {event.description}
                    </p>

                    <div className="space-y-2">
                      <div className="flex items-center text-gray-600">
                        <Calendar className="h-4 w-4 mr-2" />
                        <span className="text-sm">
                          {new Date(event.date).toLocaleDateString()}
                        </span>
                      </div>

                      <div className="flex items-center text-gray-600">
                        <Clock className="h-4 w-4 mr-2" />
                        <span className="text-sm">{event.time}</span>
                      </div>

                      <div className="flex items-center text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span className="text-sm">{event.location}</span>
                      </div>
                    </div>

                    <Link 
                      href={`/media/communication-engagement/event-list/event-detail/${event.id}`}
                      className="mt-6 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-300 font-medium text-sm inline-block text-center"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
} 