// components/Portfolio.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Portfolio.module.css';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';

const Portfolio = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');

  // Extended projects data with categories
  const allProjects = [
    { 
      id: 1, 
      title: 'E-commerce Platform', 
      category: 'React/Node.js', 
      tags: ['React', 'E-commerce', 'Node.js', 'Full Stack'],
      image: '.././images/e-commerce website 1.jpg',
      slug: 'ecommerce-platform',
      description: 'A full-featured online shopping platform with cart, checkout, and admin dashboard',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe API'],
      client: 'FashionHub Inc.',
      duration: '4 months',
      results: 'Increased sales by 45%',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/username/project1'
    },
    { 
      id: 2, 
      title: 'SaaS Dashboard', 
      category: 'React/Typescript', 
      tags: ['React', 'TypeScript', 'Dashboard', 'Analytics'],
      image: '.././images/saas dashboard 1.webp',
      slug: 'saas-dashboard',
      description: 'Analytics dashboard for SaaS companies with real-time data visualization',
      technologies: ['React', 'TypeScript', 'D3.js', 'Firebase'],
      client: 'DataMetrics LLC',
      duration: '3 months',
      results: 'Improved data processing speed by 60%',
      liveUrl: 'https://saas-demo.example.com',
      githubUrl: 'https://github.com/username/project2'
    },
    { 
      id: 3, 
      title: 'Real Estate Portal', 
      category: 'Next.js/GraphQL', 
      tags: ['Next.js', 'React', 'Real Estate', 'GraphQL'],
      image: '.././images/real estate 1.webp',
      slug: 'real-estate-portal',
      description: 'Property listing platform with virtual tours and mortgage calculator',
      technologies: ['Next.js', 'GraphQL', 'PostgreSQL', 'Mapbox'],
      client: 'PrimeProperties',
      duration: '5 months',
      results: '30% more qualified leads',
      liveUrl: 'https://realestate.example.com',
      githubUrl: 'https://github.com/username/project3'
    },
    { 
      id: 4, 
      title: 'Healthcare Management System', 
      category: 'React/Redux', 
      tags: ['React', 'Redux', 'Healthcare', 'Management'],
      image: '.././images/healthcare management system 1.webp',
      slug: 'healthcare-system',
      description: 'Patient management and appointment scheduling system for clinics',
      technologies: ['React', 'Redux', 'Python Django', 'PostgreSQL'],
      client: 'MediCare Solutions',
      duration: '6 months',
      results: 'Reduced appointment no-shows by 25%',
      liveUrl: 'https://healthcare.example.com',
      githubUrl: 'https://github.com/username/project4'
    }
  ];

  // Filter categories
  const filterCategories = ['All', 'React', 'Next.js', 'TypeScript', 'E-commerce'];

  // Filter projects based on active filter
  const filteredProjects = allProjects.filter(project => {
    if (activeFilter === 'All') return true;
    
    // Check if project matches the filter
    return (
      project.tags.includes(activeFilter) ||
      project.technologies.includes(activeFilter) ||
      project.category.includes(activeFilter) ||
      (activeFilter === 'E-commerce' && project.title.toLowerCase().includes('commerce')) ||
      (activeFilter === 'E-commerce' && project.description.toLowerCase().includes('commerce'))
    );
  });

  const handleViewProject = (slug) => {
    navigate(`/portfolio/${slug}`);
  };

  const handleBack = () => {
    navigate('/');
  };

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
  };

  return (
    <div className={styles.portfolio}>
      <button className={styles.backButton} onClick={handleBack}>
        <ArrowLeft size={20} /> Back to Home
      </button>

      <div className={styles.header}>
        <h1 className={styles.title}>Our Portfolio</h1>
        <p className={styles.subtitle}>Browse through our successful React projects</p>
        <p className={styles.filterInfo}>
          Showing {filteredProjects.length} of {allProjects.length} projects
          {activeFilter !== 'All' && ` filtered by ${activeFilter}`}
        </p>
      </div>

      <div className={styles.filters}>
        {filterCategories.map((filter) => (
          <button
            key={filter}
            className={`${styles.filterButton} ${
              activeFilter === filter ? styles.active : ''
            }`}
            onClick={() => handleFilterClick(filter)}
          >
            {filter}
            {activeFilter === filter && (
              <span className={styles.filterCount}>
                {filter === 'All' 
                  ? allProjects.length 
                  : allProjects.filter(p => 
                      p.tags.includes(filter) ||
                      p.technologies.includes(filter) ||
                      p.category.includes(filter) ||
                      (filter === 'E-commerce' && p.title.toLowerCase().includes('commerce'))
                    ).length
                }
              </span>
            )}
          </button>
        ))}
      </div>

      {filteredProjects.length === 0 ? (
        <div className={styles.noResults}>
          <h3>No projects found for "{activeFilter}"</h3>
          <p>Try selecting a different filter or view all projects.</p>
          <button 
            className={styles.clearFilterButton}
            onClick={() => setActiveFilter('All')}
          >
            Clear Filter
          </button>
        </div>
      ) : (
        <div className={styles.projectsGrid}>
          {filteredProjects.map((project) => (
            <div key={project.id} className={styles.projectCard}>
              <div className={styles.projectImage}>
                <img src={project.image} alt={project.title} />
                <div className={styles.projectCategory}>{project.category}</div>
                <div className={styles.projectTags}>
                  {project.tags.slice(0, 3).map((tag, index) => (
                    <span key={index} className={styles.projectTag}>{tag}</span>
                  ))}
                </div>
              </div>
              
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                
                <div className={styles.techStack}>
                  {project.technologies.map((tech, index) => (
                    <span key={index} className={styles.techTag}>{tech}</span>
                  ))}
                </div>

                <div className={styles.projectMeta}>
                  <div className={styles.metaItem}>
                    <span className={styles.metaLabel}>Client:</span>
                    <span className={styles.metaValue}>{project.client}</span>
                  </div>
                  <div className={styles.metaItem}>
                    <span className={styles.metaLabel}>Duration:</span>
                    <span className={styles.metaValue}>{project.duration}</span>
                  </div>
                  <div className={styles.metaItem}>
                    <span className={styles.metaLabel}>Results:</span>
                    <span className={styles.metaValue}>{project.results}</span>
                  </div>
                </div>

                <div className={styles.projectActions}>
                  <button 
                    className={styles.viewDetailsButton}
                    onClick={() => handleViewProject(project.slug)}
                  >
                    View Case Study
                  </button>
                  
                  <div className={styles.links}>
                    {project.liveUrl && (
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={styles.linkButton}
                      >
                        <ExternalLink size={16} /> Live Demo
                      </a>
                    )}
                    
                    {project.githubUrl && (
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={styles.linkButton}
                      >
                        <Github size={16} /> Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Portfolio;