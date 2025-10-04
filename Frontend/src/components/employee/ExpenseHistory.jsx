import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../api';
import './ExpenseHistory.css';

const ExpenseHistory = () => {
  const [claims, setClaims] = useState([]);

  useEffect(() => {
    const fetchExpenses = async () => {
      const accessToken = localStorage.getItem('access_token');
      try {
        const response = await fetch(`${API_BASE_URL}/api/expenses/my-expenses`, {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setClaims(data);
        } else {
          console.error('Failed to fetch expenses');
        }
      } catch (error) {
        console.error('Error fetching expenses:', error);
      }
    };

    fetchExpenses();
  }, []);

  const getStatusClass = (status) => {
    switch (status) {
      case 'Approved': return 'status-approved';
      case 'Pending': return 'status-pending';
      case 'Rejected': return 'status-rejected';
      default: return '';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'Approved': return 'Approved';
      case 'Pending': return 'Pending';
      case 'Rejected': return 'Rejected';
      default: return status;
    }
  };

  return (
    <div className="expense-history">
      <div className="history-header">
        <h2>Expense History</h2>
        <p>View and track your submitted expense claims</p>
      </div>

      <div className="history-table-container">
        <table className="history-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {claims.map(claim => (
              <tr key={claim.expense_id}>
                <td>{claim.date}</td>
                <td>{claim.description}</td>
                <td>{claim.currency} {claim.amount.toFixed(2)}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(claim.status)}`}>
                    {getStatusText(claim.status)}
                  </span>
                </td>
                <td>
                  <button className="action-btn view-btn">View Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExpenseHistory;