import React, { useState } from 'react'
import './PolicyManagement.css'

const PolicyManagement = () => {
  const [policies, setPolicies] = useState([
    { id: 1, category: 'Meals', maxAmount: 50, currency: 'USD', active: true },
    { id: 2, category: 'Transportation', maxAmount: 100, currency: 'USD', active: true },
    { id: 3, category: 'Accommodation', maxAmount: 200, currency: 'USD', active: false }
  ])

  const [showModal, setShowModal] = useState(false)
  const [editingPolicy, setEditingPolicy] = useState(null)
  const [formData, setFormData] = useState({
    category: '',
    maxAmount: '',
    currency: 'USD'
  })

  const categories = ['Meals', 'Transportation', 'Accommodation', 'Office Supplies', 'Travel', 'Entertainment']
  const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD']

  const openModal = (policy = null) => {
    if (policy) {
      setEditingPolicy(policy)
      setFormData({
        category: policy.category,
        maxAmount: policy.maxAmount,
        currency: policy.currency
      })
    } else {
      setEditingPolicy(null)
      setFormData({
        category: '',
        maxAmount: '',
        currency: 'USD'
      })
    }
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingPolicy(null)
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingPolicy) {
      // Update existing policy
      setPolicies(policies.map(policy => 
        policy.id === editingPolicy.id ? { ...policy, ...formData, maxAmount: Number(formData.maxAmount) } : policy
      ))
    } else {
      // Add new policy
      const newPolicy = {
        id: policies.length + 1,
        ...formData,
        maxAmount: Number(formData.maxAmount),
        active: true
      }
      setPolicies([...policies, newPolicy])
    }
    closeModal()
  }

  const togglePolicyStatus = (id) => {
    setPolicies(policies.map(policy => 
      policy.id === id ? { ...policy, active: !policy.active } : policy
    ))
  }

  const deletePolicy = (id) => {
    if (window.confirm('Are you sure you want to delete this policy?')) {
      setPolicies(policies.filter(policy => policy.id !== id))
    }
  }

  return (
    <div className="policy-management">
      <div className="policy-management-header">
        <h2>Policy Management</h2>
        <button className="btn btn-primary" onClick={() => openModal()}>
          Create New Policy
        </button>
      </div>

      <div className="policy-table-container">
        <table className="policy-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Max Amount</th>
              <th>Currency</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {policies.map(policy => (
              <tr key={policy.id}>
                <td>{policy.category}</td>
                <td>${policy.maxAmount}</td>
                <td>{policy.currency}</td>
                <td>
                  <span className={`status-badge ${policy.active ? 'active' : 'inactive'}`}>
                    {policy.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>
                  <button 
                    className="action-btn edit-btn"
                    onClick={() => openModal(policy)}
                  >
                    Edit
                  </button>
                  <button 
                    className={`action-btn ${policy.active ? 'deactivate-btn' : 'activate-btn'}`}
                    onClick={() => togglePolicyStatus(policy.id)}
                  >
                    {policy.active ? 'Deactivate' : 'Activate'}
                  </button>
                  <button 
                    className="action-btn delete-btn"
                    onClick={() => deletePolicy(policy.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingPolicy ? 'Edit Policy' : 'Create New Policy'}</h3>
              <button className="close-btn" onClick={closeModal}>&times;</button>
            </div>
            <form onSubmit={handleSubmit} className="policy-form">
              <div className="form-group">
                <label htmlFor="category">Expense Category</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="maxAmount">Maximum Amount</label>
                <input
                  type="number"
                  id="maxAmount"
                  name="maxAmount"
                  value={formData.maxAmount}
                  onChange={handleInputChange}
                  required
                  min="0"
                  step="0.01"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="currency">Currency</label>
                <select
                  id="currency"
                  name="currency"
                  value={formData.currency}
                  onChange={handleInputChange}
                >
                  {currencies.map(currency => (
                    <option key={currency} value={currency}>{currency}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingPolicy ? 'Update Policy' : 'Create Policy'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default PolicyManagement