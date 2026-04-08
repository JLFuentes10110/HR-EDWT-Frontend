import { useState } from 'react';
import { Modal } from './Modal';
import styles from './SendToModal.module.css';

export function SendToModal({ onSend, onClose }) {
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [recipients, setRecipients] = useState([]);

  const handleAddRecipient = () => {
    if (email && !recipients.includes(email)) {
      setRecipients([...recipients, email]);
      setEmail('');
    }
  };

  const handleRemoveRecipient = (recipientEmail) => {
    setRecipients(recipients.filter(e => e !== recipientEmail));
  };

  const handleSend = () => {
    if (recipients.length > 0) {
      onSend({ recipients, note });
      onClose();
    }
  };

  return (
    <Modal title="Send Document to..." onClose={onClose} size="md">
      <div className={styles.container}>
        <div className={styles.field}>
          <label htmlFor="email">Email Address</label>
          <div className={styles.emailInput}>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              onKeyPress={(e) => e.key === 'Enter' && handleAddRecipient()}
            />
            <button onClick={handleAddRecipient} className="btn btn-secondary btn-sm">
              Add
            </button>
          </div>
        </div>

        {recipients.length > 0 && (
          <div className={styles.recipients}>
            <p className={styles.label}>Recipients:</p>
            <div className={styles.recipientList}>
              {recipients.map(recipient => (
                <div key={recipient} className={styles.recipientTag}>
                  <span>{recipient}</span>
                  <button onClick={() => handleRemoveRecipient(recipient)}>×</button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className={styles.field}>
          <label htmlFor="note">Note</label>
          <textarea
            id="note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="This user can access and edit this document"
            rows={3}
          />
        </div>

        <div className={styles.actions}>
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn btn-primary"
            onClick={handleSend}
            disabled={recipients.length === 0}
          >
            Send
          </button>
        </div>
      </div>
    </Modal>
  );
}
