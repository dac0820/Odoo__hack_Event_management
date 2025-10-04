import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import Dashboard from './components/dashboard/Dashboard';
import WorkflowEditor from './components/admin/WorkflowEditor';
import UserManagement from './components/admin/UserManagement';
import PolicyManagement from './components/admin/PolicyManagement';
import ApprovalQueue from './components/manager/ApprovalQueue';
import SmartAnalysis from './components/manager/SmartAnalysis';
import ExpenseSubmission from './components/employee/ExpenseSubmission';
import ExpenseHistory from './components/employee/ExpenseHistory';
import DynamicCalendar from './components/employee/DynamicCalendar';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('user');
    setIsAuthenticated(!!user);
  }, []);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<MainLayout><Dashboard /></MainLayout>} />
          <Route path="/workflow" element={<MainLayout><WorkflowEditor /></MainLayout>} />
          <Route path="/users" element={<MainLayout><UserManagement /></MainLayout>} />
          <Route path="/policies" element={<MainLayout><PolicyManagement /></MainLayout>} />
          <Route path="/approvals" element={<MainLayout><ApprovalQueue /></MainLayout>} />
          <Route path="/analytics" element={<MainLayout><SmartAnalysis /></MainLayout>} />
          <Route path="/submit" element={<MainLayout><ExpenseSubmission /></MainLayout>} />
          <Route path="/my-expenses" element={<MainLayout><ExpenseHistory /></MainLayout>} />
          <Route path="/calendar" element={<MainLayout><DynamicCalendar /></MainLayout>} />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;