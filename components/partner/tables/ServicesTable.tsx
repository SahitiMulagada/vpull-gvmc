import Link from "next/link"
import { Home, Droplets, FileText, MessageSquare, Heart, Wrench, Building, MapPin, Search } from "lucide-react"
import React, { useState, useMemo } from "react"

interface Service {
  name: string
  icon: React.ReactNode
  subItems: { name: string; url: string }[]
}

const services: Service[] = [
  {
    name: "Property Tax",
    icon: <Home className="w-8 h-8 text-blue-600" />,
    subItems: [
      { name: "Pay Property Tax", url: "/property-tax/pay" },
      { name: "View Property Tax History", url: "/property-tax/history" },
      { name: "Property Tax Calculator", url: "/property-tax/calculator" },
      { name: "Update Property Details", url: "/property-tax/update" },
    ],
  },
  {
    name: "Land Tax",
    icon: <MapPin className="w-8 h-8 text-green-600" />,
    subItems: [
      { name: "Calculate Land Tax", url: "/land-tax/calculate" },
      { name: "Pay Land Tax", url: "/land-tax/pay" },
      { name: "Land Tax History", url: "/land-tax/history" },
      { name: "Update Land Details", url: "/land-tax/update" },
    ],
  },
  {
    name: "Water Charges",
    icon: <Droplets className="w-8 h-8 text-cyan-600" />,
    subItems: [
      { name: "View Water Bill", url: "/water-charges/bill" },
      { name: "Pay Water Charges", url: "/water-charges/pay" },
      { name: "Water Usage History", url: "/water-charges/history" },
      { name: "Report Water Issue", url: "/water-charges/report" },
    ],
  },
  {
    name: "Water & Sewerage",
    icon: <Wrench className="w-8 h-8 text-indigo-600" />,
    subItems: [
      { name: "New Connection Application", url: "/water-sewerage/new-connection" },
      { name: "Check Application Status", url: "/water-sewerage/status" },
      { name: "Maintenance Request", url: "/water-sewerage/maintenance" },
      { name: "Pay Connection Charges", url: "/water-sewerage/charges" },
      { name: "Download Forms", url: "/water-sewerage/forms" },
    ],
  },
  {
    name: "Trade Licenses",
    icon: <FileText className="w-8 h-8 text-yellow-600" />,
    subItems: [
      { name: "Apply for Trade License", url: "/trade-license/apply" },
      { name: "Renew Trade License", url: "/trade-license/renew" },
      { name: "Check License Status", url: "/trade-license/status" },
      { name: "Trade License Directory", url: "/trade-license/directory" },
    ],
  },
  {
    name: "Advertisement Tax",
    icon: <MessageSquare className="w-8 h-8 text-purple-600" />,
    subItems: [
      { name: "Calculate Ad Tax", url: "/ad-tax/calculate" },
      { name: "Pay Advertisement Tax", url: "/ad-tax/pay" },
      { name: "Ad Space Booking", url: "/ad-tax/booking" },
      { name: "Ad Guidelines", url: "/ad-tax/guidelines" },
    ],
  },
  {
    name: "Marriage Registrations",
    icon: <Heart className="w-8 h-8 text-red-600" />,
    subItems: [
      { name: "Register Marriage", url: "/marriage/register" },
      { name: "Get Marriage Certificate", url: "/marriage/certificate" },
      { name: "Update Marriage Details", url: "/marriage/update" },
      { name: "Marriage Laws", url: "/marriage/laws" },
      { name: "FAQ", url: "/marriage/faq" },
    ],
  },
  {
    name: "Sewerage Connection",
    icon: <Building className="w-8 h-8 text-orange-600" />,
    subItems: [
      { name: "Apply for Connection", url: "/sewerage/apply" },
      { name: "Check Connection Status", url: "/sewerage/status" },
      { name: "Pay Sewerage Charges", url: "/sewerage/charges" },
      { name: "Report Sewerage Issue", url: "/sewerage/report" },
      { name: "Sewerage Map", url: "/sewerage/map" },
    ],
  },
]

