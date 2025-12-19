// components/ProjectDetail.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styles from './ProjectDetails.module.css';
import { 
  ArrowLeft, ExternalLink, Github, Calendar, Users, Target, 
  CheckCircle, ChevronRight, Image as ImageIcon, TrendingUp, 
  Zap, Globe, Shield 
} from 'lucide-react';

const ProjectDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  // Complete projects data
  const projects = {
    'ecommerce-platform': {
      id: 1,
      title: 'E-commerce Platform',
      category: 'React/Node.js',
      // Fixed: Use string for main image, not array
      image: '.././images/e-commerce website 1.jpg',
      client: 'FashionHub Inc.',
      duration: '4 months',
      teamSize: '5 developers',
      budget: '$45,000',
      challenge: 'The client needed a modern e-commerce solution to replace their outdated system and increase online sales while improving user experience and mobile responsiveness.',
      solution: 'We built a full-stack React application with Node.js backend, featuring real-time inventory management, secure payment processing, and personalized recommendations using machine learning algorithms.',
      technologies: ['React', 'Redux', 'Node.js', 'Express', 'MongoDB', 'Stripe API', 'AWS', 'Docker', 'Redis'],
      features: [
        'Product catalog with advanced filtering and search',
        'Shopping cart and secure checkout process',
        'User authentication and profile management',
        'Real-time order tracking system',
        'Admin dashboard for inventory and analytics',
        'Payment gateway integration with multiple options',
        'Customer review and rating system',
        'Email notifications and order confirmations'
      ],
      results: [
        'Increased online sales by 45% in first quarter',
        'Improved page load speed by 60% compared to old system',
        'Reduced cart abandonment by 30%',
        'Achieved 99.9% uptime since launch',
        'Mobile conversions increased by 55%'
      ],
      gallery: [
        '.././images/e-commerce website 2.webp',
        '.././images/e-commerce website 3.webp',
        '.././images/e-commerce website 4.png',
      ],
      liveUrl: 'https://demo-ecommerce.example.com',
      githubUrl: 'https://github.com/example/ecommerce'
    },
    'saas-dashboard': {
      id: 2,
      title: 'SaaS Analytics Dashboard',
      category: 'React/Typescript',
      image: '.././images/saas dashboard 1.webp',
      client: 'DataMetrics LLC',
      duration: '3 months',
      teamSize: '4 developers',
      budget: '$35,000',
      challenge: 'The client needed a real-time analytics dashboard to help their B2B customers visualize complex data and make data-driven decisions.',
      solution: 'We developed a TypeScript-based React dashboard with real-time data streaming, interactive charts, and customizable reporting modules.',
      technologies: ['React', 'TypeScript', 'D3.js', 'Firebase', 'Chart.js', 'WebSocket', 'Material-UI'],
      features: [
        'Real-time data visualization with live updates',
        'Customizable dashboard layouts and widgets',
        'Export reports in PDF/Excel format',
        'User role-based access control',
        'Data filtering and drill-down capabilities',
        'Dark/light theme toggle',
        'Mobile-responsive design',
        'API integration with multiple data sources'
      ],
      results: [
        'Processed data 60% faster than previous system',
        'Reduced dashboard loading time from 8s to 1.2s',
        'Increased user engagement by 75%',
        'Received 4.8/5 user satisfaction rating',
        'Onboarded 200+ enterprise customers in first month'
      ],
      gallery: [
        '.././images/saas dashboard 1.webp',
        '.././images/saas dashboard 2.webp',
        '.././images/saas dashboard 3.webp',
        '.././images/saas dashboard 4.webp',
      ],
      liveUrl: 'https://demo-saas.example.com',
      githubUrl: 'https://github.com/example/saas-dashboard'
    },
    'real-estate-portal': {
      id: 3,
      title: 'Real Estate Portal',
      category: 'Next.js/GraphQL',
      image: '.././images/real estate 1.webp',
      client: 'PrimeProperties',
      duration: '5 months',
      teamSize: '6 developers',
      budget: '$55,000',
      challenge: 'The client needed a modern property listing platform with virtual tours, mortgage calculators, and advanced search filters to stand out in a competitive market.',
      solution: 'We built a Next.js application with GraphQL API, integrating Mapbox for location services and virtual tour technology for immersive property viewing.',
      technologies: ['Next.js', 'GraphQL', 'PostgreSQL', 'Mapbox', 'Stripe', 'Cloudinary', 'Prisma', 'Redis'],
      features: [
        'Advanced property search with 20+ filters',
        'Interactive map-based property browsing',
        'Virtual 360° property tours',
        'Mortgage calculator with real rates',
        'Agent contact and scheduling system',
        'Property comparison tool',
        'Save favorite listings',
        'Email/SMS notifications for new matches'
      ],
      results: [
        'Generated 30% more qualified leads',
        'Reduced bounce rate by 40%',
        'Increased time-on-site by 3.5x',
        'Processed 500+ property listings',
        'Achieved 95% mobile user satisfaction'
      ],
      gallery: [
        '.././images/real estate 1.webp',
        '.././images/real estate 2.webp',
        '.././images/real estate 3.webp',
        '.././images/real estate 4.webp',
      ],
      liveUrl: 'https://demo-realestate.example.com',
      githubUrl: 'https://github.com/example/real-estate'
    },
    'healthcare-system': {
      id: 4,
      title: 'Healthcare Management System',
      category: 'React/Redux',
      image: '.././images/healthcare management system 1.webp',
      client: 'MediCare Solutions',
      duration: '6 months',
      teamSize: '7 developers',
      budget: '$65,000',
      challenge: 'A healthcare provider needed a HIPAA-compliant system for patient management, appointment scheduling, and medical records with strict security requirements.',
      solution: 'We developed a secure React application with Redux for state management, implementing end-to-end encryption and audit trails for compliance.',
      technologies: ['React', 'Redux', 'Python Django', 'PostgreSQL', 'JWT', 'Docker', 'AWS', 'WebRTC'],
      features: [
        'Patient registration and electronic health records',
        'Appointment scheduling with calendar integration',
        'Telemedicine video consultations',
        'Prescription management system',
        'Billing and insurance claim processing',
        'HIPAA-compliant data encryption',
        'Multi-factor authentication',
        'Audit trail for all user actions'
      ],
      results: [
        'Reduced appointment no-shows by 25%',
        'Improved patient data accuracy by 40%',
        'Cut administrative work by 30 hours/week',
        'Achieved 100% HIPAA compliance',
        'Increased patient satisfaction to 4.9/5'
      ],
      gallery: [
        '.././images/healthcare management system 1.webp',
        '.././images/healthcare management system 2.webp',
        '.././images/healthcare management system 3.webp',
        '.././images/healthcare management system 4.webp',
      ],
      liveUrl: 'https://demo-healthcare.example.com',
      githubUrl: 'https://github.com/example/healthcare-system'
    },
    'fintech-dashboard': {
      id: 5,
      title: 'FinTech Dashboard',
      category: 'React/D3.js',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&auto=format&fit=crop',
      client: 'WealthBuild Financial',
      duration: '4 months',
      teamSize: '5 developers',
      budget: '$50,000',
      challenge: 'A financial services company needed a secure, real-time dashboard for investment tracking, portfolio management, and financial planning.',
      solution: 'We created an interactive financial dashboard with D3.js for complex data visualization and real-time stock market integration.',
      technologies: ['React', 'D3.js', 'Node.js', 'Plaid API', 'WebSocket', 'Highcharts', 'Jest', 'Cypress'],
      features: [
        'Real-time stock market data and charts',
        'Portfolio tracking and performance analytics',
        'Investment goal planning tools',
        'Secure banking integration',
        'Tax optimization suggestions',
        'Risk assessment scoring',
        'Financial news aggregation',
        'Export financial reports'
      ],
      results: [
        'Processed $2M+ in transactions monthly',
        'Reduced data latency from 30s to 500ms',
        'Increased user retention by 65%',
        'Achieved 99.99% uptime',
        'Reduced support tickets by 40%'
      ],
      gallery: [
        'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1613243555988-441166d4d6fd?w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1613243555978-636c48dc653c?w=800&auto=format&fit=crop'
      ],
      liveUrl: 'https://demo-fintech.example.com',
      githubUrl: 'https://github.com/example/fintech-dashboard'
    },
    'education-platform': {
      id: 6,
      title: 'Online Education Platform',
      category: 'React/Node.js',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop',
      client: 'EduTech Global',
      duration: '5 months',
      teamSize: '6 developers',
      budget: '$48,000',
      challenge: 'An education startup needed a scalable platform for online courses with video streaming, quizzes, and progress tracking.',
      solution: 'We developed a comprehensive learning management system with video processing, interactive quizzes, and student progress analytics.',
      technologies: ['React', 'Node.js', 'FFmpeg', 'WebRTC', 'MongoDB', 'Redis', 'AWS S3', 'Socket.io'],
      features: [
        'Video course streaming with adaptive quality',
        'Interactive quizzes and assignments',
        'Student progress tracking dashboard',
        'Live virtual classrooms',
        'Certificate generation',
        'Discussion forums and Q&A',
        'Course creation tools for instructors',
        'Mobile app for learning on-the-go'
      ],
      results: [
        'Supported 10,000+ concurrent users',
        'Increased course completion rates by 35%',
        'Reduced video buffering by 80%',
        'Expanded to 50+ countries',
        'Achieved 4.7/5 instructor rating'
      ],
      gallery: [
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop'
      ],
      liveUrl: 'https://demo-education.example.com',
      githubUrl: 'https://github.com/example/education-platform'
    }
  };

  const project = projects[slug];

  // Navigation handlers (consistent with Home page)
  const handleBackToPortfolio = () => {
    navigate('/portfolio');
  };

  const handleViewProject = (projectSlug) => {
    navigate(`/portfolio`);
  };

  const handleStartSimilarProject = () => {
    navigate('/contact?type=similar-project');
  };

  const handleStartProjectInquiry = () => {
    navigate('/contact?type=project-inquiry');
  };

  const handleScheduleConsultation = () => {
    navigate('/contact?type=consultation');
  };

  const handleExternalLink = (url, e) => {
    e?.stopPropagation();
    window.open(url, '_blank', 'noopener noreferrer');
  };

  if (!project) {
    return (
      <div className={styles.notFound}>
        <h2>Project not found</h2>
        <p>The project you're looking for doesn't exist or has been moved.</p>
        <button onClick={handleBackToPortfolio}>
          Back to Portfolio
        </button>
      </div>
    );
  }

  // Related projects (excluding current)
  const relatedProjects = Object.values(projects)
    .filter(p => p.id !== project.id)
    .slice(0, 3);

  return (
    <div className={styles.projectDetail}>
      {/* Back Button */}
      <button className={styles.backButton} onClick={handleBackToPortfolio}>
        <ArrowLeft size={20} /> Back to Portfolio
      </button>

      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <span className={styles.category}>{project.category}</span>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.client}>Developed for {project.client}</p>
        </div>
        <div className={styles.heroImage}>
          <img src={project.image} alt={project.title} />
        </div>
      </section>

      {/* Info Cards */}
      <div className={styles.infoCards}>
        <div className={styles.infoCard}>
          <Calendar className={styles.infoIcon} size={24} />
          <h4>Duration</h4>
          <p>{project.duration}</p>
        </div>
        <div className={styles.infoCard}>
          <Users className={styles.infoIcon} size={24} />
          <h4>Team Size</h4>
          <p>{project.teamSize}</p>
        </div>
        <div className={styles.infoCard}>
          <Target className={styles.infoIcon} size={24} />
          <h4>Budget</h4>
          <p>{project.budget}</p>
        </div>
        <div className={styles.infoCard}>
          <TrendingUp className={styles.infoIcon} size={24} />
          <h4>Success Rate</h4>
          <p>98%</p>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className={styles.sectionsGrid}>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>The Challenge</h2>
          <p className={styles.sectionContent}>{project.challenge}</p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Our Solution</h2>
          <p className={styles.sectionContent}>{project.solution}</p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Technologies Used</h2>
          <div className={styles.techList}>
            {project.technologies.map((tech, index) => (
              <span key={index} className={styles.techItem}>{tech}</span>
            ))}
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Key Features</h2>
          <ul className={styles.featuresList}>
            {project.features.map((feature, index) => (
              <li key={index} className={styles.featureItem}>
                <CheckCircle size={18} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Results Achieved</h2>
          <ul className={styles.resultsList}>
            {project.results.map((result, index) => (
              <li key={index} className={styles.resultItem}>{result}</li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Project Highlights</h2>
          <div className={styles.highlights}>
            <div className={styles.highlightItem}>
              <Zap size={20} />
              <span>Performance Optimized</span>
            </div>
            <div className={styles.highlightItem}>
              <Shield size={20} />
              <span>Enterprise Security</span>
            </div>
            <div className={styles.highlightItem}>
              <Globe size={20} />
              <span>Scalable Architecture</span>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      {project.gallery && project.gallery.length > 0 && (
        <div className={styles.gallery}>
          <h2 className={styles.galleryTitle}>
            <ImageIcon size={24} /> Project Gallery
          </h2>
          <div className={styles.galleryGrid}>
            {project.gallery.map((image, index) => (
              <div key={index} className={styles.galleryItem}>
                <img src={image} alt={`${project.title} screenshot ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <div className={styles.relatedProjects}>
          <h2 className={styles.relatedProjectsTitle}>Explore More Projects</h2>
          <div className={styles.relatedGrid}>
            {relatedProjects.map((relatedProject) => (
              <div 
                key={relatedProject.id} 
                className={styles.relatedCard}
                style={{ cursor: 'pointer' }}
              >
                <img src={relatedProject.image} alt={relatedProject.title} />
                <div className={styles.relatedCardContent}>
                  <h3>{relatedProject.title}</h3>
                  <p>{relatedProject.category}</p>
                  <button 
                    className={styles.viewDetailsButton}
                    onClick={() => handleViewProject(relatedProject.slug)}
                  >
                    View Case Study
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Project Links */}
      <div className={styles.projectLinks}>
        {project.liveUrl && (
          <button 
            className={styles.liveButton}
            onClick={(e) => handleExternalLink(project.liveUrl, e)}
          >
            <ExternalLink size={18} /> View Live Project
          </button>
        )}
        
        {project.githubUrl && (
          <button 
            className={styles.githubButton}
            onClick={(e) => handleExternalLink(project.githubUrl, e)}
          >
            <Github size={18} /> View Source Code
          </button>
        )}
        
        <button 
          className={styles.contactButton}
          onClick={handleStartSimilarProject}
        >
          Start Similar Project
        </button>
      </div>

      {/* Call to Action */}
      <div className={styles.ctaSection}>
        <h3>Want to build something similar?</h3>
        <p>Let's discuss how we can bring your project to life with cutting-edge React technology.</p>
        <div className={styles.ctaButtons}>
          <button 
            className={styles.primaryCta}
            onClick={handleStartProjectInquiry}
          >
            Start Your Project
          </button>
          <button 
            className={styles.secondaryCta}
            onClick={handleScheduleConsultation}
          >
            Schedule Consultation
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;