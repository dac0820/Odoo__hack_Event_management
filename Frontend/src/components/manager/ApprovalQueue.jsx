import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../api';
import './ApprovalQueue.css';

const ApprovalQueue = () => {
  const [claims, setClaims] = useState([]);
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [auditComment, setAuditComment] = useState('');

  const fetchPendingExpenses = async () => {
    const accessToken = localStorage.getItem('access_token');
    try {
      const response = await fetch(`${API_BASE_URL}/api/expenses/pending-approvals`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setClaims(data);
      } else {
        console.error('Failed to fetch pending expenses');
      }
    } catch (error) {
      console.error('Error fetching pending expenses:', error);
    }
  };

  useEffect(() => {
    fetchPendingExpenses();
  }, []);

  const viewClaimDetails = (claim) => {
    setSelectedClaim(claim);
    setShowApprovalModal(true);
  };

  const closeApprovalModal = () => {
    setShowApprovalModal(false);
    setSelectedClaim(null);
    setAuditComment('');
  };

  const openRejectionModal = () => {
    setShowApprovalModal(false);
    setShowRejectionModal(true);
  };

  const closeRejectionModal = () => {
    setShowRejectionModal(false);
    setSelectedClaim(null);
    setAuditComment('');
  };

  const handleApprove = async () => {
    const accessToken = localStorage.getItem('access_token');
    try {
      const response = await fetch(`${API_BASE_URL}/api/expenses/${selectedClaim.expense_id}/approve`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (response.ok) {
        fetchPendingExpenses();
        closeApprovalModal();
      } else {
        console.error('Failed to approve expense');
      }
    } catch (error) {
      console.error('Error approving expense:', error);
    }
  };

  const handleReject = async () => {
    const accessToken = localStorage.getItem('access_token');
    try {
      const response = await fetch(`${API_BASE_URL}/api/expenses/${selectedClaim.expense_id}/reject`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (response.ok) {
        fetchPendingExpenses();
        closeRejectionModal();
      } else {
        console.error('Failed to reject expense');
      }
    } catch (error) {
      console.error('Error rejecting expense:', error);
    }
  };

  return (
    <div className="approval-queue">
      <div className="approval-queue-header">
        <h2>Pending Approvals</h2>
        <p>Review and process expense claims awaiting your approval</p>
      </div>

      <div className="claims-table-container">
        <table className="claims-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Submission Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {claims.map(claim => (
              <tr key={claim.expense_id}>
                <td>{claim.employee_id}</td>
                <td>{claim.date}</td>
                <td>{claim.currency} {claim.amount.toFixed(2)}</td>
                <td>{claim.status}</td>
                <td>
                  <button 
                    className="action-btn view-btn"
                    onClick={() => viewClaimDetails(claim)}
                  >
                    Review
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showApprovalModal && selectedClaim && (
        <div className="modal-overlay" onClick={closeApprovalModal}>
          <div className="modal-content large" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Expense Claim Review</h3>
              <button className="close-btn" onClick={closeApprovalModal}>&times;</button>
            </div>
            
            <div className="claim-details">
              <div className="claim-info">
                <h4>Claim Details</h4>
                <div className="info-row">
                  <span>Employee ID:</span>
                  <span>{selectedClaim.employee_id}</span>
                </div>
                <div className="info-row">
                  <span>Submission Date:</span>
                  <span>{selectedClaim.date}</span>
                </div>
                <div className="info-row">
                  <span>Amount:</span>
                  <span>{selectedClaim.currency} {selectedClaim.amount.toFixed(2)}</span>
                </div>
                <div className="info-row">
                  <span>Description:</span>
                  <span>{selectedClaim.description}</span>
                </div>
              </div>
              
              <div className="approval-actions">
                <button className="btn btn-danger" onClick={openRejectionModal}>
                  Reject Claim
                </button>
                <button className="btn btn-success" onClick={handleApprove}>
                  Approve Claim
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showRejectionModal && selectedClaim && (
        <div className="modal-overlay" onClick={closeRejectionModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Reject Expense Claim</h3>
              <button className="close-btn" onClick={closeRejectionModal}>&times;</button>
            </div>
            
            <div className="rejection-form">
              <p>Are you sure you want to reject this expense claim?</p>
              
              <div className="form-actions">
                <button className="btn btn-secondary" onClick={closeRejectionModal}>
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={handleReject}>
                  Confirm Rejection
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApprovalQueue;