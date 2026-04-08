import { useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { FormField } from '../../components/forms/FormField';
import styles from './NTEFiling.module.css';

const STEPS = ['Subject', 'Offense', 'Narration', 'Annexes', 'Preview', 'Approval', 'Route'];

export function NTEFiling() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    employeeName: '',
    userID: '',
    department: '',
    salutation: '',
    issueDate: '',
    irReference: '',
    managerName: '',
    managerSalutation: '',
    violations: [],
    narration: '',
    incidentDate: '',
    irReceivedDate: '',
    nteReceivedDate: '',
    responseDateline: '',
    annexes: [],
    hrHeadApproval: 'pending',
    toEmail: '',
    ccEmail: '',
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0: // Subject
        return (
          <div>
            <h3>Step 1 - Subject</h3>
            <div className={styles.grid2}>
              <FormField label="Employee Name" required>
                <input type="text" value={formData.employeeName} onChange={(e) => handleInputChange('employeeName', e.target.value)} />
              </FormField>
              <FormField label="User ID" required>
                <input type="text" value={formData.userID} onChange={(e) => handleInputChange('userID', e.target.value)} />
              </FormField>
            </div>
            <div className={styles.grid2}>
              <FormField label="Department/Project" required>
                <input type="text" value={formData.department} onChange={(e) => handleInputChange('department', e.target.value)} />
              </FormField>
              <FormField label="Salutation">
                <select value={formData.salutation} onChange={(e) => handleInputChange('salutation', e.target.value)}>
                  <option value="">Select salutation</option>
                  <option value="mr">Mr.</option>
                  <option value="ms">Ms.</option>
                </select>
              </FormField>
            </div>

            <h4>Issuing Details</h4>
            <div className={styles.grid2}>
              <FormField label="Date" required>
                <input type="date" value={formData.issueDate} onChange={(e) => handleInputChange('issueDate', e.target.value)} />
              </FormField>
              <FormField label="IR Reference No.">
                <input type="text" value={formData.irReference} onChange={(e) => handleInputChange('irReference', e.target.value)} />
              </FormField>
            </div>
            <div className={styles.grid2}>
              <FormField label="Immediate Manager Name">
                <input type="text" value={formData.managerName} onChange={(e) => handleInputChange('managerName', e.target.value)} />
              </FormField>
              <FormField label="Manager Salutation">
                <select value={formData.managerSalutation} onChange={(e) => handleInputChange('managerSalutation', e.target.value)}>
                  <option value="">Select salutation</option>
                  <option value="mr">Mr.</option>
                  <option value="ms">Ms.</option>
                </select>
              </FormField>
            </div>
          </div>
        );

      case 1: // Offense
        return (
          <div>
            <h3>Step 2 - Offense</h3>
            <p className={styles.note}>Select Code of Discipline violations:</p>
            {['Negligence', 'Attendance', 'Work Ethics', 'Conduct'].map(category => (
              <div key={category} className={styles.categoryGroup}>
                <label className={styles.categoryLabel}>
                  <input type="checkbox" />
                  <strong>{category}</strong>
                </label>
                <div className={styles.items}>
                  <label>
                    <input type="checkbox" />
                    Provision 1
                  </label>
                </div>
              </div>
            ))}
            <FormField label="Custom Violation (if any)">
              <textarea placeholder="Enter custom violation" rows={3} />
            </FormField>
            <FormField label="Labor Code Reference">
              <textarea placeholder="Enter labor code reference" rows={2} />
            </FormField>
          </div>
        );

      case 2: // Narration
        return (
          <div>
            <h3>Step 3 - Narration</h3>
            <FormField label="Incident Narration">
              <textarea value={formData.narration} onChange={(e) => handleInputChange('narration', e.target.value)} placeholder="Describe the incident" rows={5} />
            </FormField>
            <div className={styles.grid2}>
              <FormField label="Date of Incident">
                <input type="date" value={formData.incidentDate} onChange={(e) => handleInputChange('incidentDate', e.target.value)} />
              </FormField>
              <FormField label="Date IR Received">
                <input type="date" value={formData.irReceivedDate} onChange={(e) => handleInputChange('irReceivedDate', e.target.value)} />
              </FormField>
            </div>
            <div className={styles.grid2}>
              <FormField label="Date NTE Received">
                <input type="date" value={formData.nteReceivedDate} onChange={(e) => handleInputChange('nteReceivedDate', e.target.value)} />
              </FormField>
              <FormField label="Response Deadline (Auto-calculated: 5 working days)">
                <input type="date" value={formData.responseDateline} disabled />
              </FormField>
            </div>
          </div>
        );

      case 3: // Annexes
        return (
          <div>
            <h3>Step 4 - Annexes</h3>
            {['Annex A: Incident Report (IR)', 'Annex B: Supporting Documents'].map((label, idx) => (
              <FormField key={idx} label={label}>
                <input type="file" accept=".pdf,.doc,.docx" />
              </FormField>
            ))}
            <FormField label="Additional Notes">
              <textarea placeholder="Add any additional notes" rows={3} />
            </FormField>
          </div>
        );

      case 4: // Preview
        return (
          <div>
            <h3>Step 5 - Preview</h3>
            <p className={styles.note}>Review the generated NTE letter:</p>
            <div className={styles.letterPreview}>
              <div style={{ padding: '20px' }}>
                <p><strong>{formData.salutation} {formData.employeeName}</strong></p>
                <p>Dear Sir/Ma'am,</p>
                <p>This is to inform you of the alleged violation committed on {formData.incidentDate}...</p>
                <p>You are requested to submit your written explanation within 5 working days.</p>
                <p>Sincerely,</p>
                <p>HR Department</p>
              </div>
            </div>
          </div>
        );

      case 5: // Approval
        return (
          <div>
            <h3>Step 6 - Approval</h3>
            <div className={styles.approvalBox}>
              <p><strong>HR Head Review Required</strong></p>
              <p>HR Head Name: ________________</p>
              <div className={styles.approvalActions}>
                <button className="btn btn-danger">Revert</button>
                <button className="btn btn-success">Approve</button>
              </div>
            </div>
          </div>
        );

      case 6: // Route
        return (
          <div>
            <h3>Step 7 - Route</h3>
            <FormField label="To (Manager Email)" required>
              <input type="email" value={formData.toEmail} onChange={(e) => handleInputChange('toEmail', e.target.value)} />
            </FormField>
            <FormField label="CC (Next Level)">
              <input type="email" value={formData.ccEmail} onChange={(e) => handleInputChange('ccEmail', e.target.value)} />
            </FormField>
            <div className={styles.emailPreview}>
              <p><strong>Email Preview:</strong></p>
              <p>To: {formData.toEmail}</p>
              <p>Subject: Notice to Explain - Employee Discipline</p>
            </div>
            <button className="btn btn-primary">Send Email to Manager</button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <MainLayout>
      <div className={styles.container}>
        <h1>File NTE/NODA (Notice to Explain)</h1>

        <div className={styles.formArea}>
          <div className={styles.steps}>
            {STEPS.map((step, idx) => (
              <div
                key={idx}
                className={`${styles.step} ${idx <= currentStep ? styles.active : ''} ${idx === currentStep ? styles.current : ''}`}
              >
                <div className={styles.stepNumber}>{idx + 1}</div>
                <span className={styles.stepLabel}>{step}</span>
              </div>
            ))}
          </div>

          <div className={styles.stepContent}>{renderStep()}</div>

          <div className={styles.actions}>
            <button
              className="btn btn-secondary"
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
            >
              Back
            </button>
            <button className="btn btn-secondary">Save as Draft</button>
            {currentStep === STEPS.length - 1 ? (
              <button className="btn btn-primary">Submit</button>
            ) : (
              <button
                className="btn btn-primary"
                onClick={() => setCurrentStep(Math.min(STEPS.length - 1, currentStep + 1))}
              >
                Next
              </button>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
