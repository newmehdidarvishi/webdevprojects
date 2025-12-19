import React, { useState } from 'react';
import styles from './About.module.css';
import { 
  FaUsers,
  FaBullseye,
  FaAward,
  FaGlobe,
  FaHeart,
  FaBolt,
  FaShieldAlt,
  FaChartLine,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaLinkedin,
  FaTwitter,
  FaGithub,
  FaChevronRight,
  FaPlay,
  FaCheckCircle,
  FaQuoteRight,
  FaTimes,
  FaStar,
  FaBookOpen,
  FaRocket
} from 'react-icons/fa';

const About = () => {
  const [activeTimeline, setActiveTimeline] = useState(2023);
  const [selectedTeamMember, setSelectedTeamMember] = useState(null);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  const teamMembers = [
    {
      id: 1,
      name: 'Alex Johnson',
      role: 'Lead Full-Stack Developer',
      bio: '10+ years experience in React and Node.js. Specializes in scalable architecture.',
      image: '/images/alex johnson.jpg', // FIXED PATH
      social: {
        linkedin: 'https://linkedin.com/in/alexjohnson',
        twitter: 'https://twitter.com/alexjohnson',
        github: 'https://github.com/alexjohnson'
      },
      expertise: ['React', 'Node.js', 'AWS', 'GraphQL'],
      fullBio: 'Alex has been leading React projects for over a decade, with expertise in building enterprise-level applications. He specializes in performance optimization and scalable architecture.',
      achievements: [
        'Led development of 50+ React applications',
        'AWS Certified Solutions Architect',
        'Regular speaker at React conferences'
      ],
      projects: 85,
      experience: '10 years'
    },
    {
      id: 2,
      name: 'Sarah Chen',
      role: 'Frontend Architect',
      bio: 'UI/UX expert with focus on performance optimization and accessibility.',
      image: '/images/sarah chen.jpg', // FIXED PATH
      social: {
        linkedin: 'https://linkedin.com/in/sarahchen',
        twitter: 'https://twitter.com/sarahchen',
        github: 'https://github.com/sarahchen'
      },
      expertise: ['Next.js', 'TypeScript', 'Figma', 'Testing'],
      fullBio: 'Sarah combines design thinking with technical expertise to create beautiful, functional interfaces. She specializes in creating accessible and performant React applications.',
      achievements: [
        'Created design systems used by 1000+ developers',
        'Accessibility compliance expert',
        'Open source contributor to React ecosystem'
      ],
      projects: 72,
      experience: '8 years'
    },
    {
      id: 3,
      name: 'Marcus Rodriguez',
      role: 'Backend Engineer',
      bio: 'Database specialist with expertise in microservices and cloud infrastructure.',
      image: '/images/marcus rodriguez.jpg', // FIXED PATH
      social: {
        linkedin: 'https://linkedin.com/in/marcusrodriguez',
        twitter: 'https://twitter.com/marcusrodriguez',
        github: 'https://github.com/marcusrodriguez'
      },
      expertise: ['Python', 'Docker', 'MongoDB', 'Kubernetes'],
      fullBio: 'Marcus specializes in building robust backend systems that power React applications. He has extensive experience with microservices architecture and cloud deployment.',
      achievements: [
        'Designed systems handling 1M+ daily requests',
        'Expert in database optimization',
        'DevOps and CI/CD pipeline specialist'
      ],
      projects: 93,
      experience: '9 years'
    },
    {
      id: 4,
      name: 'Emma Wilson',
      role: 'Project Manager',
      bio: 'Agile certified with 8 years of experience leading tech projects to success.',
      image: '/images/emma wilson.jpg', // FIXED PATH
      social: {
        linkedin: 'https://linkedin.com/in/emmawilson',
        twitter: 'https://twitter.com/emmawilson',
        github: 'https://github.com/emmawilson'
      },
      expertise: ['Agile', 'Scrum', 'JIRA', 'Client Relations'],
      fullBio: 'Emma ensures projects are delivered on time and exceed client expectations. With PMP and Scrum Master certifications, she brings structure and clarity to every project.',
      achievements: [
        'PMP Certified Project Manager',
        'Led 150+ projects to successful completion',
        '99% client satisfaction rate'
      ],
      projects: 150,
      experience: '8 years'
    },
    {
      id: 5,
      name: 'David Kim',
      role: 'DevOps Engineer',
      bio: 'Infrastructure automation and CI/CD pipeline expert.',
      image: '/images/david kim.jpg', // FIXED PATH
      social: {
        linkedin: 'https://linkedin.com/in/davidkim',
        twitter: 'https://twitter.com/davidkim',
        github: 'https://github.com/davidkim'
      },
      expertise: ['AWS', 'Terraform', 'Jenkins', 'Monitoring'],
      fullBio: 'David builds and maintains the infrastructure that keeps our applications running smoothly. He specializes in automation and continuous deployment.',
      achievements: [
        'Reduced deployment time by 80%',
        'Maintained 99.9% uptime across all projects',
        'Security and compliance expert'
      ],
      projects: 110,
      experience: '7 years'
    },
    {
      id: 6,
      name: 'Lisa Morgan',
      role: 'QA Specialist',
      bio: 'Ensuring quality and performance across all our web applications.',
      image: '/images/lisa morgan.jpg', // FIXED PATH
      social: {
        linkedin: 'https://linkedin.com/in/elisamorgan',
        twitter: 'https://twitter.com/elisamorgan',
        github: 'https://github.com/elisamorgan'
      },
      expertise: ['Testing', 'Automation', 'Performance', 'Security'],
      fullBio: 'Lisa ensures every application meets the highest quality standards. She leads our testing automation and performance optimization efforts.',
      achievements: [
        'Built comprehensive test suites for 100+ projects',
        'Performance optimization specialist',
        'Security testing expert'
      ],
      projects: 125,
      experience: '6 years'
    }
  ];

  const values = [
    {
      icon: <FaHeart />,
      title: 'Passion for Excellence',
      description: 'We never settle for good enough. Every project receives our maximum effort.'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Integrity & Transparency',
      description: 'Honest communication and ethical practices in everything we do.'
    },
    {
      icon: <FaUsers />,
      title: 'Collaborative Approach',
      description: 'We work with you, not just for you. Your vision is our mission.'
    },
    {
      icon: <FaBolt />,
      title: 'Innovation First',
      description: 'Always exploring new technologies and better solutions.'
    },
    {
      icon: <FaBullseye />,
      title: 'Results-Driven',
      description: 'We measure success by the impact we create for your business.'
    },
    {
      icon: <FaGlobe />,
      title: 'Global Perspective',
      description: 'Bringing international best practices to every project.'
    }
  ];

  const timeline = {
    2020: [
      'Company founded with 3 developers',
      'First major client: E-commerce startup',
      'Developed proprietary React component library'
    ],
    2021: [
      'Team expanded to 12 members',
      'Launched SaaS platform for healthcare',
      'Awarded "Best Web Dev Agency" by TechReview'
    ],
    2022: [
      'Opened second office in New York',
      'Team grew to 25+ experts',
      'Reached 100+ successful projects'
    ],
    2023: [
      'Expanded to international markets',
      'Developed AI-powered development tools',
      'Team now 40+ strong with global clients'
    ],
    2024: [
      'Launching open-source development tools',
      'Expanding to mobile app development',
      'Targeting 200+ projects milestone'
    ]
  };

  const testimonials = [
    {
      id: 1,
      name: 'Michael Thompson',
      company: 'GrowthLabs CEO',
      quote: 'Working with this team transformed our digital presence. Their expertise in React is unmatched.',
      rating: 5,
      fullStory: 'The team delivered our e-commerce platform in record time, with exceptional attention to detail and performance optimization.',
      project: 'E-commerce Platform',
      results: 'Revenue increased by 200% in first 6 months'
    },
    {
      id: 2,
      name: 'Sophia Williams',
      company: 'HealthTech Solutions',
      quote: 'Professional, transparent, and incredibly skilled. They delivered our platform ahead of schedule.',
      rating: 5,
      fullStory: 'Our healthcare platform required complex compliance and security measures. The team exceeded all expectations.',
      project: 'Healthcare Platform',
      results: 'Reduced patient wait time by 70%'
    },
    {
      id: 3,
      name: 'James Wilson',
      company: 'FinTech Innovations',
      quote: 'The best decision we made for our tech stack. Their team feels like an extension of our own.',
      rating: 5,
      fullStory: 'Building a fintech application requires precision and security. The React team delivered beyond our requirements.',
      project: 'FinTech Dashboard',
      results: 'Processing time reduced from 5 minutes to 30 seconds'
    }
  ];

  const stats = [
    { value: '150+', label: 'Projects Completed', icon: <FaAward /> },
    { value: '98%', label: 'Client Satisfaction', icon: <FaHeart /> },
    { value: '40+', label: 'Team Members', icon: <FaUsers /> },
    { value: '25+', label: 'Technologies', icon: <FaChartLine /> },
    { value: '5+', label: 'Years Experience', icon: <FaCalendarAlt /> },
    { value: '24/7', label: 'Support Available', icon: <FaShieldAlt /> }
  ];

  // Handlers
  const handleMeetTeam = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Scroll to team section
    const teamSection = document.querySelector(`.${styles.teamSection}`);
    if (teamSection) {
      teamSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Also open team modal for better UX
    setShowTeamModal(true);
  };

  const handleViewMember = (member) => {
    setSelectedTeamMember(member);
  };

  const handleCloseMemberModal = () => {
    setSelectedTeamMember(null);
  };

  const handleCloseTeamModal = () => {
    setShowTeamModal(false);
  };

  const handleWatchStory = () => {
    setVideoPlaying(true);
    // Here you would typically play a video
    // For demo, we'll just show an alert
    alert('Video would play here! For demo purposes, imagine an inspiring company story video.');
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! We\'ll contact you within 24 hours.');
    // Reset form
    e.target.reset();
  };

  const handleSocialClick = (url, e) => {
    e.stopPropagation();
    window.open(url, '_blank', 'noopener noreferrer');
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <FaStar 
        key={index} 
        size={16} 
        fill={index < rating ? "#FFD700" : "none"}
        color={index < rating ? "#FFD700" : "#9CA3AF"}
      />
    ));
  };

  return (
    <div className={styles.aboutPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Building Digital <span className={styles.highlight}>Excellence</span> Since 2020
          </h1>
          <p className={styles.heroSubtitle}>
            We're a passionate team of web developers dedicated to creating exceptional 
            digital experiences that drive business growth and innovation.
          </p>
          <div className={styles.heroButtons}>
            <button 
              className={styles.primaryButton} 
              onClick={handleMeetTeam}
            >
              Meet Our Team <FaUsers size={20} />
            </button>
            <button 
              className={styles.secondaryButton}
              onClick={handleWatchStory}
            >
              <FaPlay size={20} />
              Watch Our Story
            </button>
          </div>
        </div>
        <div className={styles.heroImage}>
          <img 
            src="/images/team collaboration.png"  // FIXED PATH
            alt="Team collaboration" 
          />
        </div>
      </section>

      {/* Team Modal */}
      {showTeamModal && (
        <div className={styles.modalOverlay} onClick={handleCloseTeamModal}>
          <div className={`${styles.modalContent} ${styles.teamModal}`} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeButton} onClick={handleCloseTeamModal}>
              <FaTimes size={24} />
            </button>
            
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>Our Expert Team</h2>
              <p className={styles.modalSubtitle}>40+ specialists dedicated to your success</p>
            </div>

            <div className={styles.modalTeamGrid}>
              {teamMembers.map((member) => (
                <div 
                  key={member.id} 
                  className={styles.modalTeamCard}
                  onClick={() => handleViewMember(member)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className={styles.modalMemberImage}>
                    <img src={member.image} alt={member.name} />
                  </div>
                  <div className={styles.modalMemberInfo}>
                    <h3 className={styles.modalMemberName}>{member.name}</h3>
                    <p className={styles.modalMemberRole}>{member.role}</p>
                    <p className={styles.modalMemberBio}>{member.bio}</p>
                    
                    <div className={styles.modalExpertise}>
                      {member.expertise.slice(0, 2).map((skill, idx) => (
                        <span key={idx} className={styles.modalExpertiseTag}>{skill}</span>
                      ))}
                      {member.expertise.length > 2 && (
                        <span className={styles.moreExpertise}>+{member.expertise.length - 2} more</span>
                      )}
                    </div>
                    
                    <div className={styles.modalMemberStats}>
                      <span className={styles.modalStat}>
                        <FaBullseye size={14} />
                        {member.projects}+ projects
                      </span>
                      <span className={styles.modalStat}>
                        <FaCalendarAlt size={14} />
                        {member.experience}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.modalFooter}>
              <div className={styles.teamSummary}>
                <h3>Why Choose Our Team?</h3>
                <div className={styles.summaryPoints}>
                  <div className={styles.summaryPoint}>
                    <FaCheckCircle size={16} />
                    <span>10+ years average experience</span>
                  </div>
                  <div className={styles.summaryPoint}>
                    <FaCheckCircle size={16} />
                    <span>150+ projects delivered</span>
                  </div>
                  <div className={styles.summaryPoint}>
                    <FaCheckCircle size={16} />
                    <span>98% client satisfaction rate</span>
                  </div>
                </div>
              </div>
              
              <div className={styles.modalActions}>
                <button 
                  className={styles.primaryButton}
                  onClick={() => {
                    handleCloseTeamModal();
                    // Navigate to contact or scroll to contact form
                    document.querySelector(`.${styles.contactSection}`)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Work With Our Team
                </button>
                <button 
                  className={styles.secondaryButton}
                  onClick={handleCloseTeamModal}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Team Member Detail Modal */}
      {selectedTeamMember && (
        <div className={styles.modalOverlay} onClick={handleCloseMemberModal}>
          <div className={`${styles.modalContent} ${styles.memberModal}`} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeButton} onClick={handleCloseMemberModal}>
              <FaTimes size={24} />
            </button>
            
            <div className={styles.memberModalHeader}>
              <div className={styles.memberModalImage}>
                <img src={selectedTeamMember.image} alt={selectedTeamMember.name} />
              </div>
              <div className={styles.memberModalInfo}>
                <h2 className={styles.memberModalName}>{selectedTeamMember.name}</h2>
                <p className={styles.memberModalRole}>{selectedTeamMember.role}</p>
                
                <div className={styles.memberModalStats}>
                  <div className={styles.memberStat}>
                    <span className={styles.memberStatValue}>{selectedTeamMember.projects}+</span>
                    <span className={styles.memberStatLabel}>Projects</span>
                  </div>
                  <div className={styles.memberStat}>
                    <span className={styles.memberStatValue}>{selectedTeamMember.experience}</span>
                    <span className={styles.memberStatLabel}>Experience</span>
                  </div>
                </div>
                
                <div className={styles.memberModalSocial}>
                  {selectedTeamMember.social.linkedin && (
                    <button
                      className={styles.socialButton}
                      onClick={(e) => handleSocialClick(selectedTeamMember.social.linkedin, e)}
                      title="LinkedIn"
                    >
                      <FaLinkedin size={20} />
                    </button>
                  )}
                  {selectedTeamMember.social.twitter && (
                    <button
                      className={styles.socialButton}
                      onClick={(e) => handleSocialClick(selectedTeamMember.social.twitter, e)}
                      title="Twitter"
                    >
                      <FaTwitter size={20} />
                    </button>
                  )}
                  {selectedTeamMember.social.github && (
                    <button
                      className={styles.socialButton}
                      onClick={(e) => handleSocialClick(selectedTeamMember.social.github, e)}
                      title="GitHub"
                    >
                      <FaGithub size={20} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className={styles.memberModalBody}>
              <div className={styles.memberModalSection}>
                <h3>About</h3>
                <p>{selectedTeamMember.fullBio}</p>
              </div>
              
              <div className={styles.memberModalSection}>
                <h3>Expertise</h3>
                <div className={styles.memberExpertiseFull}>
                  {selectedTeamMember.expertise.map((skill, idx) => (
                    <span key={idx} className={styles.expertiseFullTag}>{skill}</span>
                  ))}
                </div>
              </div>
              
              <div className={styles.memberModalSection}>
                <h3>Key Achievements</h3>
                <ul className={styles.achievementsList}>
                  {selectedTeamMember.achievements.map((achievement, idx) => (
                    <li key={idx}>
                      <FaCheckCircle size={16} />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.memberModalFooter}>
              <button 
                className={styles.primaryButton}
                onClick={() => {
                  handleCloseMemberModal();
                  document.querySelector(`.${styles.contactSection}`)?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Work with {selectedTeamMember.name.split(' ')[0]}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Our Story */}
      <section className={styles.storySection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Story</h2>
          <p className={styles.sectionSubtitle}>
            From a small startup to a leading web development agency
          </p>
        </div>
        
        <div className={styles.storyContent}>
          <div className={styles.storyText}>
            <p>
              Founded in 2020 by three passionate developers, we started with a simple mission: 
              to build better web experiences using React and modern technologies.
            </p>
            <p>
              What began as a small team working from a shared office has grown into a 
              thriving agency of 40+ experts, serving clients across the globe.
            </p>
            <p>
              Today, we're proud to have delivered 150+ successful projects, 
              helping startups and enterprises alike transform their digital presence.
            </p>
            <div className={styles.storyStats}>
              {stats.slice(0, 3).map((stat, index) => (
                <div key={index} className={styles.storyStat}>
                  <div className={styles.storyStatIcon}>
                    {stat.icon}
                  </div>
                  <div>
                    <span className={styles.storyStatValue}>{stat.value}</span>
                    <span className={styles.storyStatLabel}>{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.storyImage}>
            <img 
              src="/images/team working together.jpg"  // FIXED PATH
              alt="Team working together" 
            />
            <div className={styles.imageOverlay}>
              <div className={styles.overlayContent}>
                <FaCalendarAlt size={24} />
                <span>5+ Years of Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className={styles.timelineSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Journey</h2>
          <p className={styles.sectionSubtitle}>
            Milestones and achievements through the years
          </p>
        </div>
        
        <div className={styles.timelineContainer}>
          <div className={styles.timelineButtons}>
            {Object.keys(timeline).map((year) => (
              <button
                key={year}
                className={`${styles.yearButton} ${activeTimeline === parseInt(year) ? styles.active : ''}`}
                onClick={() => setActiveTimeline(parseInt(year))}
              >
                {year}
              </button>
            ))}
          </div>
          
          <div className={styles.timelineContent}>
            <div className={styles.yearHeader}>
              <h3>{activeTimeline}</h3>
              <span>Key Achievements</span>
            </div>
            <ul className={styles.timelineEvents}>
              {timeline[activeTimeline].map((event, index) => (
                <li key={index} className={styles.timelineEvent}>
                  <FaCheckCircle className={styles.eventIcon} />
                  <span>{event}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={styles.valuesSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Values</h2>
          <p className={styles.sectionSubtitle}>
            The principles that guide everything we do
          </p>
        </div>
        
        <div className={styles.valuesGrid}>
          {values.map((value, index) => (
            <div key={index} className={styles.valueCard}>
              <div className={styles.valueIcon}>
                {value.icon}
              </div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className={styles.teamSection} id="team">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Meet Our Team</h2>
          <p className={styles.sectionSubtitle}>
            Passionate experts dedicated to your success
          </p>
          <button 
            className={styles.viewAllTeamButton}
            onClick={() => setShowTeamModal(true)}
          >
            View Full Team Details <FaChevronRight size={18} />
          </button>
        </div>
        
        <div className={styles.teamGrid}>
          {teamMembers.slice(0, 4).map((member) => (
            <div 
              key={member.id} 
              className={styles.teamCard}
              onClick={() => handleViewMember(member)}
              style={{ cursor: 'pointer' }}
            >
              <div className={styles.memberImage}>
                <img src={member.image} alt={member.name} />
                <div className={styles.memberOverlay}>
                  <div className={styles.socialLinks}>
                    <button
                      onClick={(e) => handleSocialClick(member.social.linkedin, e)}
                    >
                      <FaLinkedin size={20} />
                    </button>
                    <button
                      onClick={(e) => handleSocialClick(member.social.twitter, e)}
                    >
                      <FaTwitter size={20} />
                    </button>
                    <button
                      onClick={(e) => handleSocialClick(member.social.github, e)}
                    >
                      <FaGithub size={20} />
                    </button>
                  </div>
                </div>
              </div>
              <div className={styles.memberInfo}>
                <h3>{member.name}</h3>
                <p className={styles.memberRole}>{member.role}</p>
                <p className={styles.memberBio}>{member.bio}</p>
                <div className={styles.expertiseTags}>
                  {member.expertise.slice(0, 2).map((skill, idx) => (
                    <span key={idx} className={styles.expertiseTag}>{skill}</span>
                  ))}
                  {member.expertise.length > 2 && (
                    <span className={styles.moreTags}>+{member.expertise.length - 2} more</span>
                  )}
                </div>
                <button 
                  className={styles.viewProfileButton}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleViewMember(member);
                  }}
                >
                  View Full Profile
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className={styles.viewAllTeamContainer}>
          <button 
            className={styles.viewAllTeamMainButton}
            onClick={() => setShowTeamModal(true)}
          >
            <FaUsers size={20} /> View All Team Members ({teamMembers.length})
          </button>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonialsSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Client Love</h2>
          <p className={styles.sectionSubtitle}>
            What our clients say about working with us
          </p>
        </div>
        
        <div className={styles.testimonialsGrid}>
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className={styles.testimonialCard}
              onClick={() => {
                // Show testimonial details
                alert(`Full story from ${testimonial.name}:\n\n${testimonial.fullStory}\n\nProject: ${testimonial.project}\nResults: ${testimonial.results}`);
              }}
              style={{ cursor: 'pointer' }}
            >
              <FaQuoteRight className={styles.quoteIcon} />
              <p className={styles.testimonialQuote}>"{testimonial.quote}"</p>
              <div className={styles.testimonialFooter}>
                <div>
                  <h4>{testimonial.name}</h4>
                  <p className={styles.testimonialCompany}>{testimonial.company}</p>
                </div>
                <div className={styles.rating}>
                  {renderStars(testimonial.rating)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className={styles.statsSection}>
        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} className={styles.statCard}>
              <div className={styles.statIcon}>
                {stat.icon}
              </div>
              <div className={styles.statContent}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Info */}
      <section className={styles.contactSection}>
        <div className={styles.contactGrid}>
          <div className={styles.contactInfo}>
            <h2>Get in Touch</h2>
            <p>Have a project in mind? Let's discuss how we can help bring your vision to life.</p>
            
            <div className={styles.contactDetails}>
              <div className={styles.contactItem}>
                <FaMapMarkerAlt className={styles.contactIcon} />
                <div>
                  <strong>Our Office</strong>
                  <span>123 Tech Street, San Francisco, CA 94107</span>
                </div>
              </div>
              
              <div className={styles.contactItem}>
                <FaPhone className={styles.contactIcon} />
                <div>
                  <strong>Call Us</strong>
                  <span>+1 (555) 123-4567</span>
                </div>
              </div>
              
              <div className={styles.contactItem}>
                <FaEnvelope className={styles.contactIcon} />
                <div>
                  <strong>Email Us</strong>
                  <span>hello@webdevstudio.com</span>
                </div>
              </div>
            </div>
            
            <div className={styles.socialSection}>
              <h4>Follow Us</h4>
              <div className={styles.socialIcons}>
                <button
                  className={styles.socialIconButton}
                  onClick={(e) => handleSocialClick('https://linkedin.com', e)}
                >
                  <FaLinkedin size={24} />
                </button>
                <button
                  className={styles.socialIconButton}
                  onClick={(e) => handleSocialClick('https://twitter.com', e)}
                >
                  <FaTwitter size={24} />
                </button>
                <button
                  className={styles.socialIconButton}
                  onClick={(e) => handleSocialClick('https://github.com', e)}
                >
                  <FaGithub size={24} />
                </button>
              </div>
            </div>
          </div>
          
          <div className={styles.contactForm}>
            <h3>Start Your Project</h3>
            <form onSubmit={handleContactSubmit}>
              <div className={styles.formGroup}>
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className={styles.formGroup}>
                <input type="email" placeholder="Email Address" required />
              </div>
              <div className={styles.formGroup}>
                <input type="text" placeholder="Company" />
              </div>
              <div className={styles.formGroup}>
                <textarea placeholder="Tell us about your project..." rows="4" required></textarea>
              </div>
              <button type="submit" className={styles.submitButton}>
                Send Message <FaChevronRight size={20} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;