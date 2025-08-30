import React from 'react'
import { Dashboard } from './features/dashboard'
import { ErrorBoundary } from './features/shared/components/ErrorBoundary'

function App() {
  return (
    <ErrorBoundary>
      <Dashboard />
    </ErrorBoundary>
  )
}

export default App
