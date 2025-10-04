import React, { useState } from 'react'
import './WorkflowEditor.css'

const WorkflowEditor = () => {
  const [steps, setSteps] = useState([
    { id: 1, role: 'Manager', percentage: '', specificApprover: '', conditionType: 'none' }
  ])

  const [activeStep, setActiveStep] = useState(1)
  const [isSaving, setIsSaving] = useState(false)

  const addStep = () => {
    const newStep = {
      id: steps.length + 1,
      role: 'Manager',
      percentage: '',
      specificApprover: '',
      conditionType: 'none'
    }
    setSteps([...steps, newStep])
    setActiveStep(newStep.id)
  }

  const removeStep = (id) => {
    if (steps.length > 1) {
      setSteps(steps.filter(step => step.id !== id))
      // Adjust active step if needed
      if (activeStep === id) {
        setActiveStep(steps.length > 1 ? steps[0].id : 1)
      }
    }
  }

  const updateStep = (id, field, value) => {
    setSteps(steps.map(step => 
      step.id === id ? { ...step, [field]: value } : step
    ))
  }

  const approverRoles = ['Manager', 'Finance', 'Director', 'CFO', 'CEO']
  const specificApprovers = ['John Smith (Finance)', 'Sarah Johnson (CFO)', 'Michael Lee (Director)']

  const handleSave = () => {
    setIsSaving(true)
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false)
      alert('Workflow saved successfully!')
    }, 500) // Reduced timeout
  }

  const handleSaveAndActivate = () => {
    setIsSaving(true)
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false)
      alert('Workflow saved and activated successfully!')
    }, 500) // Reduced timeout
  }

  return (
    <div className="workflow-editor">
      <div className="workflow-header">
        <h2 className="section-title">Dynamic Workflow Editor</h2>
        <p>Configure multi-level approval rules for expense claims</p>
      </div>

      <div className="workflow-steps-container">
        {/* Step Navigation */}
        <div className="step-navigation">
          {steps.map((step, index) => (
            <div 
              key={step.id}
              className={`step-indicator ${activeStep === step.id ? 'active' : ''}`}
              onClick={() => setActiveStep(step.id)}
            >
              <div className="step-number">{index + 1}</div>
              <div className="step-label">Step {index + 1}</div>
            </div>
          ))}
          <button className="add-step-indicator" onClick={addStep}>
            +
          </button>
        </div>

        {/* Step Configuration */}
        <div className="step-configuration">
          {steps.filter(step => step.id === activeStep).map((step, index) => (
            <div key={step.id} className="workflow-step">
              <div className="step-header">
                <h3>Step {index + 1} Configuration</h3>
                {steps.length > 1 && (
                  <button 
                    className="remove-step-btn"
                    onClick={() => removeStep(step.id)}
                  >
                    Remove Step
                  </button>
                )}
              </div>

              <div className="step-content">
                <div className="form-group">
                  <label>Required Approver Role</label>
                  <select
                    value={step.role}
                    onChange={(e) => updateStep(step.id, 'role', e.target.value)}
                    className="role-select"
                  >
                    {approverRoles.map(role => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </div>

                <div className="condition-options card">
                  <h4>Conditional Logic</h4>
                  <div className="form-group">
                    <label className="radio-label">
                      <input
                        type="radio"
                        name={`condition-${step.id}`}
                        checked={step.conditionType === 'none'}
                        onChange={() => updateStep(step.id, 'conditionType', 'none')}
                      />
                      <span className="radio-text">No Condition</span>
                    </label>
                  </div>

                  <div className="form-group">
                    <label className="radio-label">
                      <input
                        type="radio"
                        name={`condition-${step.id}`}
                        checked={step.conditionType === 'percentage'}
                        onChange={() => updateStep(step.id, 'conditionType', 'percentage')}
                      />
                      <span className="radio-text">Percentage Rule</span>
                    </label>
                    {step.conditionType === 'percentage' && (
                      <div className="condition-input">
                        <input
                          type="number"
                          placeholder="Enter percentage"
                          value={step.percentage}
                          onChange={(e) => updateStep(step.id, 'percentage', e.target.value)}
                          className="percentage-input"
                        />
                        <span className="percentage-label">% approval threshold</span>
                      </div>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="radio-label">
                      <input
                        type="radio"
                        name={`condition-${step.id}`}
                        checked={step.conditionType === 'specific'}
                        onChange={() => updateStep(step.id, 'conditionType', 'specific')}
                      />
                      <span className="radio-text">Specific Approver Rule</span>
                    </label>
                    {step.conditionType === 'specific' && (
                      <div className="condition-input">
                        <select
                          value={step.specificApprover}
                          onChange={(e) => updateStep(step.id, 'specificApprover', e.target.value)}
                          className="approver-select"
                        >
                          <option value="">Select approver</option>
                          {specificApprovers.map(approver => (
                            <option key={approver} value={approver}>{approver}</option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                </div>

                {/* Visual Representation */}
                <div className="visual-representation card">
                  <h4>Hybrid Rule Preview</h4>
                  <div className="rule-preview">
                    {step.conditionType === 'percentage' && step.percentage && (
                      <div className="rule-condition">
                        <span className="condition-value">{step.percentage}%</span>
                        <span className="condition-text">approval</span>
                      </div>
                    )}
                    {step.conditionType === 'specific' && step.specificApprover && (
                      <div className="rule-condition">
                        <span className="condition-value">{step.specificApprover}</span>
                        <span className="condition-text">approval</span>
                      </div>
                    )}
                    {step.conditionType === 'percentage' && step.percentage && 
                     step.conditionType === 'specific' && step.specificApprover && (
                      <div className="rule-operator">OR</div>
                    )}
                  </div>
                  <div className="rule-action">
                    <span className="action-text">→ Required Approver:</span>
                    <span className="action-value">{step.role}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="workflow-actions">
            <button 
              className="btn btn-secondary"
              onClick={handleSave}
              disabled={isSaving}
            >
              {isSaving ? 'Saving...' : 'Save Workflow'}
            </button>
            <button 
              className="btn btn-success"
              onClick={handleSaveAndActivate}
              disabled={isSaving}
            >
              {isSaving ? 'Saving...' : 'Save and Activate'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WorkflowEditor