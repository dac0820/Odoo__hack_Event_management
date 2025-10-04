import React from 'react'
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import './SmartAnalysis.css'

const SmartAnalysis = () => {
  // Sample data for visualizations
  const expenseCompositionData = [
    { name: 'Meals', value: 35 },
    { name: 'Transportation', value: 25 },
    { name: 'Accommodation', value: 20 },
    { name: 'Office Supplies', value: 10 },
    { name: 'Other', value: 10 }
  ]

  const financialTrendsData = [
    { month: 'Jan', expenses: 12500 },
    { month: 'Feb', expenses: 15200 },
    { month: 'Mar', expenses: 13800 },
    { month: 'Apr', expenses: 14700 },
    { month: 'May', expenses: 16200 },
    { month: 'Jun', expenses: 14900 }
  ]

  const budgetVsActualData = [
    { category: 'Meals', budget: 5000, actual: 4200 },
    { category: 'Transportation', budget: 3000, actual: 3800 },
    { category: 'Accommodation', budget: 8000, actual: 7500 },
    { category: 'Office Supplies', budget: 2000, actual: 1800 }
  ]

  const COLORS = ['#3498db', '#27ae60', '#f39c12', '#e74c3c', '#9b59b6']

  return (
    <div className="smart-analysis">
      <div className="analysis-header">
        <h2>Smart Analysis Dashboard</h2>
        <p>Business intelligence and analytics for expense management</p>
      </div>

      <div className="dashboard-grid">
        <div className="chart-card">
          <h3>Expense Composition</h3>
          <div className="chart-container pie-container">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expenseCompositionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {expenseCompositionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p className="chart-description">
            Distribution of expenses across different categories.
          </p>
        </div>

        <div className="chart-card">
          <h3>Financial Trends</h3>
          <div className="chart-container line-container">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={financialTrendsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="expenses" 
                  stroke="#3498db" 
                  activeDot={{ r: 8 }} 
                  name="Operating Expenses"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="chart-description">
            Month-over-Month changes in operating expenses.
          </p>
        </div>

        <div className="chart-card">
          <h3>Budget vs. Actuals</h3>
          <div className="chart-container bar-container">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={budgetVsActualData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="budget" fill="#3498db" name="Budgeted" />
                <Bar dataKey="actual" fill="#27ae60" name="Actual" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="chart-description">
            Comparison of budget allocation against actual spending by category.
          </p>
        </div>
      </div>
    </div>
  )
}

export default SmartAnalysis