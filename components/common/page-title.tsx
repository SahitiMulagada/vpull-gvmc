'use client'

import React from 'react'

interface PageTitleProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

const PageTitle = ({ title, subtitle, icon }: PageTitleProps) => {
  return (
    <div className="flex items-start">
      {icon && (
        <div className="mr-3 bg-white/50 rounded-lg p-2 shadow-sm">
          {icon}
        </div>
      )}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
        {subtitle && (
          <p className="mt-1 text-gray-600">{subtitle}</p>
        )}
      </div>
    </div>
  )
}

export default PageTitle;
