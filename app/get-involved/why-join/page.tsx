'use client'

import { PageHeader } from '@/components/common/PageHeader'
import { Users, Network, BookOpen, Target, Heart } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}

export default function WhyJoinPage() {
  const benefits = [
    {
      title: 'Networking Opportunities',
      description: 'Connect with urban planners, policy makers, and other stakeholders in Visakhapatnam.',
      icon: Network,
      color: 'bg-blue-50 text-blue-600'
    },
    {
      title: 'Knowledge Sharing',
      description: 'Access and contribute to a growing repository of urban development resources and best practices.',
      icon: BookOpen,
      color: 'bg-purple-50 text-purple-600'
    },
    {
      title: 'Project Participation',
      description: 'Get involved in real urban development projects and initiatives in Visakhapatnam.',
      icon: Target,
      color: 'bg-green-50 text-green-600'
    },
    {
      title: 'Community Impact',
      description: 'Make a tangible difference in shaping the future of Visakhapatnam.',
      icon: Heart,
      color: 'bg-rose-50 text-rose-600'
    }
  ]

  const steps = [
    {
      title: 'Choose Your Role',
      description: 'Select from various categories including Business/Private Sector, NGO, Government, Academic Institution, or Individual Volunteer.',
      color: 'bg-gradient-to-br from-blue-500 to-blue-600'
    },
    {
      title: 'Complete Registration',
      description: 'Fill out the registration form with your details and relevant documentation.',
      color: 'bg-gradient-to-br from-purple-500 to-purple-600'
    },
    {
      title: 'Verification',
      description: 'Our team will verify your information within 2 business days.',
      color: 'bg-gradient-to-br from-green-500 to-green-600'
    },
    {
      title: 'Start Participating',
      description: 'Once approved, start engaging with projects and initiatives that match your interests.',
      color: 'bg-gradient-to-br from-rose-500 to-rose-600'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative">
        <PageHeader
          title="Why Join V-PULL?"
          subtitle="Be part of Visakhapatnam's urban development journey"
          icon={Users}
        />

        <div className="py-12">
          <div className="container mx-auto">
            {/* Benefits Section */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="mb-16 px-4 sm:px-6 lg:px-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Benefits of Joining
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon
                  return (
                    <motion.div
                      key={index}
                      variants={item}
                      className="relative group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="relative bg-white rounded-2xl shadow-sm p-8 transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                        <div className={`inline-flex p-3 rounded-xl ${benefit.color} mb-4`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">
                          {benefit.title}
                        </h3>
                        <p className="text-gray-600 group-hover:text-gray-700">
                          {benefit.description}
                        </p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>

            {/* How to Get Started Section */}
            <div className="bg-white rounded-2xl shadow-sm">
              <div className="px-4 sm:px-6 lg:px-8 py-16">
                <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                  How to Get Started
                </h2>
                <motion.div
                  variants={container}
                  initial="hidden"
                  animate="show"
                  className="relative"
                >
                  <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-rose-200 transform -translate-y-1/2 hidden lg:block" />
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                      <motion.div
                        key={index}
                        variants={item}
                        className="relative"
                      >
                        <div className="flex items-center mb-6 justify-center lg:justify-start">
                          <div className={`flex-shrink-0 h-12 w-12 rounded-full ${step.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                            {index + 1}
                          </div>
                        </div>
                        <div className="text-center lg:text-left">
                          <h3 className="text-xl font-semibold text-gray-900 mb-3">
                            {step.title}
                          </h3>
                          <p className="text-gray-600">
                            {step.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-16 text-center"
                >
                  <Link
                    href="/auth/login?tab=register"
                    className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-xl shadow-lg text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Get Started Now
                  </Link>
                  <p className="mt-6 text-gray-500">
                    Join our community and help shape the future of Visakhapatnam
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
