import { LucideIcon } from 'lucide-react'

interface DashboardCardProps {
  title: string;
  Icon: LucideIcon;
  value: string;
  subtitle?: string;
  color?: string;
}

export function DashboardCard({ title, Icon, value, subtitle, color = "text-blue-600" }: DashboardCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
          <p className={`text-2xl font-bold ${color} mt-1`}>{value}</p>
          {subtitle && <p className="text-gray-400 text-xs mt-1">{subtitle}</p>}
        </div>
        <div className={`${color} opacity-20`}>
          <Icon size={40} />
        </div>
      </div>
    </div>
  )
}
