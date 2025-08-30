import React, { createContext, useContext, useReducer, ReactNode } from 'react'
import { Product } from '../types'

// Drawer state interface
interface DrawerState {
  isOpen: boolean
  selectedProduct: Product | null
  activeTab: 'details' | 'demand' | 'transfer'
}

// Drawer action types
type DrawerAction =
  | { type: 'OPEN_DRAWER'; payload: Product }
  | { type: 'CLOSE_DRAWER' }
  | { type: 'CHANGE_TAB'; payload: 'details' | 'demand' | 'transfer' }
  | { type: 'UPDATE_PRODUCT'; payload: Partial<Product> }

// Initial state
const initialState: DrawerState = {
  isOpen: false,
  selectedProduct: null,
  activeTab: 'details'
}

// Reducer function
const drawerReducer = (state: DrawerState, action: DrawerAction): DrawerState => {
  switch (action.type) {
    case 'OPEN_DRAWER':
      return {
        ...state,
        isOpen: true,
        selectedProduct: action.payload,
        activeTab: 'details'
      }
    
    case 'CLOSE_DRAWER':
      return {
        ...state,
        isOpen: false,
        selectedProduct: null,
        activeTab: 'details'
      }
    
    case 'CHANGE_TAB':
      return {
        ...state,
        activeTab: action.payload
      }
    
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        selectedProduct: state.selectedProduct 
          ? { ...state.selectedProduct, ...action.payload }
          : null
      }
    
    default:
      return state
  }
}

// Context interface
interface DrawerContextType {
  state: DrawerState
  openDrawer: (product: Product) => void
  closeDrawer: () => void
  changeTab: (tab: 'details' | 'demand' | 'transfer') => void
  updateProduct: (updates: Partial<Product>) => void
}

// Create context
const DrawerContext = createContext<DrawerContextType | undefined>(undefined)

// Provider component
interface DrawerProviderProps {
  children: ReactNode
}

export const DrawerProvider: React.FC<DrawerProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(drawerReducer, initialState)

  const openDrawer = (product: Product) => {
    dispatch({ type: 'OPEN_DRAWER', payload: product })
  }

  const closeDrawer = () => {
    dispatch({ type: 'CLOSE_DRAWER' })
  }

  const changeTab = (tab: 'details' | 'demand' | 'transfer') => {
    dispatch({ type: 'CHANGE_TAB', payload: tab })
  }

  const updateProduct = (updates: Partial<Product>) => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: updates })
  }

  const value: DrawerContextType = {
    state,
    openDrawer,
    closeDrawer,
    changeTab,
    updateProduct
  }

  return (
    <DrawerContext.Provider value={value}>
      {children}
    </DrawerContext.Provider>
  )
}

// Custom hook
export const useDrawer = (): DrawerContextType => {
  const context = useContext(DrawerContext)
  if (context === undefined) {
    throw new Error('useDrawer must be used within a DrawerProvider')
  }
  return context
}