const ServiceCard = ({ service }: { service: Service }) => {
  // Function to get icon background and shadow colors
  const getIconStyles = (name: string) => {
    const styles = {
      "Property Tax": {
        bg: "bg-emerald-400",
        shadow: "3px 3px 3px rgba(16, 185, 129, 0.5)",
        iconColor: "text-emerald-50",
        cardShadow: "rgba(16, 185, 129, 0.15) 0px 8px 8px 0px, rgba(16, 185, 129, 0.3) 3px 3px 3px"
      },
      "Land Tax": {
        bg: "bg-amber-400",
        shadow: "3px 3px 3px rgba(251, 191, 36, 0.5)",
        iconColor: "text-amber-50",
        cardShadow: "rgba(251, 191, 36, 0.15) 0px 8px 8px 0px, rgba(251, 191, 36, 0.3) 3px 3px 3px"
      },
      "Water Charges": {
        bg: "bg-sky-400",
        shadow: "3px 3px 3px rgba(14, 165, 233, 0.5)",
        iconColor: "text-sky-50",
        cardShadow: "rgba(14, 165, 233, 0.15) 0px 8px 8px 0px, rgba(14, 165, 233, 0.3) 3px 3px 3px"
      },
      "Water & Sewerage": {
        bg: "bg-indigo-400",
        shadow: "3px 3px 3px rgba(99, 102, 241, 0.5)",
        iconColor: "text-indigo-50",
        cardShadow: "rgba(99, 102, 241, 0.15) 0px 8px 8px 0px, rgba(99, 102, 241, 0.3) 3px 3px 3px"
      },
      "Trade Licenses": {
        bg: "bg-yellow-400",
        shadow: "3px 3px 3px rgba(234, 179, 8, 0.5)",
        iconColor: "text-yellow-50",
        cardShadow: "rgba(234, 179, 8, 0.15) 0px 8px 8px 0px, rgba(234, 179, 8, 0.3) 3px 3px 3px"
      },
      "Advertisement Tax": {
        bg: "bg-purple-400",
        shadow: "3px 3px 3px rgba(168, 85, 247, 0.5)",
        iconColor: "text-purple-50",
        cardShadow: "rgba(168, 85, 247, 0.15) 0px 8px 8px 0px, rgba(168, 85, 247, 0.3) 3px 3px 3px"
      },
      "Marriage Registrations": {
        bg: "bg-pink-400",
        shadow: "3px 3px 3px rgba(236, 72, 153, 0.5)",
        iconColor: "text-pink-50",
        cardShadow: "rgba(236, 72, 153, 0.15) 0px 8px 8px 0px, rgba(236, 72, 153, 0.3) 3px 3px 3px"
      },
      "Sewerage Connection": {
        bg: "bg-orange-400",
        shadow: "3px 3px 3px rgba(249, 115, 22, 0.5)",
        iconColor: "text-orange-50",
        cardShadow: "rgba(249, 115, 22, 0.15) 0px 8px 8px 0px, rgba(249, 115, 22, 0.3) 3px 3px 3px"
      }
    };
    return styles[name] || { 
      bg: "bg-blue-400", 
      shadow: "3px 3px 3px rgba(59, 130, 246, 0.5)",
      iconColor: "text-blue-50",
      cardShadow: "rgba(59, 130, 246, 0.15) 0px 8px 8px 0px, rgba(59, 130, 246, 0.3) 3px 3px 3px"
    };
  };

  const iconStyle = getIconStyles(service.name);

  return (
    <div className="group bg-white rounded-[20px] overflow-hidden transition-all duration-300 hover:translate-y-[-2px]"
         style={{
           boxShadow: iconStyle.cardShadow
         }}
    >
      {/* Header section */}
      <div className="p-6 bg-white">
        <div className="flex items-center space-x-4">
          {/* Icon container with ribbon style */}
          <div 
            className={`relative p-3 rounded-2xl ${iconStyle.bg} transform -translate-x-2 group-hover:scale-105 transition-all duration-300`}
            style={{
              boxShadow: iconStyle.shadow
            }}
          >
            <div className={`${iconStyle.iconColor} w-8 h-8 flex items-center justify-center`}>
              {React.cloneElement(service.icon as React.ReactElement, {
                className: `w-8 h-8 ${iconStyle.iconColor} stroke-[1.5]`
              })}
            </div>
          </div>
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold text-gray-800">
              {service.name}
            </h3>
            <div className="flex items-center mt-1 space-x-2">
              <span className="text-sm text-gray-500">
                {service.subItems.length} Services Available
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* List items */}
      <ul className="divide-y divide-gray-100">
        {service.subItems.map((item, index) => (
          <li key={index}>
            <Link 
              href={item.url}
              className="block px-4 py-3 hover:bg-gray-50 transition-all duration-300 group/item"
            >
              <div className="flex items-center justify-between">
                <span className="text-gray-600 group-hover/item:text-blue-600 transition-all duration-300 font-medium">
                  {item.name}
                </span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-400 group-hover/item:text-blue-400 transition-all duration-300 opacity-0 group-hover/item:opacity-100 -translate-x-2 group-hover/item:translate-x-0">
                    View
                  </span>
                  <svg 
                    className="w-5 h-5 text-gray-400 group-hover/item:text-blue-500 transform group-hover/item:translate-x-1 transition-all duration-300" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ServicesTable() {
  const [searchQuery, setSearchQuery] = useState("");

  // Filter services based on search query
  const filteredServices = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return services.filter(service => 
      service.name.toLowerCase().includes(query) ||
      service.subItems.some(item => item.name.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  return (
    <div className="mx-auto bg-gray-50">
      <h1 className="text-4xl font-bold mb-3 text-center text-gray-800">
        Municipal Services
      </h1>
      <p className="text-center text-gray-500 mb-8 max-w-2xl mx-auto">
        Access and manage all your municipal services in one place. Select a service below to get started.
      </p>

      {/* Search Box */}
      <div className="max-w-2xl mx-auto mb-8 px-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border-none bg-white shadow-sm 
                     focus:ring-2 focus:ring-blue-500 focus:outline-none
                     transition-all duration-300"
            style={{
              boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px"
            }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-3 flex items-center"
            >
              <span className="text-gray-400 hover:text-gray-600">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </div>

      {/* No Results Message */}
      {filteredServices.length === 0 && (
        <div className="text-center text-gray-500 my-12">
          No services found matching "{searchQuery}"
        </div>
      )}

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-4">
        {filteredServices.map((service, index) => (
          <ServiceCard key={index} service={service} />
        ))}
      </div>
    </div>
  )
}
