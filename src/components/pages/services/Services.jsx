import React from 'react';
import styles from './Services.module.css';
import { 
  Code, 
  ShoppingCart, 
  Smartphone, 
  Database, 
  Settings, 
  Zap, 
  Shield,
  Globe,
  CheckCircle,
  Clock,
  Users,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Services = () => {
  const navigate = useNavigate(); // This should be called here

  const mainServices = [
    {
      icon: <Code />,
      title: 'Custom Web Development',
      description: 'Tailor-made web applications built with React.js, Next.js, and modern frameworks.',
      features: [
        'Responsive Design',
        'SEO Optimization',
        'Performance Focused',
        'Scalable Architecture'
      ],
      startingAt: '$3,999',
      slug: 'custom-web-apps' // Added slug for navigation
    },
    {
      icon: <ShoppingCart />,
      title: 'E-commerce Solutions',
      description: 'Complete online stores with secure payment integration and inventory management.',
      features: [
        'Shopify/Headless Commerce',
        'Payment Gateway Integration',
        'Inventory Management',
        'Order Tracking'
      ],
      startingAt: '$5,999',
      slug: 'ecommerce-solutions' // Added slug for navigation
    },
    {
      icon: <Smartphone />,
      title: 'Mobile-First Web Apps',
      description: 'Progressive Web Apps (PWAs) that work seamlessly across all devices.',
      features: [
        'PWA Implementation',
        'Offline Functionality',
        'Push Notifications',
        'App-like Experience'
      ],
      startingAt: '$4,500',
      slug: 'mobile-first-web-apps' // Added slug for navigation
    },
    {
      icon: <Database />,
      title: 'Backend Development',
      description: 'Robust server-side solutions with Node.js, Express, and modern databases.',
      features: [
        'REST/GraphQL APIs',
        'Database Design',
        'Authentication Systems',
        'Cloud Integration'
      ],
      startingAt: '$4,200',
      slug: 'backend-development' // Added slug for navigation
    },
    {
      icon: <Settings />,
      title: 'Website Maintenance',
      description: 'Ongoing support, updates, and optimization to keep your site running smoothly.',
      features: [
        'Monthly Updates',
        'Security Monitoring',
        'Performance Optimization',
        'Backup & Recovery'
      ],
      startingAt: '$299/month',
      slug: 'maintenance-support' // Using existing slug
    },
    {
      icon: <Shield />,
      title: 'Security Audits',
      description: 'Comprehensive security analysis and protection for your web applications.',
      features: [
        'Vulnerability Testing',
        'SSL Implementation',
        'DDoS Protection',
        'Data Encryption'
      ],
      startingAt: '$1,500',
      slug: 'security-audits' // Added slug for navigation
    }
  ];

  // Corrected navigation handler
  const handleViewService = (slug) => {
    navigate(`/services/${slug}`);
  };

  const handleScheduleConsultation = () => {
    navigate('/contact?type=consultation');
  };

  const handleViewCaseStudies = () => {
    navigate('/portfolio');
  };

  const handleGetStarted = (plan = 'starter') => {
    navigate(`/contact?type=quote&plan=${plan}`);
  };

  const techStack = [
    { name: 'React.js', category: 'Frontend' },
    { name: 'Next.js', category: 'Frontend' },
    { name: 'TypeScript', category: 'Frontend' },
    { name: 'Tailwind CSS', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Express.js', category: 'Backend' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'Firebase', category: 'Backend' },
    { name: 'AWS', category: 'DevOps' },
    { name: 'Docker', category: 'DevOps' },
    { name: 'Git/GitHub', category: 'Tools' }
  ];

  const processSteps = [
    { step: 1, title: 'Discovery', description: 'Understand your goals and requirements' },
    { step: 2, title: 'Planning', description: 'Create detailed project roadmap' },
    { step: 3, title: 'Design', description: 'UI/UX design and prototyping' },
    { step: 4, title: 'Development', description: 'Agile development with weekly updates' },
    { step: 5, title: 'Testing', description: 'Quality assurance and performance testing' },
    { step: 6, title: 'Launch', description: 'Deployment and post-launch support' }
  ];

  const faqs = [
    {
      question: 'How long does a typical web development project take?',
      answer: 'Timelines vary based on project complexity. A standard business website takes 4-6 weeks, while custom web applications can take 8-16 weeks.'
    },
    {
      question: 'Do you provide ongoing maintenance?',
      answer: 'Yes, we offer monthly maintenance packages starting at $299/month, including updates, security monitoring, and performance optimization.'
    },
    {
      question: 'Can you work with existing websites?',
      answer: 'Absolutely! We specialize in revamping existing websites, migrating legacy systems, and adding new features to current platforms.'
    },
    {
      question: 'What is your payment structure?',
      answer: 'We typically work with a 50% upfront, 25% at milestone, and 25% upon completion structure. Maintenance services are billed monthly.'
    }
  ];

  return (
    <div className={styles.servicesPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Professional <span className={styles.highlight}>Web Development</span> Services
          </h1>
          <p className={styles.heroSubtitle}>
            Full-stack solutions tailored to your business needs. From concept to deployment, 
            we deliver exceptional digital experiences.
          </p>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <Zap className={styles.statIcon} />
              <div>
                <span className={styles.statNumber}>99%</span>
                <span className={styles.statLabel}>Client Satisfaction</span>
              </div>
            </div>
            <div className={styles.stat}>
              <Clock className={styles.statIcon} />
              <div>
                <span className={styles.statNumber}>150+</span>
                <span className={styles.statLabel}>Projects Delivered</span>
              </div>
            </div>
            <div className={styles.stat}>
              <Users className={styles.statIcon} />
              <div>
                <span className={styles.statNumber}>40+</span>
                <span className={styles.statLabel}>Expert Developers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className={styles.mainServices}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Core Services</h2>
          <p className={styles.sectionSubtitle}>
            Comprehensive web development solutions for businesses of all sizes
          </p>
        </div>
        
        <div className={styles.servicesGrid}>
          {mainServices.map((service, index) => (
            <div 
              key={index} 
              className={styles.serviceCard}
              onClick={() => handleViewService(service.slug)}
              style={{ cursor: 'pointer' }}
            >
              <div className={styles.serviceHeader}>
                <div className={styles.serviceIcon}>
                  {service.icon}
                </div>
                <div>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <div className={styles.priceBadge}>
                    Starting at <span>{service.startingAt}</span>
                  </div>
                </div>
              </div>
              
              <p className={styles.serviceDescription}>{service.description}</p>
              
              <div className={styles.featuresList}>
                {service.features.map((feature, idx) => (
                  <div key={idx} className={styles.featureItem}>
                    <CheckCircle size={16} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              
              <button 
                className={styles.learnMoreBtn} 
                onClick={(e) => {
                  e.stopPropagation();
                  handleViewService(service.slug);
                }}
              >
                Learn More <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Technology Stack */}
      <section className={styles.techStackSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Technology Stack</h2>
          <p className={styles.sectionSubtitle}>
            We use modern, proven technologies to build robust solutions
          </p>
        </div>
        
        <div className={styles.techGrid}>
          {techStack.map((tech, index) => (
            <div key={index} className={styles.techItem}>
              <span className={styles.techCategory}>{tech.category}</span>
              <span className={styles.techName}>{tech.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Development Process */}
      <section className={styles.processSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Development Process</h2>
          <p className={styles.sectionSubtitle}>
            A transparent, collaborative approach to ensure project success
          </p>
        </div>
        
        <div className={styles.processTimeline}>
          {processSteps.map((step) => (
            <div key={step.step} className={styles.processStep}>
              <div className={styles.stepNumber}>{step.step}</div>
              <div className={styles.stepContent}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className={styles.pricingSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Flexible Pricing Options</h2>
          <p className={styles.sectionSubtitle}>
            Choose the plan that fits your business needs
          </p>
        </div>
        
        <div className={styles.pricingGrid}>
          <div className={styles.pricingCard}>
            <div className={styles.pricingHeader}>
              <h3>Starter</h3>
              <div className={styles.price}>
                <span className={styles.priceAmount}>$2,999</span>
                <span className={styles.pricePeriod}>one-time</span>
              </div>
            </div>
            <ul className={styles.pricingFeatures}>
              <li><CheckCircle size={14} /> 5-10 Page Website</li>
              <li><CheckCircle size={14} /> Responsive Design</li>
              <li><CheckCircle size={14} /> Basic SEO Setup</li>
              <li><CheckCircle size={14} /> Contact Form</li>
              <li><CheckCircle size={14} /> 1 Month Support</li>
            </ul>
            <button 
              className={styles.pricingButton}
              onClick={() => handleGetStarted('starter')}
            >
              Get Started
            </button>
          </div>
          
          <div className={`${styles.pricingCard} ${styles.popular}`}>
            <div className={styles.popularBadge}>Most Popular</div>
            <div className={styles.pricingHeader}>
              <h3>Business</h3>
              <div className={styles.price}>
                <span className={styles.priceAmount}>$5,999</span>
                <span className={styles.pricePeriod}>one-time</span>
              </div>
            </div>
            <ul className={styles.pricingFeatures}>
              <li><CheckCircle size={14} /> Custom Web Application</li>
              <li><CheckCircle size={14} /> Admin Dashboard</li>
              <li><CheckCircle size={14} /> Advanced SEO</li>
              <li><CheckCircle size={14} /> Database Integration</li>
              <li><CheckCircle size={14} /> 3 Months Support</li>
              <li><CheckCircle size={14} /> Performance Optimization</li>
            </ul>
            <button 
              className={styles.pricingButtonPrimary}
              onClick={() => handleGetStarted('business')}
            >
              Get Started
            </button>
          </div>
          
          <div className={styles.pricingCard}>
            <div className={styles.pricingHeader}>
              <h3>Enterprise</h3>
              <div className={styles.price}>
                <span className={styles.priceAmount}>Custom</span>
                <span className={styles.pricePeriod}>tailored</span>
              </div>
            </div>
            <ul className={styles.pricingFeatures}>
              <li><CheckCircle size={14} /> Full-stack Development</li>
              <li><CheckCircle size={14} /> Scalable Architecture</li>
              <li><CheckCircle size={14} /> API Development</li>
              <li><CheckCircle size={14} /> Advanced Security</li>
              <li><CheckCircle size={14} /> Ongoing Maintenance</li>
              <li><CheckCircle size={14} /> Priority Support</li>
            </ul>
            <button 
              className={styles.pricingButton}
              onClick={() => navigate('/contact?type=enterprise')}
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={styles.faqSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          <p className={styles.sectionSubtitle}>
            Get answers to common questions about our services
          </p>
        </div>
        
        <div className={styles.faqGrid}>
          {faqs.map((faq, index) => (
            <div key={index} className={styles.faqItem}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <Globe className={styles.ctaIcon} />
          <h2>Ready to Transform Your Digital Presence?</h2>
          <p>
            Schedule a free consultation to discuss your project requirements 
            and get a detailed proposal.
          </p>
          <div className={styles.ctaButtons}>
            <button 
              className={styles.primaryButton}
              onClick={handleScheduleConsultation}
            >
              Schedule Free Consultation
            </button>
            <button 
              className={styles.secondaryButton}
              onClick={handleViewCaseStudies}
            >
              View Case Studies
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;