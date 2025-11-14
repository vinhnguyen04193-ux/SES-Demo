import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in (from localStorage)
    console.log('AuthContext initializing...')
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      console.log('Found stored user:', storedUser)
      setUser(JSON.parse(storedUser))
    } else {
      console.log('No stored user found')
    }
    setLoading(false)
  }, [])

  const login = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  const value = {
    user,
    login,
    logout,
    loading
  }

  if (loading) {
    console.log('AuthContext still loading...')
    return <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="text-xl font-bold">読み込み中...</div>
    </div>
  }

  console.log('AuthContext loaded, user:', user)
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
