import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import { AuthProvider, useAuth } from './context/AuthContext'

// Protected Route Component
function ProtectedRoute({ children }) {
  const { user } = useAuth()
  
  if (!user) {
    return <Navigate to="/login" replace />
  }
  
  return children
}

// Home redirect component
function Home() {
  const { user } = useAuth()
  
  console.log('Home component, user:', user)
  
  if (!user) {
    return <Navigate to="/login" replace />
  }
  
  return <Navigate to="/dashboard" replace />
}

function AppRoutes() {
  const { user } = useAuth()
  
  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Home />} />
      <Route path="/" element={<Home />} />
      
      {/* Dashboard and all features */}
      <Route path="/dashboard/*" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      
      {/* Catch all */}
      <Route path="*" element={<Home />} />
    </Routes>
  )
}

function App() {
  console.log('App component rendering')
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <div style={{ minHeight: '100vh', background: '#f0f0f0' }}>
          <AppRoutes />
        </div>
      </AuthProvider>
    </Router>
  )
}

export default App
