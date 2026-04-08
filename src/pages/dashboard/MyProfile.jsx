import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { MainLayout } from '../../components/layout/MainLayout';
import { Toast } from '../../components/common/Toast';
import { getInitials } from '../../utils/helpers';
import styles from './MyProfile.module.css';

export function MyProfile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const handleSaveChanges = async () => {
    if (newPassword !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 500));
    setToastMessage('Changes saved successfully!');
    setIsEditing(false);
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');

    setTimeout(() => setToastMessage(''), 3000);
  };

  return (
    <MainLayout>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.header}>
            <h1>My Profile</h1>
          </div>

          <div className={styles.profileContent}>
            <div className={styles.profileLeft}>
              <div className={styles.avatar}>
                {getInitials(user?.name)}
              </div>
              <h2>{user?.name}</h2>
            </div>

            <div className={styles.profileRight}>
              <div className={styles.profileInfo}>
                <label>Email</label>
                <p>{user?.email}</p>
              </div>
              <div className={styles.profileInfo}>
                <label>Password</label>
                <p>••••••••</p>
              </div>
              <button
                className="btn btn-secondary"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? 'Cancel' : 'Edit'}
              </button>
            </div>
          </div>

          {isEditing && (
            <div className={styles.editForm}>
              <h3>Change Password</h3>
              <div className={styles.field}>
                <label htmlFor="oldPassword">Current Password</label>
                <input
                  id="oldPassword"
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="Enter your current password"
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="newPassword">New Password</label>
                <input
                  id="newPassword"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                />
              </div>

              <div className={styles.actions}>
                <button
                  className="btn btn-secondary"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-primary"
                  onClick={handleSaveChanges}
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {toastMessage && (
        <Toast
          message={toastMessage}
          type="success"
          onClose={() => setToastMessage('')}
        />
      )}
    </MainLayout>
  );
}
