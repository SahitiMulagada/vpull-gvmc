import { useRouter } from 'next/navigation'
import { Plus, Building2, CreditCard } from 'lucide-react'
import { useCitizen } from '@/contexts/CitizenContext'
import type { CitizenSection } from '@/contexts/CitizenContext'

interface QuickActionCardsProps {
  selectedCard: CitizenSection
  onCardSelect: (section: CitizenSection) => void
}

export function QuickActionCards({ selectedCard, onCardSelect }: QuickActionCardsProps) {
  const router = useRouter()

  const getCardStyle = (cardType: string) => {
    const baseStyle = "p-6 bg-white rounded-xl transition-all duration-200 cursor-pointer"
    return `${baseStyle} ${
      selectedCard === cardType
        ? "shadow-md border-2 border-blue-500"
        : "shadow-sm hover:shadow-md border border-gray-100"
    }`
  }

  const handleCardClick = (section: CitizenSection) => {
    onCardSelect(section)
    router.push(`/citizen/${section}`)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div
        className={getCardStyle('grievances')}
        onClick={() => handleCardClick('grievances')}
        role="button"
        tabIndex={0}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Grievance</h3>
            <p className="text-sm text-gray-600 mt-1">Report an issue or complaint</p>
          </div>
          <Plus className="w-8 h-8 text-blue-500" />
        </div>
      </div>

      <div
        className={getCardStyle('services')}
        onClick={() => handleCardClick('services')}
        role="button"
        tabIndex={0}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Online Services</h3>
            <p className="text-sm text-gray-600 mt-1">Apply for municipal services</p>
          </div>
          <Building2 className="w-8 h-8 text-green-500" />
        </div>
      </div>

      <div
        className={getCardStyle('payments')}
        onClick={() => handleCardClick('payments')}
        role="button"
        tabIndex={0}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Online Payments</h3>
            <p className="text-sm text-gray-600 mt-1">Pay taxes and fees</p>
          </div>
          <CreditCard className="w-8 h-8 text-purple-500" />
        </div>
      </div>
    </div>
  )
}