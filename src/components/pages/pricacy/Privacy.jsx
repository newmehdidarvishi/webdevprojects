import React, { useState } from 'react';
import styles from './Privacy.module.css';
import { 
  Shield,
  FileText,
  User,
  Mail,
  Lock,
  Eye,
  Trash2,
  Download,
  Calendar,
  ChevronDown,
  CheckCircle,
  AlertCircle,
  Globe,
  MessageSquare,
  Settings,
  Home,
  Phone,
  ExternalLink
} from 'lucide-react';

const PrivacyPolicy = () => {
  const [activeSection, setActiveSection] = useState('data-collection');
  const [consentChecked, setConsentChecked] = useState(false);

  const policySections = [
    {
      id: 'introduction',
      title: 'Introduction',
      content: `
        <p>Welcome to WebDev Studio's Privacy Policy. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you about how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.</p>
        <p>This policy applies to information we collect:</p>
        <ul>
          <li>On this website</li>
          <li>In email, text, and other electronic messages between you and this website</li>
          <li>Through mobile and desktop applications you download from this website</li>
          <li>When you interact with our advertising and applications on third-party websites</li>
        </ul>
      `
    },
    {
      id: 'data-collection',
      title: 'Data We Collect',
      content: `
        <h3>Personal Information</h3>
        <p>We may collect, use, store, and transfer different kinds of personal data about you:</p>
        <ul>
          <li><strong>Identity Data:</strong> First name, last name, username or similar identifier</li>
          <li><strong>Contact Data:</strong> Email address, telephone numbers, postal address</li>
          <li><strong>Technical Data:</strong> Internet protocol (IP) address, browser type and version, time zone setting, browser plug-in types and versions, operating system and platform</li>
          <li><strong>Usage Data:</strong> Information about how you use our website and services</li>
          <li><strong>Marketing and Communications Data:</strong> Your preferences in receiving marketing from us</li>
        </ul>
        
        <h3>Automated Collection</h3>
        <p>As you interact with our website, we may automatically collect Technical Data about your equipment, browsing actions, and patterns. We collect this data by using cookies, server logs, and other similar technologies.</p>
      `
    },
    {
      id: 'data-use',
      title: 'How We Use Your Data',
      content: `
        <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
        <ul>
          <li>To provide and maintain our services</li>
          <li>To notify you about changes to our services</li>
          <li>To allow you to participate in interactive features of our service</li>
          <li>To provide customer support</li>
          <li>To gather analysis or valuable information so that we can improve our services</li>
          <li>To monitor the usage of our service</li>
          <li>To detect, prevent and address technical issues</li>
          <li>To provide you with news, special offers and general information about other goods, services and events which we offer</li>
        </ul>
        
        <h3>Legal Basis for Processing</h3>
        <p>We process your personal information under the following legal bases:</p>
        <ul>
          <li><strong>Consent:</strong> You have given your consent for processing personal data for one or more specific purposes</li>
          <li><strong>Contract:</strong> Processing is necessary for the performance of a contract with you</li>
          <li><strong>Legal Obligation:</strong> Processing is necessary for compliance with a legal obligation</li>
          <li><strong>Legitimate Interests:</strong> Processing is necessary for the purposes of the legitimate interests pursued by us</li>
        </ul>
      `
    },
    {
      id: 'data-sharing',
      title: 'Data Sharing & Disclosure',
      content: `
        <p>We may share your personal information in the following situations:</p>
        
        <h3>With Service Providers</h3>
        <p>We may share your personal information with Service Providers to monitor and analyze the use of our service, to show advertisements to you, to contact you, or for payment processing.</p>
        
        <h3>For Business Transfers</h3>
        <p>We may share or transfer your personal information in connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business to another company.</p>
        
        <h3>With Affiliates</h3>
        <p>We may share your information with our affiliates, in which case we will require those affiliates to honor this privacy policy.</p>
        
        <h3>With Business Partners</h3>
        <p>We may share your information with our business partners to offer you certain products, services, or promotions.</p>
        
        <h3>With Your Consent</h3>
        <p>We may disclose your personal information for any other purpose with your consent.</p>
      `
    },
    {
      id: 'data-security',
      title: 'Data Security',
      content: `
        <p>The security of your data is important to us. We implement appropriate technical and organizational measures to protect your personal data against unauthorized or unlawful processing, accidental loss, destruction, or damage.</p>
        
        <h3>Our Security Measures Include:</h3>
        <ul>
          <li>Encryption of data in transit using TLS/SSL</li>
          <li>Secure data centers with physical access controls</li>
          <li>Regular security audits and vulnerability assessments</li>
          <li>Access controls and authentication mechanisms</li>
          <li>Regular data backups and disaster recovery procedures</li>
          <li>Employee training on data protection and security</li>
        </ul>
        
        <p>However, no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal data, we cannot guarantee its absolute security.</p>
      `
    },
    {
      id: 'data-retention',
      title: 'Data Retention',
      content: `
        <p>We will retain your personal data only for as long as is necessary for the purposes set out in this privacy policy. We will retain and use your personal data to the extent necessary to comply with our legal obligations, resolve disputes, and enforce our legal agreements and policies.</p>
        
        <h3>Retention Periods:</h3>
        <ul>
          <li><strong>Marketing Data:</strong> Until you unsubscribe or request deletion</li>
          <li><strong>Contract Data:</strong> 7 years after contract termination for tax and legal purposes</li>
          <li><strong>Technical Data:</strong> 26 months for analytics and improvement purposes</li>
          <li><strong>Inquiry Data:</strong> 2 years for customer service and follow-up</li>
        </ul>
        
        <p>We will also retain usage data for internal analysis purposes. Usage data is generally retained for a shorter period, except when this data is used to strengthen the security or to improve the functionality of our service, or we are legally obligated to retain this data for longer periods.</p>
      `
    },
    {
      id: 'your-rights',
      title: 'Your Rights',
      content: `
        <p>Depending on your location, you may have certain rights regarding your personal data:</p>
        
        <h3>Right to Access</h3>
        <p>You have the right to request copies of your personal data.</p>
        
        <h3>Right to Rectification</h3>
        <p>You have the right to request that we correct any information you believe is inaccurate or complete information you believe is incomplete.</p>
        
        <h3>Right to Erasure</h3>
        <p>You have the right to request that we erase your personal data, under certain conditions.</p>
        
        <h3>Right to Restrict Processing</h3>
        <p>You have the right to request that we restrict the processing of your personal data, under certain conditions.</p>
        
        <h3>Right to Object to Processing</h3>
        <p>You have the right to object to our processing of your personal data, under certain conditions.</p>
        
        <h3>Right to Data Portability</h3>
        <p>You have the right to request that we transfer the data that we have collected to another organization, or directly to you, under certain conditions.</p>
        
        <h3>Right to Withdraw Consent</h3>
        <p>Where we are relying on consent to process your personal data, you have the right to withdraw your consent at any time.</p>
      `
    },
    {
      id: 'cookies',
      title: 'Cookies & Tracking',
      content: `
        <p>We use cookies and similar tracking technologies to track the activity on our service and store certain information.</p>
        
        <h3>Types of Cookies We Use:</h3>
        
        <h4>Essential Cookies</h4>
        <p>These cookies are necessary for the website to function and cannot be switched off in our systems.</p>
        
        <h4>Analytics Cookies</h4>
        <p>These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site.</p>
        
        <h4>Functional Cookies</h4>
        <p>These cookies enable the website to provide enhanced functionality and personalization.</p>
        
        <h4>Marketing Cookies</h4>
        <p>These cookies may be set through our site by our advertising partners to build a profile of your interests.</p>
        
        <h3>Cookie Management</h3>
        <p>You can set your browser to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable or refuse cookies, please note that some parts of this website may become inaccessible or not function properly.</p>
      `
    },
    {
      id: 'third-party',
      title: 'Third-Party Services',
      content: `
        <p>Our service may contain links to other websites that are not operated by us. If you click on a third-party link, you will be directed to that third party's site. We strongly advise you to review the privacy policy of every site you visit.</p>
        
        <h3>Third-Party Services We Use:</h3>
        <ul>
          <li><strong>Google Analytics:</strong> For website analytics and performance tracking</li>
          <li><strong>Stripe:</strong> For payment processing</li>
          <li><strong>SendGrid:</strong> For email communications</li>
          <li><strong>Cloudflare:</strong> For content delivery and security</li>
          <li><strong>Intercom:</strong> For customer support and communication</li>
        </ul>
        
        <p>We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.</p>
      `
    },
    {
      id: 'international',
      title: 'International Transfers',
      content: `
        <p>Your information, including personal data, may be transferred to — and maintained on — computers located outside of your state, province, country, or other governmental jurisdiction where the data protection laws may differ from those of your jurisdiction.</p>
        
        <p>If you are located outside United States and choose to provide information to us, please note that we transfer the data, including personal data, to United States and process it there.</p>
        
        <p>Your consent to this privacy policy followed by your submission of such information represents your agreement to that transfer.</p>
        
        <h3>Data Transfer Safeguards</h3>
        <p>We will take all steps reasonably necessary to ensure that your data is treated securely and in accordance with this privacy policy and no transfer of your personal data will take place to an organization or a country unless there are adequate controls in place including the security of your data and other personal information.</p>
      `
    },
    {
      id: 'children',
      title: "Children's Privacy",
      content: `
        <p>Our service does not address anyone under the age of 18 ("Children").</p>
        
        <p>We do not knowingly collect personally identifiable information from anyone under the age of 18. If you are a parent or guardian and you are aware that your child has provided us with personal data, please contact us. If we become aware that we have collected personal data from children without verification of parental consent, we take steps to remove that information from our servers.</p>
        
        <p>If we need to rely on consent as a legal basis for processing your information and your country requires consent from a parent, we may require your parent's consent before we collect and use that information.</p>
      `
    },
    {
      id: 'changes',
      title: 'Policy Changes',
      content: `
        <p>We may update our privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last Updated" date at the top of this privacy policy.</p>
        
        <p>You are advised to review this privacy policy periodically for any changes. Changes to this privacy policy are effective when they are posted on this page.</p>
        
        <h3>Notification of Changes</h3>
        <p>We will let you know via email and/or a prominent notice on our service, prior to the change becoming effective and update the "last updated" date at the top of this privacy policy.</p>
        
        <h3>Material Changes</h3>
        <p>If we make material changes to this privacy policy, we will notify you either through the email address you have provided us, or by placing a prominent notice on our website.</p>
      `
    }
  ];

  const consentOptions = [
    { id: 'essential', label: 'Essential Cookies', required: true, description: 'Required for the website to function' },
    { id: 'analytics', label: 'Analytics Cookies', required: false, description: 'Help us understand how visitors interact' },
    { id: 'functional', label: 'Functional Cookies', required: false, description: 'Enable enhanced functionality' },
    { id: 'marketing', label: 'Marketing Cookies', required: false, description: 'Used for advertising purposes' }
  ];

  const downloadPDF = () => {
    // In a real app, this would link to an actual PDF
    alert('Privacy Policy PDF download would start. In production, link to actual PDF file.');
  };

  const handleConsentSubmit = (e) => {
    e.preventDefault();
    // In real app, this would save preferences to cookies/localStorage
    alert('Your consent preferences have been saved.');
  };

  const requestData = (type) => {
    // In real app, this would trigger data request process
    alert(`Request for ${type} submitted. We will process your request within 30 days.`);
  };

  return (
    <div className={styles.privacyPolicyPage}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.headerIcon}>
            <Shield size={48} />
          </div>
          <div>
            <h1 className={styles.title}>Privacy Policy</h1>
            <p className={styles.subtitle}>
              Last Updated: <span className={styles.date}>March 15, 2024</span>
            </p>
            <p className={styles.summary}>
              This Privacy Policy describes how WebDev Studio collects, uses, and discloses your 
              personal information when you use our services.
            </p>
          </div>
        </div>
        <div className={styles.headerActions}>
          <button onClick={downloadPDF} className={styles.downloadButton}>
            <Download size={20} />
            Download PDF Version
          </button>
        </div>
      </header>

      <div className={styles.mainLayout}>
        {/* Sidebar Navigation */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarContent}>
            <h3>Policy Sections</h3>
            <nav className={styles.sidebarNav}>
              {policySections.map((section) => (
                <button
                  key={section.id}
                  className={`${styles.navButton} ${activeSection === section.id ? styles.active : ''}`}
                  onClick={() => setActiveSection(section.id)}
                >
                  {section.title}
                  <ChevronDown className={`${styles.navIcon} ${activeSection === section.id ? styles.active : ''}`} />
                </button>
              ))}
            </nav>

            <div className={styles.quickActions}>
              <h3>Quick Actions</h3>
              <button onClick={() => requestData('access')} className={styles.actionButton}>
                <Eye size={16} />
                Request Data Access
              </button>
              <button onClick={() => requestData('deletion')} className={styles.actionButton}>
                <Trash2 size={16} />
                Request Data Deletion
              </button>
              <button onClick={() => setActiveSection('cookies')} className={styles.actionButton}>
                <Settings size={16} />
                Manage Cookies
              </button>
            </div>

            <div className={styles.contactInfo}>
              <h3>Contact Us</h3>
              <div className={styles.contactItem}>
                <Mail size={16} />
                <span>privacy@webdevstudio.com</span>
              </div>
              <div className={styles.contactItem}>
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className={styles.contactItem}>
                <Home size={16} />
                <span>123 Tech Street, San Francisco, CA</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className={styles.mainContent}>
          {/* Active Section Content */}
          <section className={styles.contentSection}>
            <h2 className={styles.sectionTitle}>
              {policySections.find(s => s.id === activeSection)?.title}
            </h2>
            <div 
              className={styles.sectionContent}
              dangerouslySetInnerHTML={{ 
                __html: policySections.find(s => s.id === activeSection)?.content 
              }}
            />
          </section>

          {/* Cookie Consent Manager */}
          {activeSection === 'cookies' && (
            <div className={styles.cookieManager}>
              <h3>Cookie Consent Preferences</h3>
              <p>Manage your cookie preferences below. Essential cookies cannot be disabled.</p>
              
              <form onSubmit={handleConsentSubmit} className={styles.cookieForm}>
                <div className={styles.cookieOptions}>
                  {consentOptions.map((option) => (
                    <div key={option.id} className={styles.cookieOption}>
                      <div className={styles.optionHeader}>
                        <div className={styles.optionCheckbox}>
                          <input
                            type="checkbox"
                            id={option.id}
                            defaultChecked={option.required}
                            disabled={option.required}
                            onChange={(e) => !option.required && setConsentChecked(e.target.checked)}
                          />
                          <label htmlFor={option.id}>
                            {option.label}
                            {option.required && <span className={styles.requiredBadge}>Required</span>}
                          </label>
                        </div>
                      </div>
                      <p className={styles.optionDescription}>{option.description}</p>
                    </div>
                  ))}
                </div>
                
                <div className={styles.formActions}>
                  <button type="submit" className={styles.saveButton}>
                    Save Preferences
                  </button>
                  <button type="button" className={styles.acceptAllButton}>
                    Accept All Cookies
                  </button>
                  <button type="button" className={styles.rejectAllButton}>
                    Reject Non-Essential
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Data Rights Request */}
          {activeSection === 'your-rights' && (
            <div className={styles.rightsSection}>
              <h3>Exercise Your Rights</h3>
              <p>Submit a request to exercise your data protection rights.</p>
              
              <div className={styles.rightsGrid}>
                <div className={styles.rightCard}>
                  <Eye className={styles.rightIcon} />
                  <h4>Access Your Data</h4>
                  <p>Request a copy of all personal data we hold about you.</p>
                  <button onClick={() => requestData('access')} className={styles.rightButton}>
                    Request Access
                  </button>
                </div>
                
                <div className={styles.rightCard}>
                  <FileText className={styles.rightIcon} />
                  <h4>Correct Your Data</h4>
                  <p>Request correction of inaccurate or incomplete data.</p>
                  <button onClick={() => requestData('correction')} className={styles.rightButton}>
                    Request Correction
                  </button>
                </div>
                
                <div className={styles.rightCard}>
                  <Trash2 className={styles.rightIcon} />
                  <h4>Delete Your Data</h4>
                  <p>Request deletion of your personal data under certain conditions.</p>
                  <button onClick={() => requestData('deletion')} className={styles.rightButton}>
                    Request Deletion
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Policy Version History */}
          <div className={styles.versionHistory}>
            <h3>Version History</h3>
            <div className={styles.versions}>
              <div className={styles.version}>
                <Calendar size={16} />
                <div>
                  <strong>March 15, 2024</strong>
                  <span>Current Version</span>
                </div>
              </div>
              <div className={styles.version}>
                <Calendar size={16} />
                <div>
                  <strong>January 10, 2024</strong>
                  <span>Added GDPR compliance updates</span>
                </div>
              </div>
              <div className={styles.version}>
                <Calendar size={16} />
                <div>
                  <strong>October 5, 2023</strong>
                  <span>Updated cookie policy section</span>
                </div>
              </div>
              <div className={styles.version}>
                <Calendar size={16} />
                <div>
                  <strong>June 20, 2023</strong>
                  <span>Initial privacy policy</span>
                </div>
              </div>
            </div>
          </div>

          {/* Important Notices */}
          <div className={styles.notices}>
            <div className={styles.notice}>
              <AlertCircle className={styles.noticeIcon} />
              <div>
                <h4>Important Notice</h4>
                <p>This privacy policy may be updated periodically. Please check back regularly for updates.</p>
              </div>
            </div>
            
            <div className={styles.notice}>
              <Globe className={styles.noticeIcon} />
              <div>
                <h4>International Users</h4>
                <p>Your data may be transferred to and processed in countries other than your own.</p>
              </div>
            </div>
            
            <div className={styles.notice}>
              <MessageSquare className={styles.noticeIcon} />
              <div>
                <h4>Contact Information</h4>
                <p>For privacy-related inquiries, email us at privacy@webdevstudio.com</p>
              </div>
            </div>
          </div>

          {/* Policy Acceptance */}
          <div className={styles.acceptance}>
            <div className={styles.acceptanceContent}>
              <CheckCircle className={styles.acceptanceIcon} />
              <div>
                <h3>By using our services, you acknowledge that you have read and understood this privacy policy.</h3>
                <p>If you do not agree with any part of this policy, please discontinue use of our services.</p>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerLinks}>
            <a href="/terms" className={styles.footerLink}>
              Terms of Service
            </a>
            <span className={styles.separator}>•</span>
            <a href="/cookies" className={styles.footerLink}>
              Cookie Policy
            </a>
            <span className={styles.separator}>•</span>
            <a href="/contact" className={styles.footerLink}>
              Contact Us
            </a>
          </div>
          
          <p className={styles.copyright}>
            © {new Date().getFullYear()} WebDev Studio. All rights reserved.
          </p>
          
          <div className={styles.complianceBadges}>
            <span className={styles.badge}>GDPR Compliant</span>
            <span className={styles.badge}>CCPA Ready</span>
            <span className={styles.badge}>Privacy Shield</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PrivacyPolicy;