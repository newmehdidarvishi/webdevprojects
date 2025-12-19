// Create this file in the same folder as your components
// portfolioData.js
export const portfolioProjects = [
  {
    id: 1,
    slug: 'ecommerce-fashion-platform',
    title: 'E-commerce Fashion Platform',
    client: 'StyleTrend Fashion Co.',
    category: 'ecommerce',
    featured: true,
    description: 'A complete e-commerce solution for a fashion retailer with advanced features and mobile optimization.',
    challenge: 'The client needed a modern, scalable e-commerce platform to replace their outdated system.',
    solution: 'Built a custom React-based platform with PWA capabilities and real-time inventory management.',
    timeline: '4 months',
    teamSize: '5 developers',
    budget: '$45,000',
    industry: 'Fashion & Retail',
    completionDate: 'December 2023',
    technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    backendTechnologies: ['Node.js', 'Express', 'PostgreSQL'],
    services: ['AWS', 'Stripe', 'Algolia'],
    images: [
      './images/e-commerce website 1.jpg',
      './images/e-commerce website 2.webp',
      './images/e-commerce website 3.webp',
      './images/e-commerce website 1.png',
    ],
    results: [
      { metric: '145%', label: 'Increase in Sales' },
      { metric: '72%', label: 'Faster Load Times' },
      { metric: '89%', label: 'Reduction in Bounce Rate' }
    ],
    liveLinks: {
      website: '#',
      github: '#'
    }
  },
  {
    id: 2,
    slug: 'healthcare-saas-platform',
    title: 'Healthcare SaaS Platform',
    client: 'HealthTech Solutions',
    category: 'saas',
    featured: true,
    description: 'A comprehensive healthcare management platform for clinics and hospitals.',
    timeline: '6 months',
    teamSize: '8 developers',
    budget: '$75,000',
    industry: 'Healthcare',
    completionDate: 'March 2024',
    technologies: ['React', 'TypeScript', 'Material-UI'],
    images: [
      './images/haas dashboard 1.webp',
      './images/haas dashboard 2.webp',
      './images/haas dashboard 3.webp',
      './images/haas dashboard 4.webp',
    ],
    results: [
      { metric: '300%', label: 'User Growth' },
      { metric: '95%', label: 'User Satisfaction' }
    ],
    liveLinks: {
      website: '#',
      github: '#'
    }
  },
  {
    id: 3,
    slug: 'real-estate-analytics',
    title: 'Real Estate Analytics Dashboard',
    client: 'PropertyMetrics',
    category: 'analytics',
    featured: false,
    description: 'Interactive data visualization dashboard for real estate market analysis.',
    timeline: '3 months',
    teamSize: '4 developers',
    budget: '$35,000',
    industry: 'Real Estate',
    completionDate: 'January 2024',
    technologies: ['React', 'D3.js', 'Chart.js', 'Tailwind CSS'],
    images: [
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800',
    ],
    results: [
      { metric: '40%', label: 'Sales Increase' },
      { metric: '60%', label: 'Faster Analysis' }
    ],
    liveLinks: {
      website: '#',
      github: '#'
    }
  },
  {
    id: 4,
    slug: 'food-delivery-app',
    title: 'Food Delivery Mobile App',
    client: 'QuickBite',
    category: 'mobile',
    featured: false,
    description: 'Cross-platform food delivery application with real-time tracking.',
    timeline: '5 months',
    teamSize: '6 developers',
    budget: '$55,000',
    industry: 'Food & Beverage',
    completionDate: 'November 2023',
    technologies: ['React Native', 'Firebase', 'Redux'],
    images: [
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800',
    ],
    results: [
      { metric: '50K+', label: 'Downloads' },
      { metric: '4.8', label: 'App Store Rating' }
    ],
    liveLinks: {
      website: '#',
      github: '#'
    }
  },
  {
    id: 5,
    slug: 'education-platform',
    title: 'Online Education Platform',
    client: 'LearnTech Academy',
    category: 'education',
    featured: false,
    description: 'Interactive learning platform with video courses and quizzes.',
    timeline: '7 months',
    teamSize: '7 developers',
    budget: '$65,000',
    industry: 'Education',
    completionDate: 'February 2024',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe'],
    images: [
      'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800',
    ],
    results: [
      { metric: '10K+', label: 'Active Students' },
      { metric: '85%', label: 'Completion Rate' }
    ],
    liveLinks: {
      website: '#',
      github: '#'
    }
  }
];