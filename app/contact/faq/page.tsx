'use client'

import { HelpCircle } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'

export default function FAQPage() {
  return (
    <div className="">
      <main className="flex-grow pt-20">
        <PageHeader
          title="Frequently Asked Questions"
          icon={HelpCircle}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'Contact' },
            { label: 'FAQ' }
          ]}
        />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {/* General Questions */}
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">General Questions</h2>
                <div className="space-y-4">
                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">What is V-PULL?</h3>
                    <p className="text-gray-600">
                      V-PULL (Vizag Prajamukhi Urban Living Lab) is an initiative that brings together citizens, government, academia, and industry to co-create innovative solutions for urban challenges in Visakhapatnam.
                    </p>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">How can I get involved with V-PULL?</h3>
                    <p className="text-gray-600">
                      There are multiple ways to get involved: you can submit innovative ideas, volunteer for projects, participate in workshops, or become a stakeholder. Visit our Get Involved section for more details.
                    </p>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">What kind of projects does V-PULL work on?</h3>
                    <p className="text-gray-600">
                      V-PULL focuses on urban sustainability, smart governance, social innovation, and climate action projects that improve the quality of life in Visakhapatnam.
                    </p>
                  </div>
                </div>
              </section>

              {/* Project Related */}
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Project Related</h2>
                <div className="space-y-4">
                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">How are projects selected?</h3>
                    <p className="text-gray-600">
                      Projects are selected through a transparent evaluation process considering factors like feasibility, impact, sustainability, and alignment with city priorities.
                    </p>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Can I propose a project?</h3>
                    <p className="text-gray-600">
                      Yes! We welcome project proposals from all stakeholders. You can submit your ideas through our Submit Ideas page in the Get Involved section.
                    </p>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">How long does a typical project take?</h3>
                    <p className="text-gray-600">
                      Project timelines vary depending on scope and complexity. Typically, projects run from 3-12 months, including planning, implementation, and evaluation phases.
                    </p>
                  </div>
                </div>
              </section>

              {/* Technical Support */}
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Technical Support</h2>
                <div className="space-y-4">
                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">How can I access V-PULL's data and tools?</h3>
                    <p className="text-gray-600">
                      Our data and tools are available in the Resources section. You may need to register for certain datasets or tools. Contact our support team for access requests.
                    </p>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">I'm having technical issues. Who do I contact?</h3>
                    <p className="text-gray-600">
                      For technical support, please email vizag.prajamukhi.ull@gmail.com or use the contact form on our Contact Information page. Our team typically responds within 2 business days.
                    </p>
                  </div>
                </div>
              </section>

              {/* Still Have Questions? */}
              <div className="bg-blue-50 rounded-lg p-6 mt-8">
                <h2 className="text-xl font-semibold text-blue-900 mb-2">Still Have Questions?</h2>
                <p className="text-blue-700 mb-4">
                  Can't find the answer you're looking for? Please reach out to our support team.
                </p>
                <div className="flex space-x-4">
                  <a
                    href="/contact"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Contact Us
                  </a>
                  <a
                    href="mailto:vizag.prajamukhi.ull@gmail.com"
                    className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Email Support
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
