import React, { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'
import './MainLayout.css'

const MainLayout = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    // Check if user is authenticated
    const user = localStorage.getItem('user')
    if (!user) {
      // Redirect to login if not authenticated
      navigate('/login')
    } else {
      setIsAuthenticated(true)
    }
    setIsLoading(false)
  }, [navigate])

  useEffect(() => {
    // Add page transition animation
    const contentElement = document.querySelector('.main-content')
    if (contentElement) {
      contentElement.classList.remove('page-transition-enter-active')
      contentElement.classList.add('page-transition-enter')
      
      setTimeout(() => {
        contentElement.classList.remove('page-transition-enter')
        contentElement.classList.add('page-transition-enter-active')
      }, 10)
    }
  }, [location])

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="main-layout">
      <Sidebar />
      <div className="content-area">
        <Header />
        <main className="main-content page-transition">
          {children}
        </main>
      </div>
    </div>
  )
}

export default MainLayout