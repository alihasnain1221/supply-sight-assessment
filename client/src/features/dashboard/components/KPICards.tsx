import React from 'react'
import { KPIData } from '../types'

interface KPICardsProps {
  kpis: KPIData
}

export const KPICards: React.FC<KPICardsProps> = ({ kpis }) => {
  const kpiItems = [
    {
      title: 'Total Stock',
      value: kpis.totalStock.toLocaleString(),
      icon: '📦',
      color: 'bg-blue-500'
    },
    {
      title: 'Total Demand',
      value: kpis.totalDemand.toLocaleString(),
      icon: '📊',
      color: 'bg-orange-500'
    },
    {
      title: 'Fill Rate',
      value: `${kpis.fillRate}%`,
      icon: '📈',
      color: 'bg-green-500'
    }
  ]

  return (
    <>
      {kpiItems.map((item, index) => (
        <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className={`w-12 h-12 ${item.color} rounded-lg flex items-center justify-center mr-4`}>
              <span className="text-2xl">{item.icon}</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">{item.title}</p>
              <p className="text-2xl font-bold text-gray-900">{item.value}</p>
            </div>
          </div>
        </div>
      ))}
    </>
  )
}
