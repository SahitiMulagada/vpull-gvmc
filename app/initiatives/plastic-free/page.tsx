import PageTitle from '../../../components/common/page-title'
import { Recycle } from 'lucide-react'
import Breadcrumb from '../../../components/common/breadcrumb'

export default function PlasticFreePage() {
  return (
    <div className="min-h-screen bg-white">
      <main className="flex-grow pt-2">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: 'Home' },
              { label: 'Initiatives' },
              { label: 'Plastic Free' }
            ]}
          />
          <PageTitle title="Plastic Free Andhra Pradesh" icon={<Recycle className="w-8 h-8" />} />
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mb-4">About the Initiative</h2>
              <p className="text-gray-700">
                The Plastic Free Andhra Pradesh initiative aims to eliminate single-use plastics and promote sustainable 
                alternatives to create a cleaner and greener environment for future generations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Key Focus Areas</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-medium mb-3">Regulation</h3>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    <li>Ban on single-use plastics</li>
                    <li>Enforcement measures</li>
                    <li>Penalties for violations</li>
                    <li>Policy implementation</li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-medium mb-3">Alternatives</h3>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    <li>Eco-friendly products</li>
                    <li>Cloth bags promotion</li>
                    <li>Biodegradable packaging</li>
                    <li>Reusable containers</li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-medium mb-3">Public Engagement</h3>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    <li>Awareness campaigns</li>
                    <li>Community participation</li>
                    <li>School programs</li>
                    <li>Business partnerships</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Implementation Strategy</h2>
              <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Phase 1: Awareness</h3>
                  <p className="text-gray-600">
                    Comprehensive awareness campaigns and education programs about plastic pollution
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2">Phase 2: Alternatives</h3>
                  <p className="text-gray-600">
                    Introduction and promotion of eco-friendly alternatives to plastic products
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2">Phase 3: Enforcement</h3>
                  <p className="text-gray-600">
                    Implementation of ban on single-use plastics with monitoring and penalties
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Success Stories</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-medium mb-3">Municipal Achievements</h3>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    <li>Plastic-free zones established</li>
                    <li>Reduction in plastic waste</li>
                    <li>Alternative markets created</li>
                    <li>Community participation</li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-medium mb-3">Impact Metrics</h3>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    <li>Tons of plastic waste reduced</li>
                    <li>Number of plastic-free zones</li>
                    <li>Alternative products adopted</li>
                    <li>Behavioral change indicators</li>
                  </ul>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
