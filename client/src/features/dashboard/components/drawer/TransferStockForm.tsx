import React, { useState, useEffect } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { Truck, AlertCircle, CheckCircle, MapPin } from 'lucide-react'
import { Product } from '../../types'
import { TRANSFER_STOCK, TransferStockInput } from '../../graphql/mutations'
import { GET_WAREHOUSES } from '../../graphql/queries'
import { Button } from '../../../shared/components/Button'
import { Input } from '../../../shared/components/Input'
import { useDrawer } from '../../context/DrawerContext'

interface TransferStockFormProps {
  product: Product
}

export const TransferStockForm: React.FC<TransferStockFormProps> = ({ product }) => {
  const { closeDrawer, updateProduct } = useDrawer()
  const [toWarehouse, setToWarehouse] = useState('')
  const [quantity, setQuantity] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  // Real-time validation function
  const handleQuantityChange = (value: string) => {
    // Only allow positive integers
    const cleanValue = value.replace(/[^0-9]/g, '')
    
    // Prevent leading zeros (except single 0)
    if (cleanValue === '0') {
      setQuantity('')
      return
    }
    
    // Remove leading zeros
    const finalValue = cleanValue.replace(/^0+/, '') || ''
    
    // Check if value exceeds max transferable
    const numValue = parseInt(finalValue)
    if (numValue > maxTransferable) {
      setQuantity(maxTransferable.toString())
    } else {
      setQuantity(finalValue)
    }
  }

  // Fetch available warehouses
  const { data: warehousesData, loading: warehousesLoading } = useQuery(GET_WAREHOUSES)

  const [transferStock] = useMutation(TRANSFER_STOCK, {
    onCompleted: (data) => {
      // Update local state with the updated source product
      updateProduct({
        stock: data.transferStock.stock,
        status: data.transferStock.status
      })
      setSuccess(true)
      setIsSubmitting(false)
      
      // Close drawer after success
      setTimeout(() => {
        closeDrawer()
      }, 1500)
    },
    onError: (error) => {
      setError(error.message)
      setIsSubmitting(false)
    },
    refetchQueries: [
      'GetDashboardData',
      'GetProducts'
    ]
  })

  // Filter out current warehouse from destination options
  const availableWarehouses = warehousesData?.warehouses?.filter(
    (warehouse: string) => warehouse !== product.warehouse
  ) || []

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(false)

    const quantityValue = parseInt(quantity)
    if (isNaN(quantityValue) || quantityValue <= 0) {
      setError('Please enter a valid positive quantity')
      return
    }

    if (quantityValue > product.stock) {
      setError('Transfer quantity cannot exceed available stock')
      return
    }

    if (!toWarehouse) {
      setError('Please select a destination warehouse')
      return
    }

    if (toWarehouse === product.warehouse) {
      setError('Destination warehouse must be different from current warehouse')
      return
    }

    setIsSubmitting(true)

    try {
      const input: TransferStockInput = {
        productId: product.id,
        fromWarehouse: product.warehouse,
        toWarehouse,
        quantity: quantityValue
      }

      await transferStock({ variables: { input } })
    } catch (err) {
      // Error is handled in onError callback
    }
  }

  const handleCancel = () => {
    closeDrawer()
  }

  const maxTransferable = Math.min(product.stock, product.stock - 1) // Keep at least 1 in current warehouse

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <Truck className="w-6 h-6 text-green-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Transfer Stock</h3>
        <p className="text-sm text-gray-600">
          Move inventory from {product.warehouse} to another warehouse
        </p>
      </div>

      {/* Current Status */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-medium text-gray-900 mb-3">Current Status</h4>
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Current Warehouse:</span>
            <span className="font-semibold text-gray-900">{product.warehouse}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Available Stock:</span>
            <span className="font-semibold text-gray-900">{product.stock.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Max Transferable:</span>
            <span className="font-semibold text-gray-900">{maxTransferable.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="toWarehouse" className="block text-sm font-medium text-gray-700 mb-2">
            Destination Warehouse
          </label>
          <select
            id="toWarehouse"
            value={toWarehouse}
            onChange={(e) => setToWarehouse(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
            disabled={warehousesLoading}
          >
            <option value="">Select destination warehouse</option>
            {availableWarehouses.map((warehouse: string) => (
              <option key={warehouse} value={warehouse}>
                {warehouse}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">
            Transfer Quantity
          </label>
                                                                                                                                                                               <Input
               type="number"
               value={quantity}
               onChange={handleQuantityChange}
               placeholder={`Max: ${maxTransferable.toLocaleString()}`}
               className="w-full"
               min={1}
               max={maxTransferable}
             />
          <p className="mt-1 text-xs text-gray-500">
            Maximum transferable: {maxTransferable.toLocaleString()} units
          </p>
        </div>

        {/* Transfer Preview */}
        {quantity && toWarehouse && !isNaN(parseInt(quantity)) && (
          <div className="bg-green-50 rounded-lg p-4">
            <h4 className="font-medium text-green-900 mb-2">Transfer Preview</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-green-700">From:</span>
                <span className="font-semibold text-green-900">{product.warehouse}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-green-700">To:</span>
                <span className="font-semibold text-green-900">{toWarehouse}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-green-700">Quantity:</span>
                <span className="font-semibold text-green-900">{parseInt(quantity).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-green-700">Remaining in {product.warehouse}:</span>
                <span className="font-semibold text-green-900">
                  {(product.stock - parseInt(quantity)).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <span className="text-sm text-red-700">{error}</span>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
            <span className="text-sm text-green-700">
              Stock transferred successfully! Closing drawer...
            </span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={handleCancel}
            className="flex-1"
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            className="flex-1"
            disabled={
              isSubmitting || 
              !toWarehouse || 
              !quantity || 
              parseInt(quantity) <= 0 || 
              parseInt(quantity) > maxTransferable
            }
          >
            {isSubmitting ? 'Transferring...' : 'Transfer Stock'}
          </Button>
        </div>
      </form>
    </div>
  )
}
