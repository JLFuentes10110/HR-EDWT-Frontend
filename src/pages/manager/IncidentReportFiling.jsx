import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../../components/layout/MainLayout';
import { FormField } from '../../components/forms/FormField';
import styles from './IncidentReportFiling.module.css';

const STEPS = ['Subject', 'Backgrounder', 'Investigation', 'Recommendation', 'Annexes', 'Signature'];

export function IncidentReportFiling() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showSaveDraftModal, setShowSaveDraftModal] = useState(false);
  const [draftName, setDraftName] = useState('Untitled-1');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [documentSigned, setDocumentSigned] = useState(false);
  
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
    incidentDateDay: '',
    incidentDateMonth: '',
    incidentDateYear: '',
    investigation: '',
    recommendation: '',
  });

  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(f => {
      const size = f.size / (1024 * 1024);
      const isValid = (f.type === 'image/jpeg' || f.type === 'application/pdf') && size <= 5;
      return isValid;
    });
    
    if (validFiles.length < files.length) {
      showToast('Some files were rejected. Only JPG/PDF under 5MB are allowed.', 'warning');
    }
    
    setUploadedFiles([...uploadedFiles, ...validFiles]);
  };

  const handleRemoveFile = (index) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  const validateStep = () => {
    const newErrors = {};
    
    switch (currentStep) {
      case 0: // Subject
        if (!formData.date) newErrors.date = 'Date is required';
        if (!formData.subject) newErrors.subject = 'Subject is required';
        if (!formData.complainantName) newErrors.complainantName = 'Complainant name is required';
        if (!formData.respondentName) newErrors.respondentName = 'Respondent name is required';
        if (!formData.violationType) newErrors.violationType = 'Violation type is required';
        break;
      
      case 1: // Backgrounder
        if (!formData.narrative) newErrors.narrative = 'Narrative is required';
        if (!formData.incidentDate) newErrors.incidentDate = 'Incident date is required';
        break;
      
      case 2: // Investigation
        if (!formData.investigation) newErrors.investigation = 'Investigation details are required';
        break;
      
      case 3: // Recommendation
        if (!formData.recommendation) newErrors.recommendation = 'Recommendation is required';
        break;
      
      case 4: // Annexes
        // Optional but file upload validation done above
        break;
      
      case 5: // Signature
        if (!documentSigned) newErrors.signature = 'Document must be signed';
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const getToastClass = (type) => {
    if (type === 'warning') return styles.toastWarning;
    if (type === 'danger') return styles.toastDanger;
    return styles.toastSuccess;
  };

  const handleSaveDraft = async () => {
    setLoading(true);
    try {
      // API call would go here
      await new Promise(resolve => setTimeout(resolve, 800));
      showToast(`Draft saved as "${draftName}"`);
      setShowSaveDraftModal(false);
    } catch (error) {
      showToast('Failed to save draft', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (validateStep()) {
      if (currentStep < STEPS.length - 1) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handleBack = () => {
    setCurrentStep(Math.max(0, currentStep - 1));
  };

  const handleSubmit = async () => {
    if (validateStep()) {
      setLoading(true);
      try {
        // API call would go here
        await new Promise(resolve => setTimeout(resolve, 1000));
        showToast('Incident Report submitted successfully');
        setTimeout(() => navigate('/dashboard'), 1500);
      } catch (error) {
        showToast('Failed to submit report', 'danger');
      } finally {
        setLoading(false);
      }
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0: // Subject
        return (
          <div className={styles.stepContent}>
            <h3>Step I — Subject</h3>
            
            <FormField label="Date" required error={errors.date}>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
              />
            </FormField>
            
            <FormField label="Subject" required error={errors.subject}>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => handleInputChange('subject', e.target.value)}
                placeholder="Enter incident subject"
              />
            </FormField>

            <h4>Reported By / Complainant</h4>
            <div className={styles.grid2}>
              <FormField label="Name" required error={errors.complainantName}>
                <input 
                  type="text" 
                  value={formData.complainantName} 
                  onChange={(e) => handleInputChange('complainantName', e.target.value)}
                  placeholder="Auto-filled"
                />
              </FormField>
              <FormField label="User ID" required>
                <input 
                  type="text" 
                  value={formData.complainantID} 
                  onChange={(e) => handleInputChange('complainantID', e.target.value)}
                  placeholder="Auto-filled"
                />
              </FormField>
            </div>
            <div className={styles.grid2}>
              <FormField label="Project">
                <input 
                  type="text" 
                  value={formData.complainantProject} 
                  onChange={(e) => handleInputChange('complainantProject', e.target.value)}
                />
              </FormField>
              <FormField label="Designation">
                <input 
                  type="text" 
                  value={formData.complainantDesignation} 
                  onChange={(e) => handleInputChange('complainantDesignation', e.target.value)}
                />
              </FormField>
            </div>

            <h4>Respondent</h4>
            <div className={styles.grid2}>
              <FormField label="Name" required error={errors.respondentName}>
                <input 
                  type="text" 
                  value={formData.respondentName} 
                  onChange={(e) => handleInputChange('respondentName', e.target.value)}
                />
              </FormField>
              <FormField label="User ID">
                <input 
                  type="text" 
                  value={formData.respondentID} 
                  onChange={(e) => handleInputChange('respondentID', e.target.value)}
                />
              </FormField>
            </div>
            <div className={styles.grid2}>
              <FormField label="Project">
                <input 
                  type="text" 
                  value={formData.respondentProject} 
                  onChange={(e) => handleInputChange('respondentProject', e.target.value)}
                />
              </FormField>
              <FormField label="Employment Status">
                <select 
                  value={formData.respondentStatus} 
                  onChange={(e) => handleInputChange('respondentStatus', e.target.value)}
                >
                  <option value="">Select status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </FormField>
            </div>

            <FormField label="Alleged Violation (Code of Discipline)" required error={errors.violationType}>
              <select 
                value={formData.violationType} 
                onChange={(e) => handleInputChange('violationType', e.target.value)}
              >
                <option value="">Select violation type</option>
                <option value="negligence">Negligence & Non-Compliance</option>
                <option value="attendance">Attendance Related Offenses</option>
                <option value="ethics">Offenses Against Work Ethics</option>
                <option value="conduct">Conduct</option>
              </select>
            </FormField>
          </div>
        );

      case 1: // Backgrounder
        return (
          <div className={styles.stepContent}>
            <h3>Step II — Backgrounder</h3>
            
            <FormField label="Narrative / Background" required error={errors.narrative}>
              <textarea
                value={formData.narrative}
                onChange={(e) => handleInputChange('narrative', e.target.value)}
                placeholder="Provide narrative or background information..."
                rows={6}
              />
            </FormField>
            
            <FormField label="Date of Incident" required error={errors.incidentDate}>
              <input
                type="date"
                value={formData.incidentDate}
                onChange={(e) => handleInputChange('incidentDate', e.target.value)}
              />
            </FormField>
            
            <p className={styles.infoText}>
              <strong>Note:</strong> Use the date picker above. Alternative field format available for manual entry (MM/DD/YYYY)
            </p>
          </div>
        );

      case 2: // Investigation
        return (
          <div className={styles.stepContent}>
            <h3>Step III — Preliminary Investigation</h3>
            
            <FormField label="Alleged Violation (COD / Labor Law Reference)" required error={errors.investigation}>
              <textarea
                value={formData.investigation}
                onChange={(e) => handleInputChange('investigation', e.target.value)}
                placeholder="Cite Code of Discipline or Labor Law reference..."
                rows={6}
              />
            </FormField>
            
            <a href="#" className={styles.link}>View Code of Discipline Policy (PDF)</a>
          </div>
        );

      case 3: // Recommendation
        return (
          <div className={styles.stepContent}>
            <h3>Step IV — Recommendation</h3>
            
            <p className={styles.infoText}>
              <em>Based on my preliminary investigation, it is my recommendation that...</em>
            </p>
            
            <FormField label="Recommendation Justification" required error={errors.recommendation}>
              <textarea
                value={formData.recommendation}
                onChange={(e) => handleInputChange('recommendation', e.target.value)}
                placeholder="Provide your recommendation justification..."
                rows={6}
              />
            </FormField>
          </div>
        );

      case 4: // Annexes
        return (
          <div className={styles.stepContent}>
            <h3>Step V — Annexes</h3>
            
            <p className={styles.infoText}>
              Annexes will be labeled sequentially (Annex A, B, C...) and included in the generated PDF.
            </p>
            
            <div className={styles.uploadZone}>
              <input
                type="file"
                id="fileInput"
                multiple
                accept=".jpg,.jpeg,.pdf"
                onChange={(e) => handleFileUpload(e)}
                style={{ display: 'none' }}
              />
              <button
                type="button"
                className={styles.uploadButton}
                onClick={() => document.getElementById('fileInput').click()}
              >
                Upload or drag files here
              </button>
              <p className={styles.uploadHint}>JPG or PDF, max 5MB each</p>
            </div>

            {uploadedFiles.length > 0 && (
              <div className={styles.fileList}>
                <h4>Uploaded Files</h4>
                {uploadedFiles.map((file, idx) => (
                  <div key={idx} className={styles.fileItem}>
                    <span className={styles.fileIcon}>✓</span>
                    <span className={styles.fileName}>{file.name}</span>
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
            <h3>Signature Step</h3>
            
            <p className={styles.infoText}>
              This Incident Report requires a manager's signature. Please click the box below to open the document and attach the signature.
            </p>
            
            <div 
              className={styles.signatureBox}
              onClick={() => setDocumentSigned(!documentSigned)}
            >
              <div className={styles.signatureIcon}>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M3 17.3V21h3.8l11-11.1-3.8-3.8L3 17.3zm17.7-10.2a1 1 0 0 0 0-1.4L18.3 3.3a1 1 0 0 0-1.4 0l-1.8 1.8 3.8 3.8 1.8-1.8z" />
                </svg>
              </div>
              <div className={styles.signatureText}>
                {documentSigned ? 'Document Signed' : 'Click to open and sign document'}
              </div>
            </div>
            
            {documentSigned && (
              <div className={styles.successMessage}>
                ✓ Document has been signed and is ready for submission
              </div>
            )}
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
            {/* Progress Bar */}
            <div className={styles.progressBar}>
              {STEPS.map((step, idx) => (
                <div key={idx} className={styles.progressContainer}>
                  <div className={`${styles.progressStep} ${idx < currentStep ? styles.completed : ''} ${idx === currentStep ? styles.active : ''}`}>
                    {idx < currentStep ? '✓' : idx + 1}
                  </div>
                  <div className={styles.progressLabel}>{step}</div>
                </div>
              ))}
            </div>

            {/* Toast Notification */}
            {toast && (
              <div className={`${styles.toast} ${getToastClass(toast.type)}`}>
                {toast.message}
              </div>
            )}

            {/* Step Content */}
            <div className={styles.stepContent}>
              {renderStep()}
            </div>

            {/* Actions */}
            <div className={styles.actions}>
              <button
                type="button"
                className="btn-ghost"
                onClick={handleBack}
                disabled={currentStep === 0 || loading}
              >
                Back
              </button>
              <button
                type="button"
                className="btn-amber"
                onClick={() => setShowSaveDraftModal(true)}
                disabled={loading}
              >
                Save as Draft
              </button>
              {currentStep === STEPS.length - 1 ? (
                <button
                  type="button"
                  className="btn-teal"
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading ? '⏳ Submitting...' : 'Submit'}
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-teal"
                  onClick={handleNext}
                  disabled={loading}
                >
                  {loading ? '⏳' : 'Next '}
                </button>
              )}
            </div>
          </div>

          {/* Sidebar - Recent Files */}
          <div className={styles.sidebar}>
            <h3>Recent Files</h3>
            <div className={styles.tabs}>
              <button className={styles.tabActive}>Documents</button>
              <button>Drafts</button>
            </div>
            <div className={styles.recentFilesList}>
              <div className={styles.recentFile}>
                <div>Incident Report 017</div>
                <div className={styles.recentFileMenu}>View</div>
              </div>
              <div className={styles.recentFile}>
                <div>Incident Report 016</div>
                <div className={styles.recentFileMenu}>View</div>
              </div>
              <div className={styles.recentFile}>
                <div>NTE Draft 001</div>
                <div className={styles.recentFileMenu}>View</div>
              </div>
            </div>
          </div>
        </div>

        {/* Save Draft Modal */}
        {showSaveDraftModal && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <div className={styles.modalHeader}>
                <h2>Save Progress as Draft</h2>
              </div>
              <div className={styles.modalBody}>
                <p>Do you want to save your progress as a Draft before leaving?</p>
                <FormField label="Document Name">
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                  />
                </FormField>
              </div>
              <div className={styles.modalActions}>
                <button
                  className="btn-ghost"
                  onClick={() => setShowSaveDraftModal(false)}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  className="btn-danger"
                  onClick={() => setShowSaveDraftModal(false)}
                  disabled={loading}
                >
                  Discard
                </button>
                <button
                  className="btn-amber"
                  onClick={handleSaveDraft}
                  disabled={loading}
                >
                  {loading ? 'Saving...' : 'Save as Draft'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
