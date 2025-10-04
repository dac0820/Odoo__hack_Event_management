import React, { useState } from 'react';
import { API_BASE_URL } from '../../api';
import './ExpenseSubmission.css';

const ExpenseSubmission = () => {
  const [lineItems, setLineItems] = useState([
    { id: 1, date: '', category: '', description: '', amount: '', currency: 'USD', receipt: null }
  ]);

  const categories = ['Meals', 'Transportation', 'Accommodation', 'Office Supplies', 'Travel', 'Entertainment', 'Other'];
  const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD'];

  const addLineItem = () => {
    const newItem = {
      id: lineItems.length + 1,
      date: '',
      category: '',
      description: '',
      amount: '',
      currency: 'USD',
      receipt: null
    };
    setLineItems([...lineItems, newItem]);
  };

  const removeLineItem = (id) => {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter(item => item.id !== id));
    }
  };

  const updateLineItem = (id, field, value) => {
    setLineItems(lineItems.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const handleFileChange = (id, file) => {
    setLineItems(lineItems.map(item => 
      item.id === id ? { ...item, receipt: file } : item
    ));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const accessToken = localStorage.getItem('access_token');

    for (const item of lineItems) {
      try {
        const response = await fetch(`${API_BASE_URL}/api/expenses`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
          },
          body: JSON.stringify(item),
        });

        if (!response.ok) {
          throw new Error('Failed to submit expense');
        }
      } catch (error) {
        console.error('Error submitting expense:', error);
        alert('Failed to submit one or more expenses. Please try again.');
        return;
      }
    }

    alert('Expense claim submitted successfully!');
    setLineItems([
      { id: 1, date: '', category: '', description: '', amount: '', currency: 'USD', receipt: null }
    ]);
  };

  return (
    <div className="expense-submission">
      <div className="submission-header">
        <h2>Submit Expense Claim</h2>
        <p>Complete the form below to submit your expense claim for approval</p>
      </div>

      <form onSubmit={handleSubmit} className="expense-form">
        <div className="form-section">
          <h3>Expense Details</h3>
          
          {lineItems.map((item, index) => (
            <div key={item.id} className="line-item">
              <div className="line-item-header">
                <h4>Expense Item {index + 1}</h4>
                {lineItems.length > 1 && (
                  <button 
                    type="button"
                    className="remove-item-btn"
                    onClick={() => removeLineItem(item.id)}
                  >
                    Remove
                  </button>
                )}
              </div>
              
              <div className="line-item-grid">
                <div className="form-group">
                  <label htmlFor={`date-${item.id}`}>Date <span className="required">*</span></label>
                  <input
                    type="date"
                    id={`date-${item.id}`}
                    value={item.date}
                    onChange={(e) => updateLineItem(item.id, 'date', e.target.value)}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor={`category-${item.id}`}>Category <span className="required">*</span></label>
                  <select
                    id={`category-${item.id}`}
                    value={item.category}
                    onChange={(e) => updateLineItem(item.id, 'category', e.target.value)}
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group full-width">
                  <label htmlFor={`description-${item.id}`}>Description <span className="required">*</span></label>
                  <input
                    type="text"
                    id={`description-${item.id}`}
                    placeholder="Enter expense description"
                    value={item.description}
                    onChange={(e) => updateLineItem(item.id, 'description', e.target.value)}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor={`amount-${item.id}`}>Amount <span className="required">*</span></label>
                  <input
                    type="number"
                    id={`amount-${item.id}`}
                    placeholder="0.00"
                    value={item.amount}
                    onChange={(e) => updateLineItem(item.id, 'amount', e.target.value)}
                    required
                    step="0.01"
                    min="0"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor={`currency-${item.id}`}>Currency <span className="required">*</span></label>
                  <select
                    id={`currency-${item.id}`}
                    value={item.currency}
                    onChange={(e) => updateLineItem(item.id, 'currency', e.target.value)}
                    required
                  >
                    {currencies.map(currency => (
                      <option key={currency} value={currency}>{currency}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                    <label htmlFor={`receipt-${item.id}`}>Receipt</label>
                    <input
                        type="file"
                        id={`receipt-${item.id}`}
                        onChange={(e) => handleFileChange(item.id, e.target.files[0])}
                    />
                </div>
              </div>
            </div>
          ))}
          
          <button 
            type="button" 
            className="add-item-btn"
            onClick={addLineItem}
          >
            Add Another Expense Item
          </button>
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Submit for Approval
          </button>
        </div>
      </form>
    </div>
  );
};

export default ExpenseSubmission;