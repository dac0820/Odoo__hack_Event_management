import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const [activeItem, setActiveItem] = useState('');
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem('user')) || { role: 'guest' };
  const userRole = user.role;

  useEffect(() => {
    const path = location.pathname;
    if (path.includes('dashboard')) setActiveItem('dashboard');
    else if (path.includes('workflow')) setActiveItem('workflow');
    else if (path.includes('users')) setActiveItem('users');
    else if (path.includes('policies')) setActiveItem('policies');
    else if (path.includes('approvals')) setActiveItem('approvals');
    else if (path.includes('analytics')) setActiveItem('analytics');
    else if (path.includes('submit')) setActiveItem('submit');
    else if (path.includes('my-expenses')) setActiveItem('my-expenses');
    else if (path.includes('calendar')) setActiveItem('calendar');
  }, [location]);

  const getMenuItems = () => {
    switch (userRole) {
      case 'Admin':
        return [
          { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: '📊' },
          { id: 'users', label: 'User Management', path: '/users', icon: '👥' },
        ];
      case 'Manager':
        return [
          { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: '📊' },
          { id: 'approvals', label: 'Approval Queue', path: '/approvals', icon: '✅' },
        ];
      case 'Employee':
        return [
          { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: '📊' },
          { id: 'submit', label: 'Submit Expense', path: '/submit', icon: '📄' },
          { id: 'my-expenses', label: 'My Expenses', path: '/my-expenses', icon: '💼' },
        ];
      default:
        return [
          { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: '📊' },
        ];
    }
  };

  const handleNavigation = (path, id) => {
    const prevActive = document.querySelector('.nav-link.active');
    if (prevActive) {
      prevActive.classList.remove('active');
      prevActive.classList.add('deactivating');
    }
    
    setTimeout(() => {
      setActiveItem(id);
      navigate(path);
    }, 150);
  };

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'Admin': return '#e74c3c';
      case 'Manager': return '#3498db';
      case 'Employee': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="logo">
        <h2 className="logo-text">ApexExpense</h2>
        <div 
          className="role-indicator"
          style={{ backgroundColor: getRoleColor(userRole) }}
        >
          {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
        </div>
        <button className="toggle-btn" onClick={toggleSidebar}>
          {isCollapsed ? '▶' : '◀'}
        </button>
      </div>
      <nav className="navigation">
        <ul>
          {getMenuItems().map(item => (
            <li key={item.id} className="nav-item">
              <button 
                className={`nav-link ${activeItem === item.id ? 'active' : ''}`}
                onClick={() => handleNavigation(item.path, item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                {!isCollapsed && (
                  <span className="nav-label">{item.label}</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;