import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Header.css'

const Header = () => {
  // Get user info from localStorage
  const [user, setUser] = useState({
    name: 'Guest',
    role: 'guest'
  })
  
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user')) || {
      name: 'Guest',
      role: 'guest'
    }
    setUser(storedUser)
  }, [])

  const handleLogout = () => {
    setIsLoggingOut(true)
    
    // Add animation class before logout
    const headerElement = document.querySelector('.header')
    if (headerElement) {
      headerElement.classList.add('logging-out')
    }
    
    // Remove user from localStorage after animation
    setTimeout(() => {
      localStorage.removeItem('user')
      setIsLoggingOut(false)
      // Redirect to login page
      navigate('/login')
    }, 500)
  }

  // Format role for display
  const formatRole = (role) => {
    switch (role) {
      case 'admin': return 'Administrator'
      case 'manager': return 'Manager'
      case 'employee': return 'Employee'
      default: return 'Guest'
    }
  }

  // Get role color
  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return '#e74c3c'
      case 'manager': return '#3498db'
      case 'employee': return '#27ae60'
      default: return '#95a5a6'
    }
  }

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title animated-slide-in-left">
          ApexExpense Management System
        </h1>
        <div className="user-info animated-slide-in-right">
          <div 
            className="user-avatar"
            style={{ backgroundColor: getRoleColor(user.role) }}
          >
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="user-details">
            <span className="user-name">{user.name}</span>
            <span 
              className="user-role"
              style={{ backgroundColor: getRoleColor(user.role) }}
            >
              {formatRole(user.role)}
            </span>
          </div>
          <button 
            className={`logout-btn ${isLoggingOut ? 'logging-out' : ''}`}
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            {isLoggingOut ? (
              <>
                <span className="logout-spinner"></span>
                Logging out...
              </>
            ) : (
              <>
                <span className="logout-text">Logout</span>
                <span className="logout-icon">→</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header