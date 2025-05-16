'use client'

import { useLanguage } from '../../contexts/LanguageContext'

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <button
      onClick={() => setLanguage(language === 'en' ? 'te' : 'en')}
      className="fixed top-4 right-4 px-4 py-2 bg-white rounded-md shadow-sm hover:shadow-md transition-shadow duration-200 text-gray-700 hover:text-gray-900"
    >
      {language === 'en' ? 'తెలుగు' : 'English'}
    </button>
  )
}
