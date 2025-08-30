import React, { useEffect } from 'react'
import { X, Package, BarChart3, Truck } from 'lucide-react'
import { useDrawer } from '../context/DrawerContext'
import { ProductDetails } from './drawer/ProductDetails'
import { UpdateDemandForm } from './drawer/UpdateDemandForm'
import { TransferStockForm } from './drawer/TransferStockForm'

export const ProductDetailDrawer: React.FC = () => {
  const { state, closeDrawer, changeTab } = useDrawer()

  // Close drawer on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && state.isOpen) {
        closeDrawer()
      }
    }

    if (state.isOpen) {
      document.addEventListener('keydown', handleEscape)
      // Prevent body scroll when drawer is open
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [state.isOpen, closeDrawer])

  if (!state.isOpen || !state.selectedProduct) {
    return null
  }

  const tabs = [
    { id: 'details', label: 'Details', icon: Package },
    { id: 'demand', label: 'Update Demand', icon: BarChart3 },
    { id: 'transfer', label: 'Transfer Stock', icon: Truck }
  ] as const

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
        onClick={closeDrawer}
        aria-hidden="true"
      />
      
      {/* Drawer */}
      <div
        className={`
          fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50
          transform transition-transform duration-300 ease-in-out
          ${state.isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 id="drawer-title" className="text-lg font-semibold text-gray-900">
            Product Details
          </h2>
          <button
            onClick={closeDrawer}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close drawer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = state.activeTab === tab.id
            
            return (
              <button
                key={tab.id}
                onClick={() => changeTab(tab.id)}
                className={`
                  flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium
                  transition-colors duration-200
                  ${isActive
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }
                `}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {state.activeTab === 'details' && (
            <ProductDetails product={state.selectedProduct} />
          )}
          {state.activeTab === 'demand' && (
            <UpdateDemandForm product={state.selectedProduct} />
          )}
          {state.activeTab === 'transfer' && (
            <TransferStockForm product={state.selectedProduct} />
          )}
        </div>
      </div>
    </>
  )
}
