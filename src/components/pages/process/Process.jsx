import React, { useState } from 'react';
import styles from './Process.module.css';
import { 
  Target,
  Search,
  PenTool,
  Code,
  TestTube,
  Rocket,
  Settings,
  Users,
  Clock,
  CheckCircle,
  MessageSquare,
  FileText,
  Calendar,
  Shield,
  Zap,
  Award,
  ChevronDown,
  ChevronRight,
  Play,
  Download,
  BookOpen,
  Video,
  Mail,
  Phone,
  Coffee
} from 'lucide-react';

const Process = () => {
  const [expandedPhase, setExpandedPhase] = useState(0);
  const [activeMethodology, setActiveMethodology] = useState('agile');
  const [expandedFaqs, setExpandedFaqs] = useState([]);

  const phases = [
    {
      id: 1,
      title: 'Discovery & Strategy',
      description: 'Understanding your business goals and defining project requirements',
      duration: '1-2 weeks',
      icon: <Search />,
      color: '#667eea',
      deliverables: [
        'Project Requirements Document',
        'User Personas & User Stories',
        'Technical Specifications',
        'Project Roadmap',
        'Budget & Timeline Estimate'
      ],
      activities: [
        'Initial Consultation',
        'Competitor Analysis',
        'Market Research',
        'Goal Setting Workshop',
        'Technical Feasibility Study'
      ],
      team: ['Project Manager', 'Business Analyst', 'Technical Lead']
    },
    {
      id: 2,
      title: 'Design & Prototyping',
      description: 'Creating intuitive user interfaces and interactive prototypes',
      duration: '2-3 weeks',
      icon: <PenTool />,
      color: '#764ba2',
      deliverables: [
        'Wireframes & Mockups',
        'Interactive Prototypes',
        'Design System',
        'Style Guide',
        'User Flow Diagrams'
      ],
      activities: [
        'User Experience Design',
        'User Interface Design',
        'Design Reviews',
        'Client Feedback Sessions',
        'Usability Testing'
      ],
      team: ['UX Designer', 'UI Designer', 'Product Owner']
    },
    {
      id: 3,
      title: 'Development',
      description: 'Building robust, scalable code with modern technologies',
      duration: '4-12 weeks',
      icon: <Code />,
      color: '#f56565',
      deliverables: [
        'Source Code Repository',
        'Development Environment',
        'API Documentation',
        'Technical Architecture',
        'Continuous Integration Setup'
      ],
      activities: [
        'Frontend Development',
        'Backend Development',
        'Database Design',
        'Third-party Integration',
        'Code Reviews'
      ],
      team: ['Frontend Developer', 'Backend Developer', 'DevOps Engineer']
    },
    {
      id: 4,
      title: 'Testing & Quality Assurance',
      description: 'Ensuring quality, performance, and security of the application',
      duration: '1-2 weeks',
      icon: <TestTube />,
      color: '#ed8936',
      deliverables: [
        'Test Reports',
        'Bug Fixes',
        'Performance Audit',
        'Security Assessment',
        'Accessibility Report'
      ],
      activities: [
        'Unit Testing',
        'Integration Testing',
        'User Acceptance Testing',
        'Performance Testing',
        'Security Testing'
      ],
      team: ['QA Engineer', 'Security Specialist', 'Performance Analyst']
    },
    {
      id: 5,
      title: 'Deployment & Launch',
      description: 'Launching the application and ensuring smooth transition',
      duration: '1 week',
      icon: <Rocket />,
      color: '#38b2ac',
      deliverables: [
        'Production Environment',
        'Deployment Documentation',
        'Launch Checklist',
        'Monitoring Setup',
        'Backup Strategy'
      ],
      activities: [
        'Production Deployment',
        'DNS Configuration',
        'SSL Certificate Setup',
        'Performance Monitoring',
        'Launch Support'
      ],
      team: ['DevOps Engineer', 'System Administrator', 'Project Manager']
    },
    {
      id: 6,
      title: 'Maintenance & Support',
      description: 'Ongoing support, updates, and continuous improvement',
      duration: 'Ongoing',
      icon: <Settings />,
      color: '#4299e1',
      deliverables: [
        'Maintenance Plan',
        'Monthly Reports',
        'Security Updates',
        'Performance Optimization',
        'Feature Enhancements'
      ],
      activities: [
        'Bug Fixing',
        'Security Updates',
        'Performance Monitoring',
        'Feature Requests',
        'Regular Backups'
      ],
      team: ['Support Engineer', 'Maintenance Developer', 'Account Manager']
    }
  ];

  const methodologies = {
    agile: {
      name: 'Agile Development',
      description: 'Iterative approach with flexible planning and continuous delivery',
      benefits: [
        'Adaptability to change',
        'Faster time to market',
        'Continuous feedback',
        'Risk mitigation',
        'Client collaboration'
      ],
      icon: <Zap />,
      color: '#48bb78'
    },
    waterfall: {
      name: 'Waterfall',
      description: 'Sequential approach with distinct phases and detailed planning',
      benefits: [
        'Clear documentation',
        'Predictable timeline',
        'Fixed budget',
        'Easy to manage',
        'Well-defined scope'
      ],
      icon: <BookOpen />,
      color: '#667eea'
    },
    hybrid: {
      name: 'Hybrid Approach',
      description: 'Combination of agile flexibility with waterfall structure',
      benefits: [
        'Balanced approach',
        'Milestone-based delivery',
        'Flexible scope management',
        'Risk control',
        'Client involvement'
      ],
      icon: <Shield />,
      color: '#ed8936'
    }
  };

  const tools = [
    { category: 'Project Management', items: ['Jira', 'Asana', 'Trello', 'Monday.com'] },
    { category: 'Design', items: ['Figma', 'Adobe XD', 'Sketch', 'InVision'] },
    { category: 'Development', items: ['VS Code', 'Git', 'GitHub', 'Docker'] },
    { category: 'Testing', items: ['Jest', 'Cypress', 'Selenium', 'Postman'] },
    { category: 'Communication', items: ['Slack', 'Zoom', 'Microsoft Teams'] },
    { category: 'Documentation', items: ['Confluence', 'Notion', 'Google Docs'] }
  ];

  const faqs = [
    {
      question: 'How long does the entire process take?',
      answer: 'The timeline varies based on project complexity. A standard website takes 6-8 weeks, while complex web applications can take 12-20 weeks.'
    },
    {
      question: 'How involved do I need to be during development?',
      answer: 'We recommend weekly check-ins and regular feedback sessions. You\'ll have access to our project management tools and can track progress in real-time.'
    },
    {
      question: 'Can we change requirements during development?',
      answer: 'Yes! Our agile approach allows for changes. We handle changes through a formal change request process to manage scope and timeline.'
    },
    {
      question: 'What happens after launch?',
      answer: 'We provide 30 days of free support, then offer maintenance packages for ongoing updates, security monitoring, and performance optimization.'
    },
    {
      question: 'How do you ensure code quality?',
      answer: 'We follow strict coding standards, conduct peer reviews, implement automated testing, and use continuous integration for quality assurance.'
    }
  ];

  const testimonials = [
    {
      name: 'Michael Chen',
      company: 'TechStart Inc',
      quote: 'Their transparent process and regular updates kept us informed at every stage. The result exceeded our expectations.',
      project: 'SaaS Platform Development'
    },
    {
      name: 'Sarah Johnson',
      company: 'HealthCare Pro',
      quote: 'The structured approach minimized risks and delivered our project on time and within budget.',
      project: 'Healthcare Management System'
    },
    {
      name: 'David Wilson',
      company: 'E-commerce Solutions',
      quote: 'Their agile methodology allowed us to adapt to market changes without compromising quality.',
      project: 'E-commerce Platform'
    }
  ];

  const togglePhase = (phaseId) => {
    setExpandedPhase(expandedPhase === phaseId ? null : phaseId);
  };

  const toggleFaq = (index) => {
    setExpandedFaqs(prev => {
      if (prev.includes(index)) {
        // If already expanded, remove it
        return prev.filter(i => i !== index);
      } else {
        // If not expanded, add it
        return [...prev, index];
      }
    });
  };

  const toggleAllFaqs = () => {
    if (expandedFaqs.length === faqs.length) {
      // If all are expanded, collapse all
      setExpandedFaqs([]);
    } else {
      // Otherwise expand all
      setExpandedFaqs(faqs.map((_, index) => index));
    }
  };

  return (
    <div className={styles.processPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Our Proven <span className={styles.highlight}>Development Process</span>
          </h1>
          <p className={styles.heroSubtitle}>
            A transparent, collaborative approach that ensures quality, 
            meets deadlines, and delivers exceptional results for every project.
          </p>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <Award className={styles.statIcon} />
              <div>
                <span className={styles.statNumber}>98%</span>
                <span className={styles.statLabel}>On-Time Delivery</span>
              </div>
            </div>
            <div className={styles.stat}>
              <Users className={styles.statIcon} />
              <div>
                <span className={styles.statNumber}>150+</span>
                <span className={styles.statLabel}>Happy Clients</span>
              </div>
            </div>
            <div className={styles.stat}>
              <Clock className={styles.statIcon} />
              <div>
                <span className={styles.statNumber}>5+ Years</span>
                <span className={styles.statLabel}>Process Refinement</span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.processDiagram}>
            <div className={styles.diagramNode}>
              <Target size={24} />
              <span>Discovery</span>
            </div>
            <div className={styles.diagramLine}></div>
            <div className={styles.diagramNode}>
              <PenTool size={24} />
              <span>Design</span>
            </div>
            <div className={styles.diagramLine}></div>
            <div className={styles.diagramNode}>
              <Code size={24} />
              <span>Develop</span>
            </div>
            <div className={styles.diagramLine}></div>
            <div className={styles.diagramNode}>
              <TestTube size={24} />
              <span>Test</span>
            </div>
            <div className={styles.diagramLine}></div>
            <div className={styles.diagramNode}>
              <Rocket size={24} />
              <span>Launch</span>
            </div>
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className={styles.overviewSection}>
        <div className={styles.sectionHeader}>
          <h2>Our 6-Phase Development Process</h2>
          <p>
            Each phase is carefully planned and executed to ensure quality, 
            transparency, and successful project delivery.
          </p>
        </div>

        <div className={styles.phasesTimeline}>
          {phases.map((phase) => (
            <div key={phase.id} className={styles.phaseCard}>
              <div 
                className={styles.phaseHeader}
                style={{ borderLeftColor: phase.color }}
                onClick={() => togglePhase(phase.id)}
              >
                <div className={styles.phaseIcon} style={{ background: phase.color }}>
                  {phase.icon}
                </div>
                <div className={styles.phaseInfo}>
                  <div className={styles.phaseTitleRow}>
                    <h3>{phase.title}</h3>
                    <span className={styles.phaseDuration}>
                      <Clock size={16} />
                      {phase.duration}
                    </span>
                  </div>
                  <p>{phase.description}</p>
                </div>
                <ChevronDown className={`${styles.expandIcon} ${expandedPhase === phase.id ? styles.expanded : ''}`} />
              </div>
              
              {expandedPhase === phase.id && (
                <div className={styles.phaseDetails}>
                  <div className={styles.detailsGrid}>
                    <div className={styles.detailColumn}>
                      <h4>Deliverables</h4>
                      <ul className={styles.detailList}>
                        {phase.deliverables.map((item, idx) => (
                          <li key={idx}>
                            <FileText size={16} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className={styles.detailColumn}>
                      <h4>Key Activities</h4>
                      <ul className={styles.detailList}>
                        {phase.activities.map((item, idx) => (
                          <li key={idx}>
                            <CheckCircle size={16} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className={styles.detailColumn}>
                      <h4>Team Involved</h4>
                      <div className={styles.teamList}>
                        {phase.team.map((member, idx) => (
                          <div key={idx} className={styles.teamMember}>
                            <Users size={16} />
                            {member}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Methodologies */}
      <section className={styles.methodologiesSection}>
        <div className={styles.sectionHeader}>
          <h2>Our Development Methodologies</h2>
          <p>We adapt our approach based on your project needs and preferences</p>
        </div>

        <div className={styles.methodologyTabs}>
          {Object.entries(methodologies).map(([key, method]) => (
            <button
              key={key}
              className={`${styles.methodologyTab} ${activeMethodology === key ? styles.active : ''}`}
              onClick={() => setActiveMethodology(key)}
              style={{ borderColor: method.color }}
            >
              <div className={styles.tabIcon} style={{ color: method.color }}>
                {method.icon}
              </div>
              {method.name}
            </button>
          ))}
        </div>

        <div className={styles.methodologyContent}>
          <div className={styles.methodologyInfo}>
            <h3>{methodologies[activeMethodology].name}</h3>
            <p>{methodologies[activeMethodology].description}</p>
            <div className={styles.benefitsList}>
              <h4>Key Benefits:</h4>
              <ul>
                {methodologies[activeMethodology].benefits.map((benefit, idx) => (
                  <li key={idx}>
                    <CheckCircle size={18} />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className={styles.methodologyVisual}>
            <div className={styles.visualDiagram}>
              {activeMethodology === 'agile' && (
                <div className={styles.agileDiagram}>
                  <div className={styles.sprint}>Sprint 1</div>
                  <div className={styles.sprint}>Sprint 2</div>
                  <div className={styles.sprint}>Sprint 3</div>
                  <div className={styles.cycleArrow}>↻</div>
                </div>
              )}
              {activeMethodology === 'waterfall' && (
                <div className={styles.waterfallDiagram}>
                  <div className={styles.waterfallStep}>Planning</div>
                  <div className={styles.waterfallArrow}>↓</div>
                  <div className={styles.waterfallStep}>Design</div>
                  <div className={styles.waterfallArrow}>↓</div>
                  <div className={styles.waterfallStep}>Development</div>
                  <div className={styles.waterfallArrow}>↓</div>
                  <div className={styles.waterfallStep}>Testing</div>
                  <div className={styles.waterfallArrow}>↓</div>
                  <div className={styles.waterfallStep}>Deployment</div>
                </div>
              )}
              {activeMethodology === 'hybrid' && (
                <div className={styles.hybridDiagram}>
                  <div className={styles.hybridPhase}>Phase 1</div>
                  <div className={styles.hybridSprints}>
                    <div className={styles.sprint}>Sprint 1</div>
                    <div className={styles.sprint}>Sprint 2</div>
                  </div>
                  <div className={styles.hybridPhase}>Phase 2</div>
                  <div className={styles.hybridSprints}>
                    <div className={styles.sprint}>Sprint 3</div>
                    <div className={styles.sprint}>Sprint 4</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Tools & Technologies */}
      <section className={styles.toolsSection}>
        <div className={styles.sectionHeader}>
          <h2>Our Toolkit</h2>
          <p>We use industry-standard tools and technologies to ensure quality and efficiency</p>
        </div>

        <div className={styles.toolsGrid}>
          {tools.map((category, idx) => (
            <div key={idx} className={styles.toolCategory}>
              <h3>{category.category}</h3>
              <div className={styles.toolList}>
                {category.items.map((tool, toolIdx) => (
                  <span key={toolIdx} className={styles.toolItem}>{tool}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Communication & Collaboration */}
      <section className={styles.communicationSection}>
        <div className={styles.communicationContent}>
          <div className={styles.communicationInfo}>
            <h2>Transparent Communication</h2>
            <p>
              We believe in keeping you informed and involved throughout the entire process. 
              Regular updates, clear documentation, and open communication are at the core of our approach.
            </p>
            
            <div className={styles.communicationMethods}>
              <div className={styles.method}>
                <MessageSquare className={styles.methodIcon} />
                <div>
                  <h4>Weekly Updates</h4>
                  <p>Detailed progress reports every week</p>
                </div>
              </div>
              
              <div className={styles.method}>
                <Calendar className={styles.methodIcon} />
                <div>
                  <h4>Scheduled Calls</h4>
                  <p>Regular meetings to discuss progress</p>
                </div>
              </div>
              
              <div className={styles.method}>
                <Video className={styles.methodIcon} />
                <div>
                  <h4>Demo Sessions</h4>
                  <p>Live demonstrations of features</p>
                </div>
              </div>
              
              <div className={styles.method}>
                <FileText className={styles.methodIcon} />
                <div>
                  <h4>Documentation</h4>
                  <p>Comprehensive project documentation</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className={styles.communicationVisual}>
            <div className={styles.communicationTimeline}>
              <div className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <span>Kickoff Meeting</span>
                  <small>Project Start</small>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <span>Weekly Sync</span>
                  <small>Every Monday</small>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <span>Design Review</span>
                  <small>Week 2-3</small>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <span>Development Demo</span>
                  <small>Every 2 Weeks</small>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <span>Final Review</span>
                  <small>Before Launch</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={styles.faqSection}>
        <div className={styles.sectionHeader}>
          <h2>Frequently Asked Questions</h2>
          <p>Common questions about our development process</p>
          <button 
            className={styles.toggleAllButton}
            onClick={toggleAllFaqs}
          >
            {expandedFaqs.length === faqs.length ? 'Collapse All' : 'Expand All'}
          </button>
        </div>

        <div className={styles.faqList}>
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`${styles.faqItem} ${expandedFaqs.includes(idx) ? styles.active : ''}`}
            >
              <div 
                className={styles.faqQuestion}
                onClick={() => toggleFaq(idx)}
              >
                <h3>{faq.question}</h3>
                {expandedFaqs.includes(idx) ? (
                  <ChevronDown className={styles.faqIcon} />
                ) : (
                  <ChevronRight className={styles.faqIcon} />
                )}
              </div>
              {expandedFaqs.includes(idx) && (
                <div className={styles.faqAnswer}>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonialsSection}>
        <div className={styles.sectionHeader}>
          <h2>Client Experiences</h2>
          <p>What our clients say about working with our process</p>
        </div>

        <div className={styles.testimonialsGrid}>
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className={styles.testimonialCard}>
              <div className={styles.quoteMark}>"</div>
              <p className={styles.testimonialText}>{testimonial.quote}</p>
              <div className={styles.testimonialFooter}>
                <div>
                  <h4>{testimonial.name}</h4>
                  <p className={styles.testimonialCompany}>{testimonial.company}</p>
                  <p className={styles.testimonialProject}>{testimonial.project}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <div className={styles.ctaInfo}>
            <h2>Start Your Project Journey</h2>
            <p>
              Ready to experience our proven development process? 
              Schedule a free consultation to discuss your project requirements.
            </p>
            
            <div className={styles.ctaFeatures}>
              <div className={styles.feature}>
                <Coffee className={styles.featureIcon} />
                <span>Free Initial Consultation</span>
              </div>
              <div className={styles.feature}>
                <FileText className={styles.featureIcon} />
                <span>Detailed Proposal</span>
              </div>
              <div className={styles.feature}>
                <Calendar className={styles.featureIcon} />
                <span>Flexible Engagement Models</span>
              </div>
            </div>
          </div>
          
          <div className={styles.ctaForm}>
            <h3>Schedule a Consultation</h3>
            <form>
              <div className={styles.formGroup}>
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className={styles.formGroup}>
                <input type="email" placeholder="Email Address" required />
              </div>
              <div className={styles.formGroup}>
                <input type="tel" placeholder="Phone Number" />
              </div>
              <div className={styles.formGroup}>
                <textarea placeholder="Tell us about your project..." rows="3"></textarea>
              </div>
              <button type="submit" className={styles.submitButton}>
                <Mail size={20} />
                Send Request
              </button>
              <div className={styles.alternativeContact}>
                <span>Or call us directly:</span>
                <div className={styles.phoneLink}>
                  <Phone size={16} />
                  +1 (555) 123-4567
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Download Process Guide */}
      <section className={styles.downloadSection}>
        <div className={styles.downloadCard}>
          <div className={styles.downloadContent}>
            <BookOpen className={styles.downloadIcon} />
            <h3>Download Our Complete Process Guide</h3>
            <p>
              Get our detailed PDF guide that walks you through every step of our 
              development process, including timelines, deliverables, and best practices.
            </p>
            <button className={styles.downloadButton}>
              <Download size={20} />
              Download Process Guide (PDF)
            </button>
          </div>
          <div className={styles.downloadVisual}>
            <div className={styles.guidePreview}>
              <div className={styles.previewPage}>
                <h4>Development Process</h4>
                <ul>
                  <li>Phase 1: Discovery</li>
                  <li>Phase 2: Design</li>
                  <li>Phase 3: Development</li>
                  <li>Phase 4: Testing</li>
                  <li>Phase 5: Launch</li>
                  <li>Phase 6: Maintenance</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Process;