import { useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { FormField } from '../../components/forms/FormField';
import styles from './IncidentReportFiling.module.css';

const STEPS = ['Subject', 'Backgrounder', 'Investigation', 'Recommendation', 'Annexes', 'Signature'];

export function IncidentReportFiling() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    date: '',
    subject: '',
    complainantName: '',
    complainantID: '',
    complainantProject: '',
    complainantDesignation: '',
    respondentName: '',
    respondentID: '',
    respondentProject: '',
    respondentStatus: '',
    violationType: '',
    narrative: '',
    incidentDate: '',
    investigation: '',
    recommendation: '',
    annexes: [],
  });
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(f => {
      const size = f.size / (1024 * 1024);
      const isValid = (f.type === 'image/jpeg' || f.type === 'application/pdf') && size <= 5;
      return isValid;
    });
    setUploadedFiles([...uploadedFiles, ...validFiles]);
  };

  const handleRemoveFile = (index) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0: // Subject
        return (
          <div className={styles.stepContent}>
            <h3>Step I - Subject</h3>
            <FormField label="Date" required>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
              />
            </FormField>
            <FormField label="Subject" required>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => handleInputChange('subject', e.target.value)}
                placeholder="Enter subject"
              />
            </FormField>

            <h4>Complainant</h4>
            <div className={styles.grid2}>
              <FormField label="Name">
                <input type="text" value={formData.complainantName} onChange={(e) => handleInputChange('complainantName', e.target.value)} />
              </FormField>
              <FormField label="User ID">
                <input type="text" value={formData.complainantID} onChange={(e) => handleInputChange('complainantID', e.target.value)} />
              </FormField>
            </div>
            <div className={styles.grid2}>
              <FormField label="Project">
                <input type="text" value={formData.complainantProject} onChange={(e) => handleInputChange('complainantProject', e.target.value)} />
              </FormField>
              <FormField label="Designation">
                <input type="text" value={formData.complainantDesignation} onChange={(e) => handleInputChange('complainantDesignation', e.target.value)} />
              </FormField>
            </div>

            <h4>Respondent</h4>
            <div className={styles.grid2}>
              <FormField label="Name">
                <input type="text" value={formData.respondentName} onChange={(e) => handleInputChange('respondentName', e.target.value)} />
              </FormField>
              <FormField label="User ID">
                <input type="text" value={formData.respondentID} onChange={(e) => handleInputChange('respondentID', e.target.value)} />
              </FormField>
            </div>
            <div className={styles.grid2}>
              <FormField label="Project">
                <input type="text" value={formData.respondentProject} onChange={(e) => handleInputChange('respondentProject', e.target.value)} />
              </FormField>
              <FormField label="Employment Status">
                <select value={formData.respondentStatus} onChange={(e) => handleInputChange('respondentStatus', e.target.value)}>
                  <option value="">Select status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </FormField>
            </div>

            <FormField label="Alleged Violation (Code of Discipline)">
              <select value={formData.violationType} onChange={(e) => handleInputChange('violationType', e.target.value)}>
                <option value="">Select violation type</option>
                <option value="negligence">Negligence</option>
                <option value="attendance">Attendance</option>
                <option value="ethics">Work Ethics</option>
                <option value="conduct">Conduct</option>
              </select>
            </FormField>
          </div>
        );

      case 1: // Backgrounder
        return (
          <div className={styles.stepContent}>
            <h3>Step II - Backgrounder</h3>
            <FormField label="Narrative Background">
              <textarea
                value={formData.narrative}
                onChange={(e) => handleInputChange('narrative', e.target.value)}
                placeholder="Please provide narrative or background..."
                rows={6}
              />
            </FormField>
            <FormField label="Incident Date">
              <input
                type="date"
                value={formData.incidentDate}
                onChange={(e) => handleInputChange('incidentDate', e.target.value)}
              />
            </FormField>
            <p className={styles.note}>
              <strong>Auto-filled structured incident sentence:</strong> On {formData.incidentDate || 'MM/DD/YY'}, the incident occurred.
            </p>
          </div>
        );

      case 2: // Investigation
        return (
          <div className={styles.stepContent}>
            <h3>Step III - Preliminary Investigation</h3>
            <FormField label="Alleged Violation (with COD/Labor Law Reference)">
              <textarea
                value={formData.investigation}
                onChange={(e) => handleInputChange('investigation', e.target.value)}
                placeholder="Cite COD or Labor Law reference"
                rows={5}
              />
            </FormField>
            <a href="#" className={styles.link}>View Code of Discipline Policy (PDF)</a>
          </div>
        );

      case 3: // Recommendation
        return (
          <div className={styles.stepContent}>
            <h3>Step IV - Recommendation</h3>
            <FormField label="Recommendation Justification">
              <textarea
                value={formData.recommendation}
                onChange={(e) => handleInputChange('recommendation', e.target.value)}
                placeholder="Provide recommendation justification"
                rows={6}
              />
            </FormField>
          </div>
        );

      case 4: // Annexes
        return (
          <div className={styles.stepContent}>
            <h3>Step V - Annexes</h3>
            <div className={styles.uploadZone}>
              <input
                type="file"
                id="fileInput"
                multiple
                accept=".jpg,.jpeg,.pdf"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
              <button
                type="button"
                className={styles.uploadButton}
                onClick={() => document.getElementById('fileInput').click()}
              >
                📁 Click to upload or drag files here
              </button>
              <p className={styles.uploadHint}>JPG or PDF, max 5MB each</p>
            </div>

            {uploadedFiles.length > 0 && (
              <div className={styles.fileList}>
                <h4>Uploaded Files</h4>
                {uploadedFiles.map((file, idx) => (
                  <div key={idx} className={styles.fileItem}>
                    <span>{file.name}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveFile(idx)}
                      className={styles.removeBtn}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 5: // Signature
        return (
          <div className={styles.stepContent}>
            <h3>Signature</h3>
            <div className={styles.signatureBox}>
              Click to open and sign document
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <MainLayout>
      <div className={styles.container}>
        <h1>File Incident Report</h1>

        <div className={styles.mainContent}>
          <div className={styles.formArea}>
            <div className={styles.steps}>
              {STEPS.map((step, idx) => (
                <div
                  key={idx}
                  className={`${styles.step} ${idx <= currentStep ? styles.active : ''} ${idx === currentStep ? styles.current : ''}`}
                >
                  <div className={styles.stepNumber}>{String.fromCharCode(73 + idx)}</div>
                  <span className={styles.stepLabel}>{step}</span>
                </div>
              ))}
            </div>

            <div className={styles.stepContent}>
              {renderStep()}
            </div>

            <div className={styles.actions}>
              <button
                className="btn btn-secondary"
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
              >
                Back
              </button>
              <button className="btn btn-secondary">
                Save as Draft
              </button>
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

          <div className={styles.sidebar}>
            <h3>Recent Files</h3>
            <div className={styles.recentFilesList}>
              <div className={styles.recentFile}>Incident Report 001</div>
              <div className={styles.recentFile}>Incident Report 002</div>
              <div className={styles.recentFile}>NTE Draft 001</div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
