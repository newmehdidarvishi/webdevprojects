import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Home.module.css';
import { 
  ArrowRight, 
  CheckCircle, 
  Code, 
  Shield, 
  Zap, 
  Users,
  ExternalLink,
  Calendar,
  ChevronRight,
  X,
  Star
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);
  const [showAllTestimonials, setShowAllTestimonials] = useState(false);

  const services = [
    { 
      id: 1,
      icon: <Code />, 
      title: 'Custom Web Apps', 
      desc: 'Tailored React solutions for your business needs',
      slug: 'custom-web-apps'
    },
    { 
      id: 2,
      icon: <Zap />, 
      title: 'Performance Optimization', 
      desc: 'Lightning-fast, SEO-friendly applications',
      slug: 'performance-optimization'
    },
    { 
      id: 3,
      icon: <Shield />, 
      title: 'Maintenance & Support', 
      desc: 'Ongoing updates and security monitoring',
      slug: 'maintenance-support'
    },
    { 
      id: 4,
      icon: <Users />, 
      title: 'Team Augmentation', 
      desc: 'Expert React developers on demand',
      slug: 'team-augmentation'
    }
  ];

  const projects = [
    { 
      id: 1, 
      title: 'E-commerce Platform', 
      category: 'React/Node.js', 
      image: './public/images/e-commerce website 1.jpg',
      slug: 'ecommerce-platform',
      description: 'Full-featured online shopping with cart and payment',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      results: 'Increased sales by 45%',
      liveUrl: 'https://demo-ecommerce.example.com',
      githubUrl: 'https://github.com/example/ecommerce'
    },
    { 
      id: 2, 
      title: 'SaaS Dashboard', 
      category: 'React/Typescript', 
      image: '.././images/saas dashboard 1.webp',
      slug: 'saas-dashboard',
      description: 'Analytics dashboard with real-time data',
      technologies: ['React', 'TypeScript', 'D3.js', 'Firebase'],
      results: 'Improved processing speed by 60%',
      liveUrl: 'https://demo-saas.example.com',
      githubUrl: 'https://github.com/example/saas-dashboard'
    },
    { 
      id: 3, 
      title: 'Real Estate Portal', 
      category: 'Next.js/GraphQL', 
      image: '.././images/real estate 1.webp',
      slug: 'real-estate-portal',
      description: 'Property listings with virtual tours',
      technologies: ['Next.js', 'GraphQL', 'PostgreSQL', 'Mapbox'],
      results: '30% more qualified leads',
      liveUrl: 'https://demo-realestate.example.com',
      githubUrl: 'https://github.com/example/real-estate'
    }
  ];

  const testimonials = [
    { 
      id: 1,
      name: 'Sarah Chen', 
      company: 'TechStart Inc', 
      position: 'CTO',
      text: 'Their React expertise transformed our user experience.',
      fullStory: 'The team delivered a complete overhaul of our customer dashboard, resulting in a 60% increase in user engagement and a 30% reduction in support tickets. Their attention to detail and React expertise was exceptional.',
      rating: 5,
      project: 'E-commerce Dashboard Redesign',
      duration: '3 months',
      results: [
        '60% increase in user engagement',
        '30% reduction in support tickets',
        '40% faster page load times'
      ]
    },
    { 
      id: 2,
      name: 'Michael Rodriguez', 
      company: 'GrowthLabs', 
      position: 'Product Director',
      text: 'Delivered 40% faster performance than our previous site.',
      fullStory: 'Our e-commerce platform was struggling with slow load times. The team optimized our React application, implemented code splitting and lazy loading, which reduced our average page load time from 4.2s to 1.8s.',
      rating: 5,
      project: 'E-commerce Performance Optimization',
      duration: '2 months',
      results: [
        'Page load time reduced from 4.2s to 1.8s',
        'Conversion rate increased by 25%',
        'Core Web Vitals score improved to 95+'
      ]
    },
    { 
      id: 3,
      name: 'Emma Wilson', 
      company: 'InnovateCo', 
      position: 'CEO',
      text: 'Professional, timely, and exceeded expectations.',
      fullStory: 'We needed a complex SaaS dashboard built within a tight deadline. The team not only delivered ahead of schedule but also implemented features we hadn\'t considered that significantly improved our workflow.',
      rating: 5,
      project: 'SaaS Analytics Platform',
      duration: '4 months',
      results: [
        'Delivered 2 weeks ahead of schedule',
        'User adoption reached 95% in first month',
        'Reduced manual reporting time by 70%'
      ]
    },
    { 
      id: 4,
      name: 'James Thompson', 
      company: 'DataFlow Systems', 
      position: 'VP of Engineering',
      text: 'Exceptional technical depth and communication.',
      fullStory: 'The React team seamlessly integrated with our existing development team and delivered a complex data visualization platform that exceeded all our expectations.',
      rating: 5,
      project: 'Data Visualization Platform',
      duration: '5 months',
      results: [
        'Handled 10x more data points than expected',
        '99.9% uptime since launch',
        'Reduced development costs by 40%'
      ]
    },
    { 
      id: 5,
      name: 'Lisa Park', 
      company: 'HealthTech Solutions', 
      position: 'Product Manager',
      text: 'Transformed our healthcare platform with React.',
      fullStory: 'Their team built a HIPAA-compliant healthcare platform that handles sensitive patient data while providing an excellent user experience.',
      rating: 5,
      project: 'Healthcare Patient Portal',
      duration: '6 months',
      results: [
        '100% HIPAA compliance achieved',
        'Patient satisfaction score: 4.8/5',
        'Reduced administrative workload by 50%'
      ]
    }
  ];

  // Navigation handlers
  const handleStartProject = () => {
    navigate('/contact');
  };

  const handleViewOurWork = () => {
    navigate('/portfolio');
  };

  const handleLearnMoreService = (slug, e) => {
    e?.preventDefault();
    e?.stopPropagation();
    navigate(`/services/${slug}`);
  };

  const handleViewProject = (slug) => {
    navigate(`/portfolio/${slug}`);
  };

  const handleScheduleConsultation = () => {
    navigate('/contact?type=consultation');
  };

  const handleGetFreeQuote = () => {
    navigate('/contact?type=quote');
  };

  const handleWatchDemo = () => {
    navigate('/demo');
  };

  const handleExternalLink = (url, e) => {
    e?.stopPropagation();
    window.open(url, '_blank', 'noopener noreferrer');
  };

  const handleQuickView = (project, e) => {
    e.stopPropagation();
    navigate(`/portfolio/${project.slug}`);
  };

  // Testimonial handlers
  const handleReadFullStory = (testimonial, e) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedTestimonial(testimonial);
  };

  const handleViewAllTestimonials = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setShowAllTestimonials(true);
  };

  const closeTestimonialModal = () => {
    setSelectedTestimonial(null);
  };

  const closeAllTestimonialsModal = () => {
    setShowAllTestimonials(false);
  };

  // Render stars for rating
  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star 
        key={index} 
        size={16} 
        fill={index < rating ? "#FFD700" : "none"}
        stroke={index < rating ? "#FFD700" : "#9CA3AF"}
      />
    ));
  };

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Transform Your Digital Presence with
            <span className={styles.highlight}> React Expertise</span>
          </h1>
          <p className={styles.heroSubtitle}>
            We build high-performance, scalable web applications that drive business growth
            and deliver exceptional user experiences.
          </p>
          <div className={styles.heroButtons}>
            <button 
              className={styles.primaryButton} 
              onClick={handleStartProject}
            >
              Start Your Project <ArrowRight size={20} />
            </button>
            <button 
              className={styles.secondaryButton}
              onClick={handleViewOurWork}
            >
              View All Projects
            </button>
          </div>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>150+</span>
              <span className={styles.statLabel}>Projects Delivered</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>98%</span>
              <span className={styles.statLabel}>Client Satisfaction</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>40+</span>
              <span className={styles.statLabel}>Expert Developers</span>
            </div>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.codeWindow}>
            <div className={styles.windowHeader}>
              <div className={styles.windowDots}>
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className={styles.windowTitle}>App.jsx</div>
            </div>
            <pre className={styles.codeBlock}>
              {`function DigitalTransformation() {\n  return (\n    <ModernStack>\n      <React speed="blazing" />\n      <NextJS seo="optimized" />\n      <TailwindCSS design="polished" />\n    </ModernStack>\n  );\n}`}
            </pre>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className={styles.services}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Specialties</h2>
          <p className={styles.sectionSubtitle}>Full-stack React development solutions</p>
        </div>
        <div className={styles.servicesGrid}>
          {services.map((service) => (
            <div 
              key={service.id} 
              className={styles.serviceCard}
              onClick={() => navigate(`/services/${service.slug}`)}
              style={{ cursor: 'pointer' }}
            >
              <div className={styles.serviceIcon}>
                {service.icon}
              </div>
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              <p className={styles.serviceDesc}>{service.desc}</p>
              <button 
                className={styles.serviceLink}
                onClick={(e) => handleLearnMoreService(service.slug, e)}
              >
                Learn more <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className={styles.projects}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured Work</h2>
          <p className={styles.sectionSubtitle}>Recent React projects that delivered results</p>
        </div>
        <div className={styles.projectsGrid}>
          {projects.map((project) => (
            <div 
              key={project.id} 
              className={styles.projectCard}
              onClick={() => handleViewProject(project.slug)}
              style={{ cursor: 'pointer' }}
            >
              <div className={styles.projectImage}>
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className={styles.projectOverlay}>
                  <button 
                    className={styles.viewButton}
                    onClick={(e) => handleQuickView(project, e)}
                  >
                    Quick View
                  </button>
                </div>
                <div className={styles.projectCategory}>
                  {project.category}
                </div>
              </div>
              <div className={styles.projectInfo}>
                <h3>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                
                <div className={styles.techTags}>
                  {project.technologies.slice(0, 3).map((tech, idx) => (
                    <span key={idx} className={styles.techTag}>{tech}</span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className={styles.moreTag}>+{project.technologies.length - 3} more</span>
                  )}
                </div>
                
                <div className={styles.projectResults}>
                  <CheckCircle size={14} />
                  <span>{project.results}</span>
                </div>
                
                <div className={styles.projectActions}>
                  <button 
                    className={styles.detailsButton}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleViewProject(project.slug);
                    }}
                  >
                    View Details <ChevronRight size={14} />
                  </button>
                  
                  <div className={styles.projectLinks}>
                    {project.liveUrl && (
                      <button
                        className={styles.externalLink}
                        onClick={(e) => handleExternalLink(project.liveUrl, e)}
                        title="Live Demo"
                      >
                        <ExternalLink size={14} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.viewAllContainer}>
          <button 
            className={styles.viewAllButton}
            onClick={handleViewOurWork}
          >
            View All Projects ({projects.length}+ more) <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={styles.whyUs}>
        <div className={styles.whyUsContent}>
          <h2 className={styles.sectionTitle}>Why Choose Our React Expertise</h2>
          <div className={styles.benefits}>
            {[
              'Performance-optimized code',
              'Clean, maintainable architecture',
              'Responsive & mobile-first design',
              'SEO-friendly implementation',
              'Comprehensive testing',
              'Ongoing support & maintenance'
            ].map((benefit, index) => (
              <div 
                key={index} 
                className={styles.benefitItem}
                onClick={() => navigate('/services')}
                style={{ cursor: 'pointer' }}
              >
                <CheckCircle className={styles.checkIcon} />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
          <button 
            className={styles.primaryButton}
            onClick={handleScheduleConsultation}
          >
            Schedule Free Consultation
          </button>
        </div>
        <div className={styles.whyUsVisual}>
          <div className={styles.techStack}>
            <span className={styles.techBadge}>React</span>
            <span className={styles.techBadge}>Next.js</span>
            <span className={styles.techBadge}>TypeScript</span>
            <span className={styles.techBadge}>Tailwind</span>
            <span className={styles.techBadge}>Node.js</span>
            <span className={styles.techBadge}>GraphQL</span>
          </div>
          <div className={styles.processFlow}>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>1</div>
              <span>Discovery</span>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>2</div>
              <span>Design</span>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>3</div>
              <span>Development</span>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>4</div>
              <span>Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className={styles.testimonials}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Client Success Stories</h2>
          <p className={styles.sectionSubtitle}>What our clients say about working with us</p>
        </div>
        <div className={styles.testimonialsGrid}>
          {testimonials.slice(0, 3).map((testimonial) => (
            <div 
              key={testimonial.id} 
              className={styles.testimonialCard}
              onClick={() => setSelectedTestimonial(testimonial)}
              style={{ cursor: 'pointer' }}
            >
              <div className={styles.quote}>"</div>
              <p className={styles.testimonialText}>{testimonial.text}</p>
              <div className={styles.clientInfo}>
                <div className={styles.clientDetails}>
                  <strong className={styles.clientName}>{testimonial.name}</strong>
                  <span className={styles.clientCompany}>{testimonial.company}</span>
                  <div className={styles.starRating}>
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                <button 
                  className={styles.readMore}
                  onClick={(e) => handleReadFullStory(testimonial, e)}
                  aria-label={`Read full story from ${testimonial.name}`}
                >
                  Read full story
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.viewAllContainer}>
          <button 
            className={styles.viewAllButton}
            onClick={handleViewAllTestimonials}
          >
            Read More Testimonials ({testimonials.length}+ total) <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Single Testimonial Modal */}
      {selectedTestimonial && (
        <div className={styles.modalOverlay} onClick={closeTestimonialModal}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeButton} onClick={closeTestimonialModal}>
              <X size={24} />
            </button>
            
            <div className={styles.modalHeader}>
              <div className={styles.modalClientInfo}>
                <h2 className={styles.modalClientName}>{selectedTestimonial.name}</h2>
                <p className={styles.modalClientTitle}>{selectedTestimonial.position}, {selectedTestimonial.company}</p>
                <div className={styles.modalStars}>
                  {renderStars(selectedTestimonial.rating)}
                  <span className={styles.ratingText}>{selectedTestimonial.rating}.0 rating</span>
                </div>
              </div>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.projectDetails}>
                <h3>Project Details</h3>
                <div className={styles.detailGrid}>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Project:</span>
                    <span className={styles.detailValue}>{selectedTestimonial.project}</span>
                  </div>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Duration:</span>
                    <span className={styles.detailValue}>{selectedTestimonial.duration}</span>
                  </div>
                </div>
              </div>

              <div className={styles.fullStory}>
                <h3>Full Story</h3>
                <p>{selectedTestimonial.fullStory}</p>
              </div>

              <div className={styles.resultsAchieved}>
                <h3>Results Achieved</h3>
                <ul className={styles.resultsList}>
                  {selectedTestimonial.results.map((result, index) => (
                    <li key={index}>
                      <CheckCircle size={16} />
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <button 
                className={styles.primaryButton}
                onClick={() => navigate('/contact?type=consultation')}
              >
                Schedule Similar Project
              </button>
              <button 
                className={styles.secondaryButton}
                onClick={closeTestimonialModal}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* All Testimonials Modal */}
      {showAllTestimonials && (
        <div className={styles.modalOverlay} onClick={closeAllTestimonialsModal}>
          <div className={`${styles.modalContent} ${styles.allTestimonialsModal}`} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeButton} onClick={closeAllTestimonialsModal}>
              <X size={24} />
            </button>
            
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>All Client Testimonials</h2>
              <p className={styles.modalSubtitle}>What our clients are saying about their experience</p>
            </div>

            <div className={styles.allTestimonialsGrid}>
              {testimonials.map((testimonial) => (
                <div 
                  key={testimonial.id} 
                  className={styles.allTestimonialCard}
                  onClick={() => {
                    closeAllTestimonialsModal();
                    setSelectedTestimonial(testimonial);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <div className={styles.allTestimonialHeader}>
                    <div>
                      <h3 className={styles.allTestimonialName}>{testimonial.name}</h3>
                      <p className={styles.allTestimonialCompany}>{testimonial.company} • {testimonial.position}</p>
                    </div>
                    <div className={styles.allTestimonialStars}>
                      {renderStars(testimonial.rating)}
                    </div>
                  </div>
                  
                  <p className={styles.allTestimonialText}>"{testimonial.text}"</p>
                  
                  <div className={styles.allTestimonialProject}>
                    <span className={styles.projectLabel}>Project:</span>
                    <span className={styles.projectName}>{testimonial.project}</span>
                  </div>
                  
                  <div className={styles.allTestimonialActions}>
                    <button 
                      className={styles.viewFullButton}
                      onClick={(e) => {
                        e.stopPropagation();
                        closeAllTestimonialsModal();
                        setSelectedTestimonial(testimonial);
                      }}
                    >
                      View Full Story <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.allTestimonialsFooter}>
              <p className={styles.ctaText}>Ready to become our next success story?</p>
              <button 
                className={styles.primaryButton}
                onClick={() => {
                  closeAllTestimonialsModal();
                  navigate('/contact');
                }}
              >
                Start Your Project
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to Build Something Amazing?</h2>
          <p className={styles.ctaText}>
            Let's discuss your project and create a custom React solution that
            exceeds your expectations.
          </p>
          <div className={styles.ctaButtons}>
            <button 
              className={styles.primaryButton}
              onClick={handleGetFreeQuote}
            >
              Get Free Quote
            </button>
            <button 
              className={styles.outlineButton}
              onClick={handleWatchDemo}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2"/>
                <path d="M9.5 8.96533C9.5 8.48805 9.5 8.24941 9.59974 8.11618C9.68666 8.00007 9.81971 7.92744 9.96438 7.9171C10.1304 7.90525 10.3311 8.03429 10.7326 8.29239L15.4532 11.3271C15.8016 11.551 15.9758 11.663 16.0359 11.8054C16.0885 11.9298 16.0885 12.0702 16.0359 12.1946C15.9758 12.337 15.8016 12.449 15.4532 12.6729L10.7326 15.7076C10.3311 15.9657 10.1304 16.0948 9.96438 16.0829C9.81971 16.0726 9.68666 15.9999 9.59974 15.8838C9.5 15.7506 9.5 15.512 9.5 15.0347V8.96533Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Watch Demo
            </button>
          </div>
          <div className={styles.ctaContactInfo}>
            <p>Or contact us directly:</p>
            <div className={styles.contactOptions}>
              <button 
                className={styles.contactOption}
                onClick={() => window.location.href = 'mailto:hello@example.com'}
              >
                ✉️ hello@example.com
              </button>
              <button 
                className={styles.contactOption}
                onClick={() => window.location.href = 'tel:+1234567890'}
              >
                📞 +1 (234) 567-890
              </button>
              <button 
                className={styles.contactOption}
                onClick={() => window.open('https://calendly.com/example/consultation', '_blank')}
              >
                <Calendar size={16} /> Book a Call
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className={styles.quickStats}>
        <div className={styles.statBox}>
          <div className={styles.statIcon}>🚀</div>
          <h3>Fast Delivery</h3>
          <p>Projects delivered 30% faster than industry average</p>
        </div>
        <div className={styles.statBox}>
          <div className={styles.statIcon}>💯</div>
          <h3>100% Satisfaction</h3>
          <p>Every project delivered meets or exceeds expectations</p>
        </div>
        <div className={styles.statBox}>
          <div className={styles.statIcon}>🔄</div>
          <h3>Continuous Support</h3>
          <p>24/7 maintenance and support packages available</p>
        </div>
      </section>
    </div>
  );
};

export default Home;