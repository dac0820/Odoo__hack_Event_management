import React, { useState } from 'react'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import './DynamicCalendar.css'

const DynamicCalendar = () => {
  const [date, setDate] = useState(new Date())
  
  // Sample expense data - in a real app this would come from an API
  const expenseDates = {
    '2025-10-01': { type: 'approved', amount: 45.50 },
    '2025-10-03': { type: 'pending', amount: 120.00 },
    '2025-10-05': { type: 'rejected', amount: 85.75 },
    '2025-10-10': { type: 'approved', amount: 35.25 },
    '2025-10-15': { type: 'pending', amount: 65.00 }
  }

  const getExpenseTypeForDate = (date) => {
    const dateString = date.toISOString().split('T')[0]
    return expenseDates[dateString] ? expenseDates[dateString].type : null
  }

  const getExpenseAmountForDate = (date) => {
    const dateString = date.toISOString().split('T')[0]
    return expenseDates[dateString] ? expenseDates[dateString].amount : null
  }

  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      const expenseType = getExpenseTypeForDate(date)
      if (expenseType) {
        return `expense-${expenseType}`
      }
    }
  }

  const tileContent = ({ date, view }) => {
    if (view === 'month') {
      const amount = getExpenseAmountForDate(date)
      if (amount) {
        return (
          <div className="expense-amount">
            ${amount.toFixed(2)}
          </div>
        )
      }
    }
    return null
  }

  return (
    <div className="dynamic-calendar">
      <div className="calendar-header">
        <h2>Expense Calendar</h2>
        <p>Visual overview of your expense submissions and status</p>
      </div>
      
      <div className="calendar-container">
        <Calendar
          onChange={setDate}
          value={date}
          tileClassName={tileClassName}
          tileContent={tileContent}
          locale="en-US"
        />
      </div>
      
      <div className="calendar-legend">
        <h3>Legend</h3>
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-color approved"></div>
            <span>Approved Expense</span>
          </div>
          <div className="legend-item">
            <div className="legend-color pending"></div>
            <span>Pending Expense</span>
          </div>
          <div className="legend-item">
            <div className="legend-color rejected"></div>
            <span>Rejected Expense</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DynamicCalendar