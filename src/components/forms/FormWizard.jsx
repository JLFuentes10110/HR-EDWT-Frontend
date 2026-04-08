import styles from './FormWizard.module.css';

export function FormWizard({ steps, currentStep, onNext, onPrev, onSubmit, loading = false }) {
  return (
    <div className={styles.wizard}>
      <div className={styles.steps}>
        {steps.map((step, idx) => (
          <div
            key={idx}
            className={`${styles.step} ${
              idx <= currentStep ? styles.active : ''
            } ${idx === currentStep ? styles.current : ''}`}
          >
            <div className={styles.stepNumber}>{idx + 1}</div>
            <div className={styles.stepLabel}>{step}</div>
          </div>
        ))}
      </div>

      <div className={styles.content}>
        {/* Content from children */}
      </div>

      <div className={styles.actions}>
        <button
          className="btn btn-secondary"
          onClick={onPrev}
          disabled={currentStep === 0}
        >
          Back
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => {}}
        >
          Save as Draft
        </button>
        {currentStep === steps.length - 1 ? (
          <button
            className="btn btn-primary"
            onClick={onSubmit}
            disabled={loading}
          >
            {loading ? <span className="spinner"></span> : 'Submit'}
          </button>
        ) : (
          <button
            className="btn btn-primary"
            onClick={onNext}
            disabled={loading}
          >
            {loading ? <span className="spinner"></span> : 'Next'}
          </button>
        )}
      </div>
    </div>
  );
}
