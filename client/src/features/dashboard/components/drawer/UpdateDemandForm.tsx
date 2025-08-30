import React, { useState } from 'react'
import { useMutation } from '@apollo/client'
import { TrendingUp, AlertCircle, CheckCircle } from 'lucide-react'
import { Product } from '../../types'
import { UPDATE_PRODUCT_DEMAND, UpdateProductDemandInput } from '../../graphql/mutations'
import { Button } from '../../../shared/components/Button'
import { Input } from '../../../shared/components/Input'
import { useDrawer } from '../../context/DrawerContext'

interface UpdateDemandFormProps {
    product: Product
}

export const UpdateDemandForm: React.FC<UpdateDemandFormProps> = ({ product }) => {
    const { closeDrawer, updateProduct } = useDrawer()
    const [newDemand, setNewDemand] = useState(product.demand.toString())
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState(false)

    // Real-time validation function
    const handleDemandChange = (value: string) => {
        // Only allow positive integers
        const cleanValue = value.replace(/[^0-9]/g, '')
        
        // Prevent leading zeros (except single 0)
        if (cleanValue === '0') {
            setNewDemand('')
            return
        }
        
        // Remove leading zeros
        const finalValue = cleanValue.replace(/^0+/, '') || ''
        setNewDemand(finalValue)
    }

    const [updateDemand] = useMutation(UPDATE_PRODUCT_DEMAND, {
        onCompleted: (data) => {
            // Update local state
            updateProduct({
                demand: data.updateProductDemand.demand,
                status: data.updateProductDemand.status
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        setSuccess(false)

             const demandValue = parseInt(newDemand)
     if (isNaN(demandValue) || demandValue < 1) {
       setError('Please enter a valid number greater than 0')
       return
     }

        if (demandValue === product.demand) {
            setError('New demand value must be different from current demand')
            return
        }

        setIsSubmitting(true)

        try {
            const input: UpdateProductDemandInput = {
                productId: product.id,
                newDemand: demandValue
            }

            await updateDemand({ variables: { input } })
        } catch (err) {
            // Error is handled in onError callback
        }
    }

    const handleCancel = () => {
        closeDrawer()
    }

    const currentFillRate = Math.round((product.stock / product.demand) * 100)
    const newFillRate = Math.round((product.stock / parseInt(newDemand) || 1) * 100)

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Update Demand</h3>
                <p className="text-sm text-gray-600">
                    Adjust the expected demand for {product.name}
                </p>
            </div>

            {/* Current Status */}
            <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">Current Status</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <div className="text-gray-600">Current Demand</div>
                        <div className="font-semibold text-gray-900">{product.demand.toLocaleString()}</div>
                    </div>
                    <div>
                        <div className="text-gray-600">Fill Rate</div>
                        <div className="font-semibold text-gray-900">{currentFillRate}%</div>
                    </div>
                </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="newDemand" className="block text-sm font-medium text-gray-700 mb-2">
                        New Demand Value
                    </label>
                                         <Input
                         type="number"
                         value={newDemand}
                         onChange={handleDemandChange}
                         placeholder="Enter new demand value"
                         className="w-full"
                         min={1}
                     />
                     <p className="mt-1 text-xs text-gray-500">
                       Only positive numbers greater than 0 are allowed
                     </p>
                </div>

                {/* Impact Preview */}
                {newDemand && !isNaN(parseInt(newDemand)) && parseInt(newDemand) !== product.demand && (
                    <div className="bg-blue-50 rounded-lg p-4">
                        <h4 className="font-medium text-blue-900 mb-2">Impact Preview</h4>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-blue-700">New Fill Rate:</span>
                                <span className={`font-semibold ${newFillRate >= 100 ? 'text-green-600' :
                                        newFillRate >= 80 ? 'text-yellow-600' : 'text-red-600'
                                    }`}>
                                    {newFillRate}%
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-blue-700">Change:</span>
                                <span className={`font-semibold ${newFillRate > currentFillRate ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                    {newFillRate > currentFillRate ? '+' : ''}{newFillRate - currentFillRate}%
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
                            Demand updated successfully! Closing drawer...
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
                        disabled={isSubmitting || !newDemand || parseInt(newDemand) === product.demand}
                    >
                        {isSubmitting ? 'Updating...' : 'Update Demand'}
                    </Button>
                </div>
            </form>
        </div>
    )
}
