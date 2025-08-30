import React from 'react'
import { Package, Hash, MapPin, Box, TrendingUp, AlertCircle } from 'lucide-react'
import { Product, ProductStatus } from '../../types'
import { Badge } from '../../../shared/components/Badge'

interface ProductDetailsProps {
  product: Product
}

const getStatusIcon = (status: ProductStatus) => {
  switch (status) {
    case 'HEALTHY':
      return <TrendingUp className="w-4 h-4 text-green-600" />
    case 'LOW':
      return <AlertCircle className="w-4 h-4 text-yellow-600" />
    case 'CRITICAL':
      return <AlertCircle className="w-4 h-4 text-red-600" />
    default:
      return <Box className="w-4 h-4 text-gray-600" />
  }
}

const getStatusColor = (status: ProductStatus) => {
  switch (status) {
    case 'HEALTHY':
      return 'healthy'
    case 'LOW':
      return 'low'
    case 'CRITICAL':
      return 'critical'
    default:
      return 'default'
  }
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ product }) => {
  const fillRate = Math.round((product.stock / product.demand) * 100)
  const stockRatio = product.stock / product.demand

  return (
    <div className="p-6 space-y-6">
      {/* Product Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Package className="w-8 h-8 text-blue-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
        <div className="flex items-center justify-center gap-2">
          {getStatusIcon(product.status)}
          <Badge variant={getStatusColor(product.status)}>
            {product.status}
          </Badge>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-gray-900">{product.stock.toLocaleString()}</div>
          <div className="text-sm text-gray-600">Current Stock</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-gray-900">{product.demand.toLocaleString()}</div>
          <div className="text-sm text-gray-600">Demand</div>
        </div>
      </div>

      {/* Fill Rate Indicator */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Fill Rate</span>
          <span className="text-lg font-semibold text-gray-900">{fillRate}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${
              fillRate >= 100 ? 'bg-green-500' : fillRate >= 80 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${Math.min(fillRate, 100)}%` }}
          />
        </div>
        <div className="mt-2 text-xs text-gray-500">
          {stockRatio >= 1 
            ? `${Math.round((stockRatio - 1) * 100)}% overstocked`
            : `${Math.round((1 - stockRatio) * 100)}% understocked`
          }
        </div>
      </div>

      {/* Product Information */}
      <div className="space-y-4">
        <h4 className="font-medium text-gray-900">Product Information</h4>
        
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Hash className="w-4 h-4 text-gray-400" />
            <div>
              <div className="text-sm font-medium text-gray-900">SKU</div>
              <div className="text-sm text-gray-600 font-mono">{product.sku}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-gray-400" />
            <div>
              <div className="text-sm font-medium text-gray-900">Warehouse</div>
              <div className="text-sm text-gray-600">{product.warehouse}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Box className="w-4 h-4 text-gray-400" />
            <div>
              <div className="text-sm font-medium text-gray-900">Product ID</div>
              <div className="text-sm text-gray-600 font-mono">{product.id}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Analysis */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-medium text-gray-900 mb-3">Status Analysis</h4>
        <div className="space-y-2 text-sm">
          {product.status === 'HEALTHY' && (
            <p className="text-green-700">
              ✓ Stock levels are sufficient to meet current demand
            </p>
          )}
          {product.status === 'LOW' && (
            <p className="text-yellow-700">
              ⚠️ Stock equals demand - consider restocking soon
            </p>
          )}
          {product.status === 'CRITICAL' && (
            <p className="text-red-700">
              🚨 Stock is below demand - immediate action required
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
