import React, { useState, useEffect } from 'react';
import styles from './Terms.module.css';

// Icons (you can replace these with your icon library)
const Icons = {
  Document: () => <span>📄</span>,
  Download: () => <span>⬇️</span>,
  Clock: () => <span>⏰</span>,
  Check: () => <span>✅</span>,
  Warning: () => <span>⚠️</span>,
  Info: () => <span>ℹ️</span>,
  ArrowRight: () => <span>→</span>,
  Mail: () => <span>✉️</span>,
  Phone: () => <span>📞</span>,
  Globe: () => <span>🌐</span>,
  Users: () => <span>👥</span>,
  Shield: () => <span>🛡️</span>,
  Law: () => <span>⚖️</span>,
  Ban: () => <span>🚫</span>,
  AlertTriangle: () => <span>⚠️</span>,
  Flag: () => <span>🚩</span>,
  ThumbsUp: () => <span>👍</span>,
  ThumbsDown: () => <span>👎</span>,
};

const TermsOfUse = () => {
  const [activeSection, setActiveSection] = useState('introduction');
  const [accepted, setAccepted] = useState(false);
  const [lastUpdated] = useState('December 17, 2023');
  const [effectiveDate] = useState('January 1, 2024');

  useEffect(() => {
    // Check if user has already accepted terms
    const hasAccepted = localStorage.getItem('termsAccepted') === 'true';
    setAccepted(hasAccepted);
  }, []);

  const handleAccept = () => {
    localStorage.setItem('termsAccepted', 'true');
    setAccepted(true);
    alert('Thank you for accepting our Terms of Use!');
  };

  const handleDecline = () => {
    alert('You must accept the Terms of Use to continue using our services.');
  };

  const handleDownload = () => {
    // Create a printable version of the terms
    const printContent = document.getElementById('terms-content').innerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Terms of Use - ${new Date().toLocaleDateString()}</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; padding: 20px; }
            h1 { color: #2c3e50; border-bottom: 2px solid #3498db; }
            h2 { color: #34495e; margin-top: 30px; }
            .section { margin-bottom: 30px; }
            .important { background: #fff3cd; padding: 15px; border-left: 4px solid #ffc107; }
          </style>
        </head>
        <body>
          <h1>Terms of Use</h1>
          <p><strong>Effective Date:</strong> ${effectiveDate}</p>
          <p><strong>Last Updated:</strong> ${lastUpdated}</p>
          <hr>
          ${printContent}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const sections = [
    { id: 'introduction', title: 'Introduction', number: '1' },
    { id: 'definitions', title: 'Definitions', number: '2' },
    { id: 'account-registration', title: 'Account Registration', number: '3' },
    { id: 'user-obligations', title: 'User Obligations', number: '4' },
    { id: 'prohibited-activities', title: 'Prohibited Activities', number: '5' },
    { id: 'intellectual-property', title: 'Intellectual Property', number: '6' },
    { id: 'user-content', title: 'User Content', number: '7' },
    { id: 'termination', title: 'Termination', number: '8' },
    { id: 'disclaimer', title: 'Disclaimer', number: '9' },
    { id: 'limitation-liability', title: 'Limitation of Liability', number: '10' },
    { id: 'governing-law', title: 'Governing Law', number: '11' },
    { id: 'changes-terms', title: 'Changes to Terms', number: '12' },
    { id: 'contact', title: 'Contact Information', number: '13' },
  ];

  return (
    <div className={styles.termsOfUsePage}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.headerIcon}>
            <Icons.Document />
          </div>
          <div>
            <h1 className={styles.title}>Terms of Use</h1>
            <p className={styles.subtitle}>Legal agreement between you and our company</p>
            <div className={styles.date}>Effective: {effectiveDate}</div>
            <p className={styles.summary}>
              These Terms of Use govern your access to and use of our website, services, and applications. 
              Please read them carefully before using our services.
            </p>
          </div>
        </div>
        
        <div className={styles.headerActions}>
          <div className={styles.lastUpdated}>
            <Icons.Clock />
            <span>Last updated: {lastUpdated}</span>
          </div>
          <button className={styles.downloadButton} onClick={handleDownload}>
            <Icons.Download />
            <span>Download PDF Version</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className={styles.mainLayout}>
        {/* Sidebar - Table of Contents */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarContent}>
            <div>
              <h3><Icons.Document /> Table of Contents</h3>
              <nav className={styles.tocNav}>
                {sections.map((section) => (
                  <button
                    key={section.id}
                    className={`${styles.tocButton} ${activeSection === section.id ? styles.active : ''}`}
                    onClick={() => scrollToSection(section.id)}
                  >
                    <span className={styles.tocNumber}>{section.number}</span>
                    <span>{section.title}</span>
                  </button>
                ))}
              </nav>
            </div>

            <div className={styles.quickActions}>
              <h3><Icons.Info /> Quick Actions</h3>
              <button className={styles.actionButton} onClick={handleDownload}>
                <Icons.Download />
                <span>Download Terms</span>
              </button>
              <button className={styles.actionButton} onClick={() => scrollToSection('contact')}>
                <Icons.Mail />
                <span>Contact Legal Team</span>
              </button>
              <button className={styles.actionButton} onClick={() => window.print()}>
                <Icons.Document />
                <span>Print This Page</span>
              </button>
            </div>

            <div className={styles.contactInfo}>
              <h3><Icons.Users /> Need Help?</h3>
              <div className={styles.contactItem}>
                <Icons.Mail />
                <span>mehdi19052002@gmail.com</span>
              </div>
              <div className={styles.contactItem}>
                <Icons.Phone />
                <span>+98 (901) 199-7810</span>
              </div>
              <div className={styles.contactItem}>
                <Icons.Globe />
                <span>Saturday-Thursday, 8AM-10PM EST</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className={styles.mainContent} id="terms-content">
          {/* Introduction */}
          <section id="introduction" className={styles.contentSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionNumber}>1</div>
              <h2 className={styles.sectionTitle}>Introduction</h2>
            </div>
            <div className={styles.sectionContent}>
              <p>
                Welcome to our platform. These Terms of Use ("Terms") constitute a legally binding agreement 
                made between you, whether personally or on behalf of an entity ("you") and our company 
                ("we," "us," or "our"), concerning your access to and use of our website, services, 
                and applications (collectively, the "Services").
              </p>
              
              <div className={styles.importantNote}>
                <Icons.Warning />
                <div>
                  <h4>Important Notice</h4>
                  <p>
                    By accessing or using our Services, you acknowledge that you have read, understood, 
                    and agree to be bound by these Terms. If you do not agree with these Terms, you must 
                    immediately cease using our Services.
                  </p>
                </div>
              </div>

              <p>
                These Terms apply to all visitors, users, and others who wish to access or use the Services. 
                We may modify these Terms at any time, and such modifications shall be effective immediately 
                upon posting the updated Terms on our website.
              </p>
            </div>
          </section>

          {/* Definitions */}
          <section id="definitions" className={styles.contentSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionNumber}>2</div>
              <h2 className={styles.sectionTitle}>Definitions</h2>
            </div>
            <div className={styles.sectionContent}>
              <p>For the purposes of these Terms:</p>
              
              <div className={styles.definitionList}>
                <div className={styles.definitionTerm}>
                  <Icons.Info />
                  <span>"Services"</span>
                </div>
                <p className={styles.definitionDescription}>
                  refers to our website, mobile applications, APIs, and any related services provided by us.
                </p>

                <div className={styles.definitionTerm}>
                  <Icons.Info />
                  <span>"User Content"</span>
                </div>
                <p className={styles.definitionDescription}>
                  means any content that users post, upload, share, store, or otherwise provide through the Services.
                </p>

                <div className={styles.definitionTerm}>
                  <Icons.Info />
                  <span>"Account"</span>
                </div>
                <p className={styles.definitionDescription}>
                  refers to the unique account created for you to access our Services or parts of our Services.
                </p>

                <div className={styles.definitionTerm}>
                  <Icons.Info />
                  <span>"Intellectual Property Rights"</span>
                </div>
                <p className={styles.definitionDescription}>
                  means all patent rights, copyright rights, trademark rights, and any other intellectual property rights.
                </p>
              </div>
            </div>
          </section>

          {/* Account Registration */}
          <section id="account-registration" className={styles.contentSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionNumber}>3</div>
              <h2 className={styles.sectionTitle}>Account Registration</h2>
            </div>
            <div className={styles.sectionContent}>
              <h3>Eligibility</h3>
              <p>
                To use our Services, you must be at least 18 years of age or the age of majority in your 
                jurisdiction, whichever is higher. By using our Services, you represent and warrant that:
              </p>
              <ul>
                <li>You have the legal capacity to enter into these Terms</li>
                <li>You are not a minor in your jurisdiction</li>
                <li>You will not access the Services through automated or non-human means</li>
                <li>You will not use the Services for any illegal or unauthorized purpose</li>
              </ul>

              <h3>Account Security</h3>
              <p>
                You are responsible for maintaining the confidentiality of your login credentials and 
                for all activities that occur under your account. You agree to immediately notify us 
                of any unauthorized use of your account or any other breach of security.
              </p>

              <div className={styles.importantNote}>
                <Icons.Shield />
                <div>
                  <h4>Security Responsibility</h4>
                  <p>
                    We reserve the right to remove, reclaim, or change a username you select if we determine, 
                    in our sole discretion, that such username is inappropriate, obscene, or otherwise objectionable.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* User Obligations */}
          <section id="user-obligations" className={styles.contentSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionNumber}>4</div>
              <h2 className={styles.sectionTitle}>User Obligations</h2>
            </div>
            <div className={styles.sectionContent}>
              <p>As a user of our Services, you agree to:</p>
              <ul>
                <li>Provide accurate and complete information when creating an account</li>
                <li>Keep your account information updated</li>
                <li>Maintain the security of your account</li>
                <li>Promptly notify us of any security breaches</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Respect the intellectual property rights of others</li>
              </ul>
            </div>
          </section>

          {/* Prohibited Activities */}
          <section id="prohibited-activities" className={styles.contentSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionNumber}>5</div>
              <h2 className={styles.sectionTitle}>Prohibited Activities</h2>
            </div>
            <div className={styles.sectionContent}>
              <p>
                You may not access or use the Services for any purpose other than that for which we make 
                the Services available. The Services may not be used in connection with any commercial 
                endeavors except those that are specifically endorsed or approved by us.
              </p>

              <div className={styles.prohibitedSection}>
                <h3>Specifically, you agree not to:</h3>
                <div className={styles.prohibitedList}>
                  <div className={styles.prohibitedItem}>
                    <Icons.Ban />
                    <span>Systematically retrieve data or content</span>
                  </div>
                  <div className={styles.prohibitedItem}>
                    <Icons.Ban />
                    <span>Trick or defraud other users</span>
                  </div>
                  <div className={styles.prohibitedItem}>
                    <Icons.Ban />
                    <span>Circumvent security features</span>
                  </div>
                  <div className={styles.prohibitedItem}>
                    <Icons.Ban />
                    <span>Engage in unauthorized framing</span>
                  </div>
                  <div className={styles.prohibitedItem}>
                    <Icons.Ban />
                    <span>Upload viruses or malicious code</span>
                  </div>
                  <div className={styles.prohibitedItem}>
                    <Icons.Ban />
                    <span>Harass or intimidate others</span>
                  </div>
                  <div className={styles.prohibitedItem}>
                    <Icons.Ban />
                    <span>Submit false reports</span>
                  </div>
                  <div className={styles.prohibitedItem}>
                    <Icons.Ban />
                    <span>Interfere with service operations</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Intellectual Property */}
          <section id="intellectual-property" className={styles.contentSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionNumber}>6</div>
              <h2 className={styles.sectionTitle}>Intellectual Property</h2>
            </div>
            <div className={styles.sectionContent}>
              <p>
                Unless otherwise indicated, the Services are our proprietary property and all source code, 
                databases, functionality, software, website designs, audio, video, text, photographs, and 
                graphics on the Services (collectively, the "Content") and the trademarks, service marks, 
                and logos contained therein (the "Marks") are owned or controlled by us or licensed to us, 
                and are protected by copyright and trademark laws and various other intellectual property 
                rights and unfair competition laws.
              </p>
              
              <div className={styles.importantNote}>
                <Icons.Law />
                <div>
                  <h4>Limited License</h4>
                  <p>
                    We grant you a limited, non-exclusive, non-transferable, and revocable license to 
                    access and use the Services for your personal, non-commercial use only.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* User Content */}
          <section id="user-content" className={styles.contentSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionNumber}>7</div>
              <h2 className={styles.sectionTitle}>User Content</h2>
            </div>
            <div className={styles.sectionContent}>
              <h3>Ownership and Responsibility</h3>
              <p>
                You retain ownership of any User Content you submit, post, display, or otherwise make 
                available on the Services. However, by submitting User Content, you grant us a worldwide, 
                perpetual, irrevocable, non-exclusive, royalty-free license to use, reproduce, modify, 
                adapt, publish, translate, and distribute such User Content.
              </p>

              <h3>Content Standards</h3>
              <p>User Content must not:</p>
              <ul>
                <li>Be unlawful, threatening, abusive, harassing, or defamatory</li>
                <li>Infringe any patent, trademark, trade secret, copyright, or other intellectual property rights</li>
                <li>Contain viruses or other harmful components</li>
                <li>Contain unsolicited promotional materials or "spam"</li>
                <li>Impersonate any person or entity</li>
              </ul>
            </div>
          </section>

          {/* Termination */}
          <section id="termination" className={styles.contentSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionNumber}>8</div>
              <h2 className={styles.sectionTitle}>Termination</h2>
            </div>
            <div className={styles.sectionContent}>
              <div className={styles.terminationSection}>
                <h3>Termination Rights</h3>
                <p>
                  We may terminate or suspend your account and bar access to the Services immediately, 
                  without prior notice or liability, under our sole discretion, for any reason whatsoever, 
                  including but not limited to a breach of these Terms.
                </p>
                <p>
                  If you wish to terminate your account, you may simply discontinue using the Services or 
                  contact us to request account deletion.
                </p>
              </div>

              <h4>Consequences of Termination</h4>
              <p>
                Upon termination, your right to use the Services will immediately cease. If you wish to 
                terminate your account, you may simply discontinue using the Services.
              </p>
            </div>
          </section>

          {/* Disclaimer */}
          <section id="disclaimer" className={styles.contentSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionNumber}>9</div>
              <h2 className={styles.sectionTitle}>Disclaimer</h2>
            </div>
            <div className={styles.sectionContent}>
              <p>
                THE SERVICES ARE PROVIDED ON AN "AS-IS" AND "AS AVAILABLE" BASIS. YOU AGREE THAT YOUR USE 
                OF THE SERVICES WILL BE AT YOUR SOLE RISK. TO THE FULLEST EXTENT PERMITTED BY LAW, WE 
                DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, IN CONNECTION WITH THE SERVICES AND YOUR USE THEREOF.
              </p>
              
              <div className={styles.importantNote}>
                <Icons.AlertTriangle />
                <div>
                  <h4>No Warranties</h4>
                  <p>
                    We make no warranties or representations about the accuracy or completeness of the 
                    Services' content or the content of any websites linked to the Services.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Limitation of Liability */}
          <section id="limitation-liability" className={styles.contentSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionNumber}>10</div>
              <h2 className={styles.sectionTitle}>Limitation of Liability</h2>
            </div>
            <div className={styles.sectionContent}>
              <p>
                IN NO EVENT SHALL WE BE LIABLE FOR ANY INDIRECT, CONSEQUENTIAL, EXEMPLARY, INCIDENTAL, 
                SPECIAL, OR PUNITIVE DAMAGES, INCLUDING LOST PROFIT, ARISING FROM YOUR USE OF THE SERVICES, 
                EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
              </p>
              
              <h4>Maximum Liability</h4>
              <p>
                Our liability to you for any cause whatsoever and regardless of the form of the action, 
                will at all times be limited to the amount paid, if any, by you to us during the six (6) 
                month period prior to any cause of action arising.
              </p>
            </div>
          </section>

          {/* Governing Law */}
          <section id="governing-law" className={styles.contentSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionNumber}>11</div>
              <h2 className={styles.sectionTitle}>Governing Law</h2>
            </div>
            <div className={styles.sectionContent}>
              <div className={styles.governingLaw}>
                <h3>Jurisdiction and Venue</h3>
                <p>
                  These Terms shall be governed by and defined in accordance with the laws of the State of 
                  California. Our failure to enforce any right or provision of these Terms will not be 
                  considered a waiver of those rights.
                </p>
                <p>
                  Any dispute arising from these Terms will be resolved in the state or federal courts 
                  located in San Francisco County, California.
                </p>
              </div>
            </div>
          </section>

          {/* Changes to Terms */}
          <section id="changes-terms" className={styles.contentSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionNumber}>12</div>
              <h2 className={styles.sectionTitle}>Changes to Terms</h2>
            </div>
            <div className={styles.sectionContent}>
              <p>
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. 
                If a revision is material, we will provide at least 30 days' notice prior to any new terms 
                taking effect.
              </p>
              
              <div className={styles.importantNote}>
                <Icons.Flag />
                <div>
                  <h4>Continuing Use</h4>
                  <p>
                    By continuing to access or use our Services after any revisions become effective, 
                    you agree to be bound by the revised terms. If you do not agree to the new terms, 
                    you are no longer authorized to use the Services.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section id="contact" className={styles.contentSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionNumber}>13</div>
              <h2 className={styles.sectionTitle}>Contact Information</h2>
            </div>
            <div className={styles.sectionContent}>
              <p>
                If you have any questions about these Terms, please contact us at:
              </p>
              
              <div className={styles.contactInfo} style={{marginTop: '2rem'}}>
                <div className={styles.contactItem}>
                  <Icons.Mail />
                  <div>
                    <strong>Email:</strong> mehdi19052002@gmail.com
                  </div>
                </div>
                <div className={styles.contactItem}>
                  <Icons.Phone />
                  <div>
                    <strong>Phone:</strong> +98 (901) 199-7810
                  </div>
                </div>
                <div className={styles.contactItem}>
                  <Icons.Globe />
                  <div>
                    <strong>Address:</strong> Motahari St. <br />
                    Mahshahr Port, Khuzestan Province<br />
                    Iran I.R.
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Acceptance Section */}
          <section className={styles.acceptanceSection}>
            <div className={styles.acceptanceContent}>
              <div className={styles.acceptanceIcon}>
                <Icons.ThumbsUp />
              </div>
              <h3>Accept Terms of Use</h3>
              <p>
                By clicking "I Accept", you acknowledge that you have read, understood, and agree to be bound 
                by these Terms of Use. Your continued use of our Services constitutes acceptance of these terms.
              </p>
              
              {accepted ? (
                <div style={{background: 'rgba(255,255,255,0.2)', padding: '1rem', borderRadius: '0.5rem'}}>
                  <p style={{margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                    <Icons.Check /> You have accepted the Terms of Use on {new Date().toLocaleDateString()}
                  </p>
                </div>
              ) : (
                <div className={styles.acceptanceActions}>
                  <button className={styles.acceptButton} onClick={handleAccept}>
                    <Icons.ThumbsUp /> I Accept
                  </button>
                  <button className={styles.declineButton} onClick={handleDecline}>
                    <Icons.ThumbsDown /> I Decline
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerLinks}>
            <a href="/privacy" className={styles.footerLink}>Privacy Policy</a>
            <span className={styles.separator}>•</span>
            <a href="/cookies" className={styles.footerLink}>Cookie Policy</a>
            <span className={styles.separator}>•</span>
            <a href="/legal" className={styles.footerLink}>Legal Notice</a>
            <span className={styles.separator}>•</span>
            <a href="/contact" className={styles.footerLink}>Contact Us</a>
          </div>
          
          <div className={styles.complianceBadges}>
            <div className={styles.badge}>
              <Icons.Shield />
              <span>GDPR Compliant</span>
            </div>
            <div className={styles.badge}>
              <Icons.Shield />
              <span>CCPA Compliant</span>
            </div>
            <div className={styles.badge}>
              <Icons.Shield />
              <span>ISO 27001 Certified</span>
            </div>
          </div>
          
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Company Name. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default TermsOfUse;