import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './ThankYou.module.css';

// Icons - simplified with proper emojis
const Icons = {
  Check: () => (
    <svg className={styles.checkmark} viewBox="0 0 52 52">
      <circle cx="26" cy="26" r="25" fill="none"/>
      <path fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
    </svg>
  ),
  Download: () => <span>📥</span>,
  Home: () => <span>🏠</span>,
  Clock: () => <span>⏰</span>,
  ChevronDown: () => <span>⌄</span>,
  Facebook: () => <span className={styles.socialIcon}>f</span>,
  Twitter: () => <span className={styles.socialIcon}>𝕏</span>,
  Instagram: () => <span className={styles.socialIcon}>📷</span>,
  LinkedIn: () => <span className={styles.socialIcon}>in</span>,
  File: () => <span>📄</span>,
  Users: () => <span>👥</span>,
  ArrowRight: () => <span>→</span>,
  Rocket: () => <span>🚀</span>,
  Message: () => <span>💬</span>,
  Close: () => <span>×</span>,
  Chart: () => <span>📊</span>,
  Analytics: () => <span>📈</span>,
  Settings: () => <span>⚙️</span>,
  Bell: () => <span>🔔</span>,
  User: () => <span>👤</span>,
  Shield: () => <span>🛡️</span>,
  Globe: () => <span>🌐</span>,
  Palette: () => <span>🎨</span>,
  Save: () => <span>💾</span>,
  Key: () => <span>🔑</span>,
  Fingerprint: () => <span>📱</span>,
  Back: () => <span>←</span>,
  Success: () => <span>✅</span>,
  Error: () => <span>❌</span>,
  QRCode: () => <span>🔢</span>,
};

const ThankYou = () => {
  const [referenceNumber] = useState('TX-' + Math.random().toString(36).substr(2, 9).toUpperCase());
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [confetti, setConfetti] = useState([]);
  const [showDashboard, setShowDashboard] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [showTwoFactorAuth, setShowTwoFactorAuth] = useState(false);
  const [isLoadingCommunity, setIsLoadingCommunity] = useState(false);
  
  // Settings state
  const [settings, setSettings] = useState({
    email: 'user@example.com',
    notifications: {
      email: true,
      push: true,
      newsletter: false,
    },
    theme: 'light',
    language: 'en',
    twoFactorEnabled: false,
  });

  // Change Password state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordChangeSuccess, setPasswordChangeSuccess] = useState(false);

  // Two-Factor Authentication state
  const [twoFactorForm, setTwoFactorForm] = useState({
    enable: settings.twoFactorEnabled,
    method: 'app', // 'app', 'sms', 'email'
    phoneNumber: '',
    backupEmail: '',
    verificationCode: '',
  });
  const [isSettingUp2FA, setIsSettingUp2FA] = useState(false);
  const [twoFactorStep, setTwoFactorStep] = useState(1); // 1: choose method, 2: setup, 3: verify
  const [qrCodeUrl] = useState('https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=otpauth://totp/YourApp:user@example.com?secret=JBSWY3DPEHPK3PXP&issuer=YourApp');
  const [backupCodes] = useState(['ABCD-1234', 'EFGH-5678', 'IJKL-9012', 'MNOP-3456', 'QRST-7890']);

  const navigate = useNavigate();

  // Dashboard stats
  const [dashboardStats] = useState({
    projects: 3,
    completed: 1,
    inProgress: 2,
    pending: 0,
    satisfaction: 95,
    responseTime: '2 hours'
  });

  useEffect(() => {
    // Generate confetti
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
    const newConfetti = [];
    for (let i = 0; i < 50; i++) {
      newConfetti.push({
        id: i,
        color: colors[Math.floor(Math.random() * colors.length)],
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 5,
        size: 5 + Math.random() * 10,
      });
    }
    setConfetti(newConfetti);

    const timer = setTimeout(() => {
      // Timer logic
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  const handleDownloadReceipt = () => {
    const receiptContent = `
      Thank You Receipt
      =================
      
      Reference: ${referenceNumber}
      Date: ${new Date().toLocaleDateString()}
      Time: ${new Date().toLocaleTimeString()}
      
      Status: ✅ Confirmed
      
      Next Steps:
      1. You will receive a confirmation email within 24 hours
      2. Our team will review your submission
      3. We'll contact you if we need additional information
      
      Need help? Contact support@example.com
    `;
    
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt-${referenceNumber}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleOpenDashboard = () => {
    setShowDashboard(true);
  };

  const handleCloseDashboard = () => {
    setShowDashboard(false);
  };

  const handleOpenSettings = () => {
    setShowSettings(true);
  };

  const handleCloseSettings = () => {
    setShowSettings(false);
  };

  const handleOpenChangePassword = () => {
    setShowSettings(false);
    setShowChangePassword(true);
  };

  const handleCloseChangePassword = () => {
    setShowChangePassword(false);
    // Reset form
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    setPasswordErrors({});
    setPasswordChangeSuccess(false);
  };

  const handleOpenTwoFactorAuth = () => {
    setShowSettings(false);
    setShowTwoFactorAuth(true);
  };

  const handleCloseTwoFactorAuth = () => {
    setShowTwoFactorAuth(false);
    setTwoFactorStep(1);
    // Reset form but keep enable state
    setTwoFactorForm(prev => ({
      ...prev,
      phoneNumber: '',
      backupEmail: '',
      verificationCode: '',
    }));
    setIsSettingUp2FA(false);
  };

  const handleContactSupport = () => {
    navigate('/contact');
  };

  const handleJoinCommunity = () => {
    setIsLoadingCommunity(true);
    setTimeout(() => {
      setIsLoadingCommunity(false);
      window.location.href = '/community';
    }, 1000);
  };

  const handleBackToHome = () => {
    window.location.href = '/';
  };

  const handleSettingChange = (key, value) => {
    setSettings(prev => {
      if (key.includes('.')) {
        const keys = key.split('.');
        return {
          ...prev,
          [keys[0]]: {
            ...prev[keys[0]],
            [keys[1]]: value
          }
        };
      }
      return {
        ...prev,
        [key]: value
      };
    });
  };

  const handleSaveSettings = () => {
    // In a real app, you would save settings to backend here
    alert('Settings saved successfully!');
    handleCloseSettings();
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (passwordErrors[name]) {
      setPasswordErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validatePasswordForm = () => {
    const errors = {};
    
    if (!passwordForm.currentPassword) {
      errors.currentPassword = 'Current password is required';
    }
    
    if (!passwordForm.newPassword) {
      errors.newPassword = 'New password is required';
    } else if (passwordForm.newPassword.length < 8) {
      errors.newPassword = 'Password must be at least 8 characters';
    }
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    
    if (passwordForm.currentPassword === passwordForm.newPassword) {
      errors.newPassword = 'New password must be different from current password';
    }
    
    return errors;
  };

  const handleSubmitChangePassword = async (e) => {
    e.preventDefault();
    
    const errors = validatePasswordForm();
    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors);
      return;
    }
    
    setIsChangingPassword(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsChangingPassword(false);
      setPasswordChangeSuccess(true);
      
      // Reset form after success
      setTimeout(() => {
        setPasswordForm({
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        });
      }, 1000);
      
      // Auto-close after 2 seconds
      setTimeout(() => {
        handleCloseChangePassword();
      }, 2000);
    }, 1500);
  };

  const handleTwoFactorChange = (e) => {
    const { name, value, type, checked } = e.target;
    setTwoFactorForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleTwoFactorMethodSelect = (method) => {
    setTwoFactorForm(prev => ({
      ...prev,
      method
    }));
    setTwoFactorStep(2);
  };

  const handleSetupTwoFactor = async () => {
    setIsSettingUp2FA(true);
    
    // Simulate setup process
    setTimeout(() => {
      setIsSettingUp2FA(false);
      setTwoFactorStep(3);
    }, 1000);
  };

  const handleVerifyTwoFactor = async () => {
    // Simulate verification
    if (twoFactorForm.verificationCode === '123456') { // Demo code
      // Update settings to enable 2FA
      setSettings(prev => ({
        ...prev,
        twoFactorEnabled: true
      }));
      
      // Show success and close
      alert('Two-Factor Authentication has been enabled successfully!');
      handleCloseTwoFactorAuth();
    } else {
      alert('Invalid verification code. Please try again.');
    }
  };

  const handleDisableTwoFactor = () => {
    if (window.confirm('Are you sure you want to disable Two-Factor Authentication? This will reduce your account security.')) {
      setSettings(prev => ({
        ...prev,
        twoFactorEnabled: false
      }));
      handleCloseTwoFactorAuth();
    }
  };

  const handleBackToSettingsFromModal = () => {
    if (showChangePassword) handleCloseChangePassword();
    if (showTwoFactorAuth) handleCloseTwoFactorAuth();
    setShowSettings(true);
  };

  const handleFooterLinkClick = (e, path) => {
    e.preventDefault();
    // You can add tracking or analytics here if needed
    navigate(path);
  };

  const faqItems = [
    {
      question: 'When will I receive my confirmation email?',
      answer: 'You should receive a confirmation email within 24 hours. Please check your spam folder if you don\'t see it in your inbox.',
    },
    {
      question: 'How can I track my submission status?',
      answer: 'You can track your submission status by logging into your account and visiting the "My Submissions" section, or by using your reference number on our tracking page.',
    },
    {
      question: 'Can I make changes to my submission?',
      answer: 'Yes, you can make changes within 24 hours of submission. Please contact our support team with your reference number to request changes.',
    },
    {
      question: 'What happens if I don\'t receive any updates?',
      answer: 'If you don\'t receive any updates within 48 hours, please contact our support team with your reference number for assistance.',
    },
  ];

  return (
    <div className={styles.thankYouPage}>
      {/* Confetti Animation */}
      <div className={styles.confettiContainer}>
        {confetti.map((piece) => (
          <div
            key={piece.id}
            className={styles.confetti}
            style={{
              '--confetti-color': piece.color,
              left: `${piece.left}%`,
              width: `${piece.size}px`,
              height: `${piece.size}px`,
              animationDelay: `${piece.delay}s`,
              animationDuration: `${piece.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Dashboard Modal */}
      {showDashboard && (
        <div className={styles.dashboardModal} onClick={handleCloseDashboard}>
          <div 
            className={styles.dashboardContent} 
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.dashboardHeader}>
              <h2 className={styles.dashboardTitle}>
                <Icons.Chart />
                Dashboard
              </h2>
              <button 
                className={styles.dashboardCloseBtn}
                onClick={handleCloseDashboard}
                aria-label="Close dashboard"
              >
                <Icons.Close />
              </button>
            </div>

            <div className={styles.dashboardBody}>
              {/* Welcome Section */}
              <div className={styles.dashboardWelcome}>
                <h3>Welcome back!</h3>
                <p>Here's your current status and activity</p>
              </div>

              {/* Stats Cards */}
              <div className={styles.dashboardStats}>
                <div className={styles.statCard}>
                  <div className={styles.statIcon}>
                    <Icons.File />
                  </div>
                  <div className={styles.statInfo}>
                    <h4>Total Projects</h4>
                    <p className={styles.statNumber}>{dashboardStats.projects}</p>
                  </div>
                </div>

                <div className={styles.statCard}>
                  <div className={styles.statIcon}>
                    <Icons.Check />
                  </div>
                  <div className={styles.statInfo}>
                    <h4>Completed</h4>
                    <p className={styles.statNumber}>{dashboardStats.completed}</p>
                  </div>
                </div>

                <div className={styles.statCard}>
                  <div className={styles.statIcon}>
                    <Icons.Clock />
                  </div>
                  <div className={styles.statInfo}>
                    <h4>In Progress</h4>
                    <p className={styles.statNumber}>{dashboardStats.inProgress}</p>
                  </div>
                </div>

                <div className={styles.statCard}>
                  <div className={styles.statIcon}>
                    <Icons.Analytics />
                  </div>
                  <div className={styles.statInfo}>
                    <h4>Satisfaction</h4>
                    <p className={styles.statNumber}>{dashboardStats.satisfaction}%</p>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className={styles.dashboardSection}>
                <h3 className={styles.sectionTitle}>
                  <Icons.Bell />
                  Recent Activity
                </h3>
                <ul className={styles.activityList}>
                  <li className={styles.activityItem}>
                    <span className={styles.activityDot}></span>
                    <div className={styles.activityContent}>
                      <p>Submission <strong>{referenceNumber}</strong> received</p>
                      <small>Just now</small>
                    </div>
                  </li>
                  <li className={styles.activityItem}>
                    <span className={styles.activityDot}></span>
                    <div className={styles.activityContent}>
                      <p>Your submission is under review</p>
                      <small>2 minutes ago</small>
                    </div>
                  </li>
                  <li className={styles.activityItem}>
                    <span className={styles.activityDot}></span>
                    <div className={styles.activityContent}>
                      <p>Confirmation email will be sent within 24 hours</p>
                      <small>5 minutes ago</small>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Quick Actions */}
              <div className={styles.dashboardSection}>
                <h3 className={styles.sectionTitle}>
                  <Icons.Rocket />
                  Quick Actions
                </h3>
                <div className={styles.quickActions}>
                  <button className={styles.actionBtn} onClick={handleDownloadReceipt}>
                    <Icons.Download />
                    Download Receipt
                  </button>
                  <button className={styles.actionBtn} onClick={handleContactSupport}>
                    <Icons.Message />
                    Contact Support
                  </button>
                  <button className={styles.actionBtn} onClick={handleOpenSettings}>
                    <Icons.Settings />
                    Account Settings
                  </button>
                </div>
              </div>

              {/* Footer */}
              <div className={styles.dashboardFooter}>
                <p>
                  Need more detailed information? 
                  <button className={styles.fullDashboardBtn}>
                    View Full Dashboard →
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div className={styles.dashboardModal} onClick={handleCloseSettings}>
          <div 
            className={styles.dashboardContent} 
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.dashboardHeader}>
              <h2 className={styles.dashboardTitle}>
                <Icons.Settings />
                Account Settings
              </h2>
              <button 
                className={styles.dashboardCloseBtn}
                onClick={handleCloseSettings}
                aria-label="Close settings"
              >
                <Icons.Close />
              </button>
            </div>

            <div className={styles.dashboardBody}>
              {/* Welcome Section */}
              <div className={styles.dashboardWelcome}>
                <h3>Manage Your Account</h3>
                <p>Update your preferences and security settings</p>
              </div>

              {/* Profile Settings */}
              <div className={styles.settingsSection}>
                <h3 className={styles.settingsSectionTitle}>
                  <Icons.User />
                  Profile Information
                </h3>
                <div className={styles.settingField}>
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    value={settings.email}
                    onChange={(e) => handleSettingChange('email', e.target.value)}
                    className={styles.settingInput}
                  />
                </div>
              </div>

              {/* Notification Settings */}
              <div className={styles.settingsSection}>
                <h3 className={styles.settingsSectionTitle}>
                  <Icons.Bell />
                  Notification Preferences
                </h3>
                <div className={styles.settingField}>
                  <label className={styles.checkboxLabel}>
                    <input 
                      type="checkbox" 
                      checked={settings.notifications.email}
                      onChange={(e) => handleSettingChange('notifications.email', e.target.checked)}
                    />
                    <span>Email notifications</span>
                  </label>
                </div>
                <div className={styles.settingField}>
                  <label className={styles.checkboxLabel}>
                    <input 
                      type="checkbox" 
                      checked={settings.notifications.push}
                      onChange={(e) => handleSettingChange('notifications.push', e.target.checked)}
                    />
                    <span>Push notifications</span>
                  </label>
                </div>
                <div className={styles.settingField}>
                  <label className={styles.checkboxLabel}>
                    <input 
                      type="checkbox" 
                      checked={settings.notifications.newsletter}
                      onChange={(e) => handleSettingChange('notifications.newsletter', e.target.checked)}
                    />
                    <span>Weekly newsletter</span>
                  </label>
                </div>
              </div>

              {/* Appearance Settings */}
              <div className={styles.settingsSection}>
                <h3 className={styles.settingsSectionTitle}>
                  <Icons.Palette />
                  Appearance
                </h3>
                <div className={styles.settingField}>
                  <label>Theme</label>
                  <select 
                    value={settings.theme}
                    onChange={(e) => handleSettingChange('theme', e.target.value)}
                    className={styles.settingSelect}
                  >
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="auto">Auto (System)</option>
                  </select>
                </div>
              </div>

              {/* Language Settings */}
              <div className={styles.settingsSection}>
                <h3 className={styles.settingsSectionTitle}>
                  <Icons.Globe />
                  Language & Region
                </h3>
                <div className={styles.settingField}>
                  <label>Language</label>
                  <select 
                    value={settings.language}
                    onChange={(e) => handleSettingChange('language', e.target.value)}
                    className={styles.settingSelect}
                  >
                    <option value="en">English</option>
                    <option value="es">Español</option>
                    <option value="fr">Français</option>
                    <option value="de">Deutsch</option>
                  </select>
                </div>
              </div>

              {/* Security Settings */}
              <div className={styles.settingsSection}>
                <h3 className={styles.settingsSectionTitle}>
                  <Icons.Shield />
                  Security
                </h3>
                <div className={styles.settingField}>
                  <div className={styles.securityStatus}>
                    <span>Password last changed: 30 days ago</span>
                    <button className={styles.secondaryButton} onClick={handleOpenChangePassword}>
                      <Icons.Key />
                      Change Password
                    </button>
                  </div>
                </div>
                <div className={styles.settingField}>
                  <div className={styles.securityStatus}>
                    <span>
                      Two-Factor Authentication: 
                      <strong className={settings.twoFactorEnabled ? styles.enabled : styles.disabled}>
                        {settings.twoFactorEnabled ? ' Enabled' : ' Disabled'}
                      </strong>
                    </span>
                    <button className={styles.secondaryButton} onClick={handleOpenTwoFactorAuth}>
                      <Icons.Fingerprint />
                      {settings.twoFactorEnabled ? 'Manage 2FA' : 'Enable 2FA'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Save/Cancel Buttons */}
              <div className={styles.settingsActions}>
                <button 
                  className={styles.ghostButton}
                  onClick={handleCloseSettings}
                >
                  Cancel
                </button>
                <button 
                  className={styles.primaryButton}
                  onClick={handleSaveSettings}
                >
                  <Icons.Save />
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showChangePassword && (
        <div className={styles.dashboardModal} onClick={handleCloseChangePassword}>
          <div 
            className={styles.modalContent} 
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div className={styles.modalHeaderLeft}>
                <button 
                  className={styles.backButton}
                  onClick={handleBackToSettingsFromModal}
                >
                  <Icons.Back />
                </button>
                <h2 className={styles.modalTitle}>
                  <Icons.Key />
                  Change Password
                </h2>
              </div>
              <button 
                className={styles.modalCloseBtn}
                onClick={handleCloseChangePassword}
                aria-label="Close"
              >
                <Icons.Close />
              </button>
            </div>

            <div className={styles.modalBody}>
              {passwordChangeSuccess ? (
                <div className={styles.successMessage}>
                  <div className={styles.successIcon}>
                    <Icons.Success />
                  </div>
                  <h3>Password Changed Successfully!</h3>
                  <p>Your password has been updated. You can now use your new password to sign in.</p>
                  <button 
                    className={styles.primaryButton}
                    onClick={handleCloseChangePassword}
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitChangePassword}>
                  <div className={styles.formGroup}>
                    <label htmlFor="currentPassword">Current Password</label>
                    <input
                      type="password"
                      id="currentPassword"
                      name="currentPassword"
                      value={passwordForm.currentPassword}
                      onChange={handlePasswordChange}
                      className={`${styles.formInput} ${passwordErrors.currentPassword ? styles.errorInput : ''}`}
                      placeholder="Enter your current password"
                    />
                    {passwordErrors.currentPassword && (
                      <div className={styles.errorMessage}>{passwordErrors.currentPassword}</div>
                    )}
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="newPassword">New Password</label>
                    <input
                      type="password"
                      id="newPassword"
                      name="newPassword"
                      value={passwordForm.newPassword}
                      onChange={handlePasswordChange}
                      className={`${styles.formInput} ${passwordErrors.newPassword ? styles.errorInput : ''}`}
                      placeholder="Enter your new password (min. 8 characters)"
                    />
                    {passwordErrors.newPassword && (
                      <div className={styles.errorMessage}>{passwordErrors.newPassword}</div>
                    )}
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="confirmPassword">Confirm New Password</label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={passwordForm.confirmPassword}
                      onChange={handlePasswordChange}
                      className={`${styles.formInput} ${passwordErrors.confirmPassword ? styles.errorInput : ''}`}
                      placeholder="Re-enter your new password"
                    />
                    {passwordErrors.confirmPassword && (
                      <div className={styles.errorMessage}>{passwordErrors.confirmPassword}</div>
                    )}
                  </div>

                  <div className={styles.passwordRequirements}>
                    <h4>Password Requirements:</h4>
                    <ul>
                      <li>Minimum 8 characters</li>
                      <li>At least one uppercase letter</li>
                      <li>At least one number</li>
                      <li>At least one special character</li>
                    </ul>
                  </div>

                  <div className={styles.modalActions}>
                    <button 
                      type="button"
                      className={styles.ghostButton}
                      onClick={handleCloseChangePassword}
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className={styles.primaryButton}
                      disabled={isChangingPassword}
                    >
                      {isChangingPassword ? 'Changing Password...' : 'Change Password'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Two-Factor Authentication Modal */}
      {showTwoFactorAuth && (
        <div className={styles.dashboardModal} onClick={handleCloseTwoFactorAuth}>
          <div 
            className={styles.modalContent} 
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div className={styles.modalHeaderLeft}>
                <button 
                  className={styles.backButton}
                  onClick={handleBackToSettingsFromModal}
                >
                  <Icons.Back />
                </button>
                <h2 className={styles.modalTitle}>
                  <Icons.Fingerprint />
                  Two-Factor Authentication
                </h2>
              </div>
              <button 
                className={styles.modalCloseBtn}
                onClick={handleCloseTwoFactorAuth}
                aria-label="Close"
              >
                <Icons.Close />
              </button>
            </div>

            <div className={styles.modalBody}>
              {settings.twoFactorEnabled ? (
                // Already enabled - manage 2FA
                <div className={styles.twoFactorManage}>
                  <div className={styles.successMessage}>
                    <div className={styles.successIcon}>
                      <Icons.Success />
                    </div>
                    <h3>Two-Factor Authentication is Enabled</h3>
                    <p>Your account is protected with an extra layer of security.</p>
                  </div>

                  <div className={styles.twoFactorInfo}>
                    <h4>Current Method: Authentication App</h4>
                    <p>You're using Google Authenticator to generate verification codes.</p>
                    
                    <div className={styles.backupCodes}>
                      <h5>Backup Codes</h5>
                      <p>Save these codes in a secure place. Each code can be used once.</p>
                      <div className={styles.codeList}>
                        {backupCodes.map((code, index) => (
                          <div key={index} className={styles.codeItem}>{code}</div>
                        ))}
                      </div>
                      <button className={styles.secondaryButton}>
                        Generate New Backup Codes
                      </button>
                    </div>
                  </div>

                  <div className={styles.modalActions}>
                    <button 
                      className={styles.ghostButton}
                      onClick={handleDisableTwoFactor}
                    >
                      Disable 2FA
                    </button>
                    <button 
                      className={styles.primaryButton}
                      onClick={handleCloseTwoFactorAuth}
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                // Setup 2FA
                <>
                  {twoFactorStep === 1 && (
                    <div className={styles.twoFactorStep}>
                      <h3>Choose Your Authentication Method</h3>
                      <p>Add an extra layer of security to your account.</p>
                      
                      <div className={styles.methodOptions}>
                        <div 
                          className={`${styles.methodOption} ${twoFactorForm.method === 'app' ? styles.selected : ''}`}
                          onClick={() => handleTwoFactorMethodSelect('app')}
                        >
                          <div className={styles.methodIcon}>📱</div>
                          <div className={styles.methodContent}>
                            <h4>Authentication App</h4>
                            <p>Use an app like Google Authenticator or Authy</p>
                          </div>
                        </div>

                        <div 
                          className={`${styles.methodOption} ${twoFactorForm.method === 'sms' ? styles.selected : ''}`}
                          onClick={() => handleTwoFactorMethodSelect('sms')}
                        >
                          <div className={styles.methodIcon}>📞</div>
                          <div className={styles.methodContent}>
                            <h4>SMS Text Message</h4>
                            <p>Receive codes via text message</p>
                          </div>
                        </div>

                        <div 
                          className={`${styles.methodOption} ${twoFactorForm.method === 'email' ? styles.selected : ''}`}
                          onClick={() => handleTwoFactorMethodSelect('email')}
                        >
                          <div className={styles.methodIcon}>✉️</div>
                          <div className={styles.methodContent}>
                            <h4>Email</h4>
                            <p>Receive codes via email</p>
                          </div>
                        </div>
                      </div>

                      <div className={styles.modalActions}>
                        <button 
                          className={styles.ghostButton}
                          onClick={handleCloseTwoFactorAuth}
                        >
                          Cancel
                        </button>
                        <button 
                          className={styles.primaryButton}
                          disabled={!twoFactorForm.method}
                          onClick={() => setTwoFactorStep(2)}
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}

                  {twoFactorStep === 2 && (
                    <div className={styles.twoFactorStep}>
                      <h3>Set Up {twoFactorForm.method === 'app' ? 'Authentication App' : 
                                 twoFactorForm.method === 'sms' ? 'SMS Verification' : 'Email Verification'}</h3>
                      
                      {twoFactorForm.method === 'app' && (
                        <div className={styles.appSetup}>
                          <p>1. Install Google Authenticator or Authy on your phone</p>
                          <p>2. Scan this QR code with the app:</p>
                          <div className={styles.qrCodeContainer}>
                            <img src={qrCodeUrl} alt="QR Code" className={styles.qrCode} />
                          </div>
                          <p>Or enter this code manually: <strong>JBSWY3DPEHPK3PXP</strong></p>
                          
                          <div className={styles.formGroup}>
                            <label htmlFor="verificationCode">Enter 6-digit code from app:</label>
                            <input
                              type="text"
                              id="verificationCode"
                              name="verificationCode"
                              value={twoFactorForm.verificationCode}
                              onChange={handleTwoFactorChange}
                              className={styles.formInput}
                              placeholder="000000"
                              maxLength="6"
                            />
                          </div>
                        </div>
                      )}

                      {twoFactorForm.method === 'sms' && (
                        <div className={styles.smsSetup}>
                          <div className={styles.formGroup}>
                            <label htmlFor="phoneNumber">Phone Number</label>
                            <input
                              type="tel"
                              id="phoneNumber"
                              name="phoneNumber"
                              value={twoFactorForm.phoneNumber}
                              onChange={handleTwoFactorChange}
                              className={styles.formInput}
                              placeholder="+1 (555) 123-4567"
                            />
                          </div>
                          <p>A verification code will be sent to this number.</p>
                        </div>
                      )}

                      {twoFactorForm.method === 'email' && (
                        <div className={styles.emailSetup}>
                          <div className={styles.formGroup}>
                            <label htmlFor="backupEmail">Email Address</label>
                            <input
                              type="email"
                              id="backupEmail"
                              name="backupEmail"
                              value={twoFactorForm.backupEmail}
                              onChange={handleTwoFactorChange}
                              className={styles.formInput}
                              placeholder="backup@example.com"
                            />
                          </div>
                          <p>Verification codes will be sent to this email.</p>
                        </div>
                      )}

                      <div className={styles.modalActions}>
                        <button 
                          className={styles.ghostButton}
                          onClick={() => setTwoFactorStep(1)}
                        >
                          Back
                        </button>
                        <button 
                          className={styles.primaryButton}
                          onClick={handleSetupTwoFactor}
                          disabled={isSettingUp2FA}
                        >
                          {isSettingUp2FA ? 'Setting Up...' : 'Send Verification Code'}
                        </button>
                      </div>
                    </div>
                  )}

                  {twoFactorStep === 3 && (
                    <div className={styles.twoFactorStep}>
                      <h3>Verify Your Code</h3>
                      <p>Enter the verification code sent to your {twoFactorForm.method}.</p>
                      
                      <div className={styles.formGroup}>
                        <label htmlFor="verificationCode">Verification Code</label>
                        <input
                          type="text"
                          id="verificationCode"
                          name="verificationCode"
                          value={twoFactorForm.verificationCode}
                          onChange={handleTwoFactorChange}
                          className={styles.formInput}
                          placeholder="Enter 6-digit code"
                          maxLength="6"
                        />
                        <p className={styles.hint}>Demo: Use "123456" to simulate successful verification</p>
                      </div>

                      <div className={styles.modalActions}>
                        <button 
                          className={styles.ghostButton}
                          onClick={() => setTwoFactorStep(2)}
                        >
                          Back
                        </button>
                        <button 
                          className={styles.primaryButton}
                          onClick={handleVerifyTwoFactor}
                        >
                          Verify & Enable
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <div className={styles.container}>
        {/* Main Card */}
        <div className={`${styles.mainCard} ${styles.fadeIn}`}>
          {/* Left Side - Confirmation */}
          <div className={styles.confirmationSide}>
            <div className={styles.checkmarkContainer}>
              <div className={styles.checkmarkCircle}>
                <Icons.Check />
              </div>
            </div>

            <div className={styles.content}>
              <h1 className={styles.title}>Thank You!</h1>
              <p className={styles.subtitle}>
                Your submission has been received and is being processed.
              </p>

              {/* Reference Info */}
              <div className={`${styles.referenceInfo} ${styles.fadeIn} ${styles['delay-1']}`}>
                <h3 className={styles.referenceTitle}>
                  <Icons.File />
                  Your Reference Number
                </h3>
                <p className={styles.referenceNumber}>{referenceNumber}</p>
                <p className={styles.referenceNote}>
                  Please save this number for future reference.
                </p>
              </div>

              {/* Timeline */}
              <div className={`${styles.timeline} ${styles.fadeIn} ${styles['delay-2']}`}>
                <h3 className={styles.timelineTitle}>
                  <Icons.Clock />
                  What happens next?
                </h3>
                <div className={styles.timelineSteps}>
                  <div className={`${styles.timelineStep} ${styles.completed}`}>
                    <div className={styles.stepNumber}>1</div>
                    <div className={styles.stepContent}>
                      <h4 className={styles.stepTitle}>Submission Received</h4>
                      <p className={styles.stepDescription}>Your information has been submitted</p>
                    </div>
                  </div>
                  <div className={`${styles.timelineStep} ${styles.current}`}>
                    <div className={styles.stepNumber}>2</div>
                    <div className={styles.stepContent}>
                      <h4 className={styles.stepTitle}>Under Review</h4>
                      <p className={styles.stepDescription}>Our team is reviewing your submission</p>
                    </div>
                  </div>
                  <div className={`${styles.timelineStep} ${styles.future}`}>
                    <div className={styles.stepNumber}>3</div>
                    <div className={styles.stepContent}>
                      <h4 className={styles.stepTitle}>Confirmation Email</h4>
                      <p className={styles.stepDescription}>You'll receive an email within 24 hours</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className={`${styles.ctaButtons} ${styles.fadeIn} ${styles['delay-3']}`}>
                <button className={styles.primaryButton} onClick={handleDownloadReceipt}>
                  <Icons.Download />
                  Download Receipt
                </button>
                <button 
                  className={styles.secondaryButton}
                  onClick={handleOpenDashboard}
                >
                  <Icons.Home />
                  Open Dashboard
                </button>
                <button 
                  className={styles.ghostButton}
                  onClick={handleBackToHome}
                >
                  Back to Home
                </button>
              </div>
            </div>
          </div>

          {/* Right Side - Illustration */}
          <div className={styles.illustrationSide}>
            <div className={styles.illustrationContainer}>
              <div className={styles.celebrationIcon}>
                <div style={{
                  fontSize: '80px',
                  animation: 'bounce 2s infinite',
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))'
                }}>
                  🎉
                </div>
              </div>
              
              <h2 className={styles.illustrationTitle}>You're Amazing!</h2>
              <p className={styles.illustrationSubtitle}>
                Welcome to our community!
              </p>

              {/* Stats */}
              <div className={styles.stats}>
                <div className={styles.stat}>
                  <h3 className={styles.statNumber}>24/7</h3>
                  <p className={styles.statLabel}>Support</p>
                </div>
                <div className={styles.stat}>
                  <h3 className={styles.statNumber}>99%</h3>
                  <p className={styles.statLabel}>Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info Cards */}
        <div className={styles.additionalInfo}>
          <div className={`${styles.infoCard} ${styles.fadeIn}`}>
            <div className={styles.infoCardHeader}>
              <div className={styles.infoCardIcon}>
                <Icons.Message />
              </div>
              <h3 className={styles.infoCardTitle}>Need Immediate Help?</h3>
            </div>
            <div className={styles.infoCardContent}>
              <p>Our support team is ready to assist you:</p>
              <ul>
                <li>📞 Call: +1 (555) 123-4567</li>
                <li>✉️ Email: support@example.com</li>
                <li>💬 Live Chat: Available 24/7</li>
              </ul>
            </div>
          </div>

          <div className={`${styles.infoCard} ${styles.fadeIn} ${styles['delay-1']}`}>
            <div className={styles.infoCardHeader}>
              <div className={styles.infoCardIcon}>
                <Icons.Users />
              </div>
              <h3 className={styles.infoCardTitle}>Join Our Community</h3>
            </div>
            <div className={styles.infoCardContent}>
              <p>Connect with other members:</p>
              <ul>
                <li>📱 Join our private Discord</li>
                <li>📰 Subscribe to newsletter</li>
                <li>🎓 Access exclusive webinars</li>
              </ul>
              <button 
                className={styles.ghostButton} 
                style={{ marginTop: '1rem', width: '100%' }}
                onClick={handleJoinCommunity}
                disabled={isLoadingCommunity}
              >
                {isLoadingCommunity ? 'Joining...' : 'Join Community'}
                <Icons.ArrowRight />
              </button>
            </div>
          </div>

          <div className={`${styles.infoCard} ${styles.fadeIn} ${styles['delay-2']}`}>
            <div className={styles.infoCardHeader}>
              <div className={styles.infoCardIcon}>
                <Icons.Rocket />
              </div>
              <h3 className={styles.infoCardTitle}>Next Steps</h3>
            </div>
            <div className={styles.infoCardContent}>
              <p>Here's what you can do while you wait:</p>
              <ul>
                <li>📚 Explore our knowledge base</li>
                <li>🎥 Watch getting started videos</li>
                <li>📖 Download beginner's guide</li>
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className={styles.faqSection}>
          <h2 className={styles.faqTitle}>Frequently Asked Questions</h2>
          <div className={styles.faqList}>
            {faqItems.map((item, index) => (
              <div 
                key={index} 
                className={`${styles.faqItem} ${activeFAQ === index ? styles.active : ''}`}
              >
                <div 
                  className={styles.faqQuestion}
                  onClick={() => toggleFAQ(index)}
                >
                  <h3>{item.question}</h3>
                  <span className={styles.faqIcon}>
                    <Icons.ChevronDown />
                  </span>
                </div>
                <div className={styles.faqAnswer}>
                  <p>{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Footer with Proper Link Styling */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerLinks}>
            <Link 
              to="/privacy" 
              className={styles.footerLink}
              onClick={(e) => handleFooterLinkClick(e, '/privacy')}
            >
              Privacy Policy
            </Link>
            <span className={styles.separator}>•</span>
            <Link 
              to="/terms" 
              className={styles.footerLink}
              onClick={(e) => handleFooterLinkClick(e, '/terms')}
            >
              Terms of Use
            </Link>
            <span className={styles.separator}>•</span>
            <Link 
              to="/contact" 
              className={styles.footerLink}
              onClick={(e) => handleFooterLinkClick(e, '/contact')}
            >
              Contact Us
            </Link>
            <span className={styles.separator}>•</span>
            <Link 
              to="/about" 
              className={styles.footerLink}
              onClick={(e) => handleFooterLinkClick(e, '/about')}
            >
              About Us
            </Link>
            <span className={styles.separator}>•</span>
            <Link 
              to="/faq" 
              className={styles.footerLink}
              onClick={(e) => handleFooterLinkClick(e, '/faq')}
            >
              FAQ
            </Link>
          </div>

          {/* Social Media Links - External */}
          <div className={styles.socialLinks}>
            <a 
              href="https://facebook.com" 
              className={styles.socialLink} 
              aria-label="Facebook"
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Icons.Facebook />
            </a>
            <a 
              href="https://twitter.com" 
              className={styles.socialLink} 
              aria-label="Twitter"
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Icons.Twitter />
            </a>
            <a 
              href="https://instagram.com" 
              className={styles.socialLink} 
              aria-label="Instagram"
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Icons.Instagram />
            </a>
            <a 
              href="https://linkedin.com" 
              className={styles.socialLink} 
              aria-label="LinkedIn"
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Icons.LinkedIn />
            </a>
          </div>

          <p className={styles.copyright}>
            © {new Date().getFullYear()} Your Company Name. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ThankYou;