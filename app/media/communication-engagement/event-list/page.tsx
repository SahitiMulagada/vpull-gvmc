'use client'
import React from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader'
import { useLanguage } from '@/contexts/LanguageContext';
import Link from 'next/link';

export default function Page() {
  const { language } = useLanguage();
  const breadcrumbs = [
    {
      label: { en: 'Home', te: 'హోమ్' },
      href: '/',
    },
    {
      label: { en: 'Citizen Engagement', te: 'పౌర సంస్థానం' },
      href: '/media/communication-engagement/event-list',
    },
  ];
  const events = [
    {
      id: 1,
      title: "T-CAP Community Engagement Drive",
      date: "2024-03-25",
      time: "10:00 AM",
      location: "T-CAP HQ, Hyderabad",
      description: "Interactive session with local citizens to gather feedback on urban services and digital initiatives under T-CAP.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRrBjExePecQMdQjHcQS1PqGtpMiT5usgtNL9aECGBfrpaPhVOOXkbAkNzYn-WmHIcLds&usqp=CAU",
      fallbackImage: "https://via.placeholder.com/400x250?text=Image+Unavailable",
      category: "Engagement",
      gallery: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRrBjExePecQMdQjHcQS1PqGtpMiT5usgtNL9aECGBfrpaPhVOOXkbAkNzYn-WmHIcLds&usqp=CAU",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYcBX2pA0g0JLVRApJWn4W9FE7p0pfruAbwR6q7SMg69j_7tEo5D6ffZzH6ImyRhvMB6skW7GcKPxWsFzOIXgI&usqp=CAU",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmzLfjgB38esAZHzFwqJraRe7oLmmFwL-WsHckJpfYr2V55GHGJtMlbgCy3a0bPiXnzcLM&usqp=CAU"
      ]
    },
    {
      id: 2,
      title: "Digital Governance Workshop",
      date: "2024-04-10",
      time: "09:30 AM",
      location: "T-CAP Innovation Lab, Hyderabad",
      description: "Workshop focused on enhancing digital service delivery mechanisms across Telangana municipalities.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1Cp7e7I5qRlmA3Jxgctmc7oUmBaBG1shZj0DNMQfhpG0Sc9pUwFnpNksg-xdzsIdNnAgP6ESN7jDovLe4XtA&usqp=CAU",
      fallbackImage: "https://via.placeholder.com/400x250?text=Image+Unavailable",
      category: "Workshop",
      gallery: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1Cp7e7I5qRlmA3Jxgctmc7oUmBaBG1shZj0DNMQfhpG0Sc9pUwFnpNksg-xdzsIdNnAgP6ESN7jDovLe4XtA&usqp=CAU",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0eqFfOShLvKUBuBvVu-LHLWZ9kF2re8cZ1QXuPbAZ1grk0J-f-jSHoI1EjbJlz00HvGXM&usqp=CAU",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG2RrJ8e8-XkkLB_MdzLeXhhDvq4gquV6OlzIdRjZIB97SXY43tNc5l7mH5Fr95QMXug&usqp=CAU"
      ]
    },
    {
      id: 3,
      title: "Smart Mobility Planning Session",
      date: "2024-04-20",
      time: "11:00 AM",
      location: "Metro Bhavan, Hyderabad",
      description: "Panel discussion on improving smart public transportation and urban mobility under the T-CAP framework.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfsyGFrrHFiYZfN4z9WqGxGHTZ9tHo8mYPZPQFOaJeu9LOyz7nS5gSe2i2z0E7RmojvqY&usqp=CAU",
      fallbackImage: "https://via.placeholder.com/400x250?text=Image+Unavailable",
      category: "Planning",
      gallery: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfsyGFrrHFiYZfN4z9WqGxGHTZ9tHo8mYPZPQFOaJeu9LOyz7nS5gSe2i2z0E7RmojvqY&usqp=CAU",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl5tBdQIrG3trOTbL2fQHlsdkGLgp2bG9-FoJp1HidG0g7xbFcOqyao9VjrCZ-9MnbtMM&usqp=CAU",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcK4vAcqR8uMQYZyHlJqbwH1Lf9NtnB2n9_Vy-TFQd2ZfiXpp3p5tPBY4r_Xap7V38eJM&usqp=CAU"
      ]
    },
    {
      id: 4,
      title: "Citizen Feedback Meeting",
      date: "2024-05-05",
      time: "03:00 PM",
      location: "GHMC Office, Warangal",
      description: "Public meeting to collect citizen feedback on recent sanitation and water supply improvements.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa07GnFnzoRVcKZj2DLWunXjfS1VBGcecuU2l-yUz5Bh56eiS4fCuKpt7rN0kDTBFMNc8g&usqp=CAU",
      fallbackImage: "https://via.placeholder.com/400x250?text=Image+Unavailable",
      category: "Meeting",
      gallery: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa07GnFnzoRVcKZj2DLWunXjfS1VBGcecuU2l-yUz5Bh56eiS4fCuKpt7rN0kDTBFMNc8g&usqp=CAU",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6pShqlzGmHkY64Vs3gmMwPbGW_MtqX0OSXkXBp1PjLZ91i20E2DN_w-jP-RZZGgf-XGs&usqp=CAU",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyA7_v2riGfhNOQUfoXlUbdr2D_6xxV7G7N4R6FbI8OtIUyUmFz0E3kklgkIWp2IYffvE&usqp=CAU"
      ]
    },
    {
      id: 5,
      title: "Swachh City Cleanliness Drive",
      date: "2024-05-12",
      time: "08:00 AM",
      location: "Necklace Road, Hyderabad",
      description: "Join the T-CAP volunteers and municipal staff in a city-wide cleanliness and awareness drive.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLlV-X_e4gmfg5VjLPfOHaydyqVchMLRrhXK3tHLJfiS5cAnfqxy-jgGf-GgktJSfuTso&usqp=CAU",
      fallbackImage: "https://via.placeholder.com/400x250?text=Image+Unavailable",
      category: "Activity",
      gallery: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLlV-X_e4gmfg5VjLPfOHaydyqVchMLRrhXK3tHLJfiS5cAnfqxy-jgGf-GgktJSfuTso&usqp=CAU",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOOt_Sw4Fb7yvsN4I7mRPO4nCRi3uIKPng8z5tBxrbR7rEr9jD9EpxHVvjQ0GAhQw5V2U&usqp=CAU",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8VtN-Jp1lP0zOECXduFcLkF9eU7Qx_x7hBD6rT0zZTb0XjLxSz5VklbdJ-J5O5vM56J6A&usqp=CAU"
      ]
    }
  ];
  
  
  
  

  return (
    <div className="min-h-screen">
      <main className="relative overflow-hidden">
        <PageHeader
          title="Community Events"
          breadcrumbItems={breadcrumbs}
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