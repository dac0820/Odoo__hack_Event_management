import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts';
import { API_BASE_URL } from '../../api';
import './Dashboard.css';

const Dashboard = () => {
  const [userRole, setUserRole] = useState('guest');
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    users: [],
    chartData: [],
    approvals: [],
    submissions: 0,
    approved: 0,
    reimbursed: 0,
    pieChartData: [],
    teamAnalytics: [],
    budgetData: [],
    monthlyData: []
  });

  // Sample static data for manager analytics and budget (can be replaced with API data when available)
  const staticTeamAnalytics = [
    { month: 'Jan', approved: 45, rejected: 5, pending: 8 },
    { month: 'Feb', approved: 52, rejected: 3, pending: 12 },
    { month: 'Mar', approved: 38, rejected: 7, pending: 15 },
    { month: 'Apr', approved: 61, rejected: 4, pending: 10 },
    { month: 'May', approved: 48, rejected: 6, pending: 18 },
    { month: 'Jun', approved: 55, rejected: 2, pending: 12 }
  ];

  const staticBudgetData = [
    { category: 'Travel', budget: 15000, spent: 12450, remaining: 2550 },
    { category: 'Equipment', budget: 8000, spent: 6200, remaining: 1800 },
    { category: 'Training', budget: 5000, spent: 3800, remaining: 1200 },
    { category: 'Meals', budget: 3000, spent: 2650, remaining: 350 }
  ];

  const staticMonthlyData = [
    { month: 'Jan', expenses: 1200 },
    { month: 'Feb', expenses: 1800 },
    { month: 'Mar', expenses: 1500 },
    { month: 'Apr', expenses: 2200 },
    { month: 'May', expenses: 1900 },
    { month: 'Jun', expenses: 2400 }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user')) || { role: 'guest' };
    setUserRole(user.role);
    const accessToken = localStorage.getItem('access_token');

    const fetchData = async () => {
      setIsLoading(true);
      try {
        switch (user.role) {
          case 'admin':
            const usersResponse = await fetch(`${API_BASE_URL}/api/admin/users`, {
              headers: { Authorization: `Bearer ${accessToken}` },
            });
            const usersData = await usersResponse.json();

            const rolesData = usersData.reduce((acc, user) => {
              acc[user.role] = (acc[user.role] || 0) + 1;
              return acc;
            }, {});

            const chartData = Object.keys(rolesData).map(role => ({ name: role, users: rolesData[role] }));

            const approvalsResponse = await fetch(`${API_BASE_URL}/api/expenses/pending-approvals`, {
              headers: { Authorization: `Bearer ${accessToken}` },
            });
            const approvalsData = await approvalsResponse.json();

            setStats({ users: usersData, chartData, approvals: approvalsData });
            break;
          case 'manager':
            const managerApprovalsResponse = await fetch(`${API_BASE_URL}/api/expenses/pending-approvals`, {
              headers: { Authorization: `Bearer ${accessToken}` },
            });
            const managerApprovalsData = await managerApprovalsResponse.json();

            setStats({ 
              approvals: managerApprovalsData, 
              teamAnalytics: staticTeamAnalytics, 
              budgetData: staticBudgetData 
            });
            break;
          case 'employee':
            const expensesResponse = await fetch(`${API_BASE_URL}/api/expenses/my-expenses`, {
              headers: { Authorization: `Bearer ${accessToken}` },
            });
            const expensesData = await expensesResponse.json();

            const pending = expensesData.filter(e => e.status === 'Pending').length;
            const approved = expensesData.filter(e => e.status === 'Approved').length;
            const reimbursed = expensesData.filter(e => e.status === 'Approved').reduce((acc, curr) => acc + curr.amount, 0);

            const categoryData = expensesData.reduce((acc, expense) => {
              acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
              return acc;
            }, {});

            const pieChartData = Object.keys(categoryData).map(category => ({ name: category, value: categoryData[category] }));

            setStats({ 
              submissions: pending, 
              approved, 
              reimbursed, 
              pieChartData, 
              monthlyData: staticMonthlyData 
            });
            break;
          default:
            setStats({});
            break;
        }
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      }
      setIsLoading(false);
    };

    fetchData();
  }, []);

  const renderAdminDashboard = () => (
    <div className="admin-dashboard dashboard-grid">
      <h2 className="dashboard-title">Administrator Dashboard</h2>
      <div className="stat-card-large">
        <h3>User Roles Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={stats.chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
            <XAxis dataKey="name" stroke="#666" fontSize={12} />
            <YAxis stroke="#666" fontSize={12} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '8px' }}
            />
            <Legend />
            <Bar dataKey="users" fill="#8884d8" name="Users" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="dashboard-stats">
        <div className="stat-card card">
          <div className="stat-icon">👥</div>
          <h3>Total Users</h3>
          <p className="stat-value">{stats.users.length}</p>
          <div className="stat-trend positive">↑ 12% from last month</div>
        </div>
        <div className="stat-card card">
          <div className="stat-icon">⚙️</div>
          <h3>Pending Workflows</h3>
          <p className="stat-value">0</p>
          <div className="stat-trend negative">↓ 3% from last month</div>
        </div>
        <div className="stat-card card">
          <div className="stat-icon">📝</div>
          <h3>Active Policies</h3>
          <p className="stat-value">0</p>
          <div className="stat-trend positive">↑ 5% from last month</div>
        </div>
      </div>
      <div className="stat-card-large">
        <h3>Recent User Registrations</h3>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {stats.users.slice(0, 5).map(user => (
              <tr key={user.user_id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="stat-card-large">
        <h3>Pending Approvals</h3>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {stats.approvals.map(approval => (
              <tr key={approval.expense_id}>
                <td>{approval.employee_id}</td>
                <td>{approval.amount}</td>
                <td>{approval.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderManagerDashboard = () => (
    <div className="manager-dashboard dashboard-grid">
      <div className="dashboard-header">
        <h2 className="dashboard-title">Manager Dashboard</h2>
        <div className="dashboard-subtitle">Team oversight and approval management</div>
      </div>
      <div className="dashboard-stats">
        <div className="stat-card modern-card urgent-card">
          <div className="stat-icon">⚡</div>
          <div className="stat-content">
            <h3>Urgent Approvals</h3>
            <p className="stat-value">{stats.approvals.length}</p>
            <div className="stat-trend warning">⚠️ {stats.approvals.filter(a => a.priority === 'high').length} urgent</div>
          </div>
        </div>
        <div className="stat-card modern-card team-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Team Members</h3>
            <p className="stat-value">8</p>
            <div className="stat-trend neutral">No change</div>
          </div>
        </div>
        <div className="stat-card modern-card spend-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Monthly Spend</h3>
            <p className="stat-value">${stats.approvals.reduce((acc, curr) => acc + (curr.amount || 0), 0).toLocaleString()}</p>
            <div className="stat-trend positive">↑ 8% from last month</div>
          </div>
        </div>
        <div className="stat-card modern-card efficiency-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Approval Rate</h3>
            <p className="stat-value">92%</p>
            <div className="stat-trend positive">↑ 5% improvement</div>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-container modern-card">
          <h3 className="chart-title">Team Approval Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.teamAnalytics} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
              <XAxis dataKey="month" stroke="#666" fontSize={12} />
              <YAxis stroke="#666" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '8px' }} />
              <Bar dataKey="approved" stackId="a" fill="#27ae60" name="Approved" />
              <Bar dataKey="pending" stackId="a" fill="#f39c12" name="Pending" />
              <Bar dataKey="rejected" stackId="a" fill="#e74c3c" name="Rejected" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-container modern-card">
          <h3 className="chart-title">Expense Categories</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stats.budgetData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="budget"
                label={({ category, budget }) => `${category}: $${budget}`}
              >
                {stats.budgetData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="manager-sections">
        <div className="budget-overview modern-card">
          <h3>Budget Overview</h3>
          <div className="budget-grid">
            {stats.budgetData.map((item, index) => (
              <div key={index} className="budget-item">
                <div className="budget-header">
                  <span className="budget-category">{item.category}</span>
                  <span className="budget-utilization">
                    {Math.round((item.spent / item.budget) * 100)}% used
                  </span>
                </div>
                <div className="budget-bar">
                  <div 
                    className="budget-progress" 
                    style={{ width: `${(item.spent / item.budget) * 100}%` }}
                  ></div>
                </div>
                <div className="budget-amounts">
                  <span className="spent">${item.spent.toLocaleString()}</span>
                  <span className="total">/ ${item.budget.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="approval-queue modern-card">
          <div className="queue-header">
            <h3>Pending Approvals</h3>
            <button className="bulk-action-btn">Bulk Actions</button>
          </div>
          <div className="approval-list">
            {stats.approvals.map((approval, idx) => (
              <div key={idx} className={`approval-item priority-${approval.priority || 'medium'}`}>
                <div className="employee-info">
                  <div className="employee-avatar">{approval.employee_name ? approval.employee_name.split(' ').map(n => n[0]).join('') : 'NA'}</div>
                  <div className="employee-details">
                    <span className="employee-name">{approval.employee_name || 'Unknown'}</span>
                    <span className="expense-type">{approval.expense_type || 'Expense'}</span>
                  </div>
                </div>
                <div className="expense-amount">${approval.amount}</div>
                <div className="submission-date">{approval.date}</div>
                <div className="approval-actions">
                  <button className="approve-btn">✓</button>
                  <button className="reject-btn">✗</button>
                  <button className="details-btn">👁</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="quick-actions modern-card">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button className="action-btn primary">
            <span className="btn-icon">⚡</span>
            Bulk Approve
          </button>
          <button className="action-btn secondary">
            <span className="btn-icon">📊</span>
            Team Analytics
          </button>
          <button className="action-btn success">
            <span className="btn-icon">💼</span>
            Budget Reports
          </button>
          <button className="action-btn warning">
            <span className="btn-icon">⚙️</span>
            Approval Settings
          </button>
        </div>
      </div>
    </div>
  );

  const renderEmployeeDashboard = () => (
    <div className="employee-dashboard dashboard-grid">
      <div className="dashboard-header">
        <h2 className="dashboard-title">Employee Dashboard</h2>
        <div className="dashboard-subtitle">Track your expenses and reimbursements</div>
      </div>
      <div className="dashboard-stats">
        <div className="stat-card modern-card submissions-card">
          <div className="stat-icon">📄</div>
          <div className="stat-content">
            <h3>Pending Submissions</h3>
            <p className="stat-value">{stats.submissions}</p>
            <div className="stat-trend neutral">No change</div>
          </div>
        </div>
        <div className="stat-card modern-card approved-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Approved Claims</h3>
            <p className="stat-value">{stats.approved}</p>
            <div className="stat-trend positive">↑ 2 this month</div>
          </div>
        </div>
        <div className="stat-card modern-card reimbursed-card">
          <div className="stat-icon">💵</div>
          <div className="stat-content">
            <h3>Total Reimbursed</h3>
            <p className="stat-value">${stats.reimbursed.toLocaleString()}</p>
            <div className="stat-trend positive">↑ $450 this month</div>
          </div>
        </div>
      </div>
      <div className="charts-grid">
        <div className="chart-container modern-card">
          <h3 className="chart-title">Personal Expense History</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={stats.monthlyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="employeeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00b894" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#00b894" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
              <XAxis dataKey="month" stroke="#666" fontSize={12} />
              <YAxis stroke="#666" fontSize={12} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '8px' }}
              />
              <Area 
                type="monotone" 
                dataKey="expenses" 
                stroke="#00b894" 
                fillOpacity={1} 
                fill="url(#employeeGradient)" 
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-container modern-card">
          <h3 className="chart-title">Expenses by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={stats.pieChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                {stats.pieChartData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="quick-actions modern-card">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button className="action-btn primary">
            <span className="btn-icon">📄</span>
            Submit New Expense
          </button>
          <button className="action-btn secondary">
            <span className="btn-icon">💼</span>
            View Expense History
          </button>
          <button className="action-btn success">
            <span className="btn-icon">📅</span>
            View Calendar
          </button>
        </div>
      </div>
    </div>
  );

  const renderDashboardContent = () => {
    if (isLoading) {
      return (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading dashboard data...</p>
        </div>
      );
    }

    switch (userRole) {
      case 'admin': return renderAdminDashboard();
      case 'manager': return renderManagerDashboard();
      case 'employee': return renderEmployeeDashboard();
      default:
        return <div className="guest-dashboard"><h2>Welcome to ApexExpense</h2><p>Please log in to access your dashboard.</p></div>;
    }
  };

  return (
    <div className="dashboard">
      {renderDashboardContent()}
    </div>
  );
};

export default Dashboard;
