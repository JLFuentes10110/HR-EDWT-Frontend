import styles from './Modal.module.css';

export function Modal({ title, children, onClose, size = 'md' }) {
  return (
    <>
      <div className={styles.overlay} onClick={onClose} />
      <div className={`${styles.modal} ${styles[`modal_${size}`]}`}>
        <div className={styles.header}>
          <h2>{title}</h2>
          <button className={styles.closeButton} onClick={onClose}>
            ×
          </button>
        </div>
        <div className={styles.body}>
          {children}
        </div>
      </div>
    </>
  );
}

export function ConfirmModal({ title, message, onConfirm, onCancel, isDangerous = false }) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p>{message}</p>
      <div className={styles.actions}>
        <button className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button
          className={isDangerous ? 'btn btn-danger' : 'btn btn-primary'}
          onClick={onConfirm}
        >
          Confirm
        </button>
      </div>
    </Modal>
  );
}
