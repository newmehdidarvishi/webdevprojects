import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Add this import
import styles from './Contact.module.css';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle, 
  AlertCircle,
  MessageSquare,
  Calendar,
  Users,
  Globe,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ChevronRight
} from 'lucide-react';

const Contact = () => {
  const navigate = useNavigate(); // Initialize navigate
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    budget: '',
    message: '',
    agreeToTerms: false
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    error: false,
    message: ''
  });

  const [activeTab, setActiveTab] = useState('general');

  const projectTypes = [
    'Web Application',
    'E-commerce Store',
    'Mobile App',
    'Website Redesign',
    'Maintenance & Support',
    'Other'
  ];

  const budgetRanges = [
    'Less than $5,000',
    '$5,000 - $15,000',
    '$15,000 - $30,000',
    '$30,000 - $50,000',
    '$50,000+',
    'Not sure yet'
  ];

  const faqCategories = {
    general: [
      {
        question: 'How long does it take to get a response?',
        answer: 'We respond to all inquiries within 24 hours during business days. For urgent matters, you can call us directly.'
      },
      {
        question: 'Do you offer free consultations?',
        answer: 'Yes! We offer free 30-minute consultations to discuss your project requirements and provide initial guidance.'
      },
      {
        question: 'What information should I provide in my inquiry?',
        answer: 'Please include your project goals, target audience, timeline, and any specific requirements you have in mind.'
      }
    ],
    project: [
      {
        question: 'What is your typical project timeline?',
        answer: 'Project timelines vary based on complexity. Simple websites take 4-6 weeks, while complex applications can take 8-16 weeks.'
      },
      {
        question: 'Do you work with international clients?',
        answer: 'Absolutely! We work with clients worldwide and have experience managing remote projects across different time zones.'
      },
      {
        question: 'Can you work with existing codebases?',
        answer: 'Yes, we specialize in both greenfield projects and working with existing codebases to add features or improve performance.'
      }
    ],
    pricing: [
      {
        question: 'What is your pricing model?',
        answer: 'We offer fixed-price projects for well-defined scopes and hourly rates for ongoing work. We provide detailed quotes upfront.'
      },
      {
        question: 'Are there any hidden costs?',
        answer: 'No hidden costs. All expenses are clearly outlined in our proposals before work begins.'
      },
      {
        question: 'Do you offer maintenance packages?',
        answer: 'Yes, we offer monthly maintenance packages starting at $299/month for updates, security, and support.'
      }
    ]
  };

  const teamMembers = [
    {
      name: 'Alex Johnson',
      role: 'Project Manager',
      email: 'alex@webdevstudio.com',
      availability: 'Mon-Fri, 9am-5pm EST'
    },
    {
      name: 'Sarah Chen',
      role: 'Sales Consultant',
      email: 'sarah@webdevstudio.com',
      availability: 'Mon-Fri, 10am-6pm EST'
    },
    {
      name: 'Marcus Lee',
      role: 'Technical Lead',
      email: 'marcus@webdevstudio.com',
      availability: 'Tue-Thu, 11am-7pm EST'
    }
  ];

  // Move handleViewServices INSIDE the component
  const handleViewServices = () => {
    navigate(`/services`);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus({
        submitted: false,
        error: true,
        message: 'Please fill in all required fields.'
      });
      return;
    }

    if (!formData.agreeToTerms) {
      setFormStatus({
        submitted: false,
        error: true,
        message: 'Please agree to the terms and conditions.'
      });
      return;
    }

    // In a real app, you would send this data to your backend
    console.log('Form submitted:', formData);
    
    // Simulate API call
    setTimeout(() => {
      setFormStatus({
        submitted: true,
        error: false,
        message: 'Thank you! Your message has been sent. We\'ll get back to you within 24 hours.'
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        projectType: '',
        budget: '',
        message: '',
        agreeToTerms: false
      });
    }, 1000);
  };

  const contactInfo = [
    {
      icon: <Mail />,
      title: 'Email Us',
      details: ['hello@webdevstudio.com', 'support@webdevstudio.com'],
      description: 'We respond within 24 hours'
    },
    {
      icon: <Phone />,
      title: 'Call Us',
      details: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
      description: 'Mon-Fri, 9am-6pm EST'
    },
    {
      icon: <MapPin />,
      title: 'Visit Us',
      details: ['123 Tech Street', 'San Francisco, CA 94107'],
      description: 'Schedule a visit first'
    },
    {
      icon: <Clock />,
      title: 'Business Hours',
      details: ['Monday - Friday: 9am - 6pm EST', 'Weekends: Emergency support only'],
      description: 'Based in Eastern Time'
    }
  ];

  const socialLinks = [
    { icon: <Facebook />, name: 'Facebook', url: 'https://facebook.com' },
    { icon: <Twitter />, name: 'Twitter', url: 'https://twitter.com' },
    { icon: <Linkedin />, name: 'LinkedIn', url: 'https://linkedin.com' },
    { icon: <Instagram />, name: 'Instagram', url: 'https://instagram.com' }
  ];

  return (
    <div className={styles.contactPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Let's Build Something <span className={styles.highlight}>Amazing</span> Together
          </h1>
          <p className={styles.heroSubtitle}>
            Ready to start your project? Get in touch with our team for a free consultation 
            and let's discuss how we can help bring your vision to life.
          </p>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <MessageSquare className={styles.statIcon} />
              <div>
                <span className={styles.statNumber}>24h</span>
                <span className={styles.statLabel}>Avg. Response Time</span>
              </div>
            </div>
            <div className={styles.stat}>
              <Calendar className={styles.statIcon} />
              <div>
                <span className={styles.statNumber}>Free</span>
                <span className={styles.statLabel}>Initial Consultation</span>
              </div>
            </div>
            <div className={styles.stat}>
              <Users className={styles.statIcon} />
              <div>
                <span className={styles.statNumber}>40+</span>
                <span className={styles.statLabel}>Experts Ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Left Column: Contact Form */}
        <div className={styles.formColumn}>
          <div className={styles.formHeader}>
            <h2>Start Your Project</h2>
            <p>Fill out the form below and we'll get back to you within 24 hours.</p>
          </div>

          {formStatus.submitted ? (
            <div className={styles.successMessage}>
              <CheckCircle className={styles.successIcon} />
              <h3>Message Sent Successfully!</h3>
              <p>{formStatus.message}</p>
              <button 
                className={styles.backButton}
                onClick={() => setFormStatus({ submitted: false, error: false, message: '' })}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.contactForm}>
              {formStatus.error && (
                <div className={styles.errorMessage}>
                  <AlertCircle className={styles.errorIcon} />
                  <span>{formStatus.message}</span>
                </div>
              )}

              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">
                    Full Name <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Smith"
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email">
                    Email Address <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="company">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="projectType">Project Type</label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                  >
                    <option value="">Select project type</option>
                    {projectTypes.map((type, index) => (
                      <option key={index} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="budget">Estimated Budget</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                  >
                    <option value="">Select budget range</option>
                    {budgetRanges.map((range, index) => (
                      <option key={index} value={range}>{range}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">
                  Project Details <span className={styles.required}>*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                  rows="6"
                  required
                />
              </div>

              <div className={styles.checkboxGroup}>
                <input
                  type="checkbox"
                  id="agreeToTerms"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleChange}
                />
                <label htmlFor="agreeToTerms">
                  I agree to receive emails and updates about my project. We respect your privacy and will never share your information.
                </label>
              </div>

              <button type="submit" className={styles.submitButton}>
                <Send size={20} />
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Contact Info */}
        <div className={styles.infoColumn}>
          {/* Contact Information Cards */}
          <div className={styles.contactInfoSection}>
            <h3>Get in Touch</h3>
            <div className={styles.contactInfoGrid}>
              {contactInfo.map((info, index) => (
                <div key={index} className={styles.contactCard}>
                  <div className={styles.contactIcon}>
                    {info.icon}
                  </div>
                  <div className={styles.contactDetails}>
                    <h4>{info.title}</h4>
                    {info.details.map((detail, idx) => (
                      <p key={idx}>{detail}</p>
                    ))}
                    <span className={styles.contactDescription}>{info.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Team Contacts */}
          <div className={styles.teamSection}>
            <h3>Direct Contacts</h3>
            <p>Feel free to reach out to our team members directly:</p>
            <div className={styles.teamList}>
              {teamMembers.map((member, index) => (
                <div key={index} className={styles.teamMember}>
                  <div className={styles.memberInfo}>
                    <h4>{member.name}</h4>
                    <span className={styles.memberRole}>{member.role}</span>
                  </div>
                  <div className={styles.memberContact}>
                    <a href={`mailto:${member.email}`} className={styles.emailLink}>
                      <Mail size={16} />
                      {member.email}
                    </a>
                    <span className={styles.availability}>{member.availability}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Media */}
          <div className={styles.socialSection}>
            <h3>Follow Us</h3>
            <p>Stay updated with our latest projects and insights:</p>
            <div className={styles.socialLinks}>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  {social.icon}
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className={styles.faqSection}>
        <div className={styles.sectionHeader}>
          <h2>Frequently Asked Questions</h2>
          <p>Find quick answers to common questions about working with us</p>
        </div>

        <div className={styles.faqTabs}>
          {Object.keys(faqCategories).map((category) => (
            <button
              key={category}
              className={`${styles.faqTab} ${activeTab === category ? styles.active : ''}`}
              onClick={() => setActiveTab(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        <div className={styles.faqContent}>
          <div className={styles.faqGrid}>
            {faqCategories[activeTab].map((item, index) => (
              <div key={index} className={styles.faqItem}>
                <h4>{item.question}</h4>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className={styles.mapSection}>
        <div className={styles.mapHeader}>
          <h2>Our Office Location</h2>
          <p>Visit us at our San Francisco headquarters</p>
        </div>
        
        <div className={styles.mapContainer}>
          {/* In a real application, you would embed a Google Maps iframe here */}
          <div className={styles.mapPlaceholder}>
            <div className={styles.mapOverlay}>
              <div className={styles.mapInfo}>
                <MapPin size={32} />
                <h3>WebDev Studio HQ</h3>
                <p>123 Tech Street, San Francisco, CA 94107</p>
                <button className={styles.directionsButton}>
                  Get Directions <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.mapDetails}>
          <div className={styles.detailCard}>
            <Clock className={styles.detailIcon} />
            <div>
              <h4>Office Hours</h4>
              <p>Monday - Friday: 9:00 AM - 6:00 PM EST</p>
              <p>Weekends: By appointment only</p>
            </div>
          </div>
          <div className={styles.detailCard}>
            <Globe className={styles.detailIcon} />
            <div>
              <h4>Remote Work</h4>
              <p>We work with clients worldwide</p>
              <p>Available across all time zones</p>
            </div>
          </div>
          <div className={styles.detailCard}>
            <Users className={styles.detailIcon} />
            <div>
              <h4>Parking & Accessibility</h4>
              <p>Street parking available</p>
              <p>Wheelchair accessible</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <div className={styles.ctaText}>
            <h2>Still Have Questions?</h2>
            <p>
              Can't find what you're looking for? Our team is here to help.
              Schedule a quick call with one of our experts.
            </p>
          </div>
          <div className={styles.ctaButtons}>
            <button className={styles.primaryButton}>
              <Phone size={20} />
              Schedule a Call
            </button>
            <button className={styles.secondaryButton} onClick={handleViewServices}>
              View Our Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;