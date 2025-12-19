import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  Users, 
  Zap, 
  Shield, 
  Code, 
  Calendar, 
  ChevronRight, 
  Star, 
  BarChart, 
  Globe, 
  Smartphone, 
  Server, 
  Database, 
  Lock,
  ShoppingCart,
  Bell,
  Cloud,
  FileText,
  TrendingUp,
  Settings
} from 'lucide-react';

import styles from './ServiceDetails.module.css';

// ONE unified servicesData object with ALL 8 services
const servicesData = {
  'custom-web-apps': {
    id: 1,
    title: 'Custom Web Applications',
    subtitle: 'Tailored React solutions for your unique business needs',
    description: 'We build custom web applications that are specifically designed to solve your business challenges. Using modern React ecosystem technologies, we create scalable, maintainable, and high-performance applications that drive growth and efficiency.',
    longDescription: `Our custom web application development service focuses on creating solutions that perfectly align with your business objectives. We don't believe in one-size-fits-all approaches. Instead, we work closely with you to understand your unique requirements, user workflows, and business goals.

From initial concept to final deployment, our team of experienced React developers ensures that every aspect of your application is optimized for performance, user experience, and scalability. We follow agile methodologies and maintain transparent communication throughout the development process.`,
    icon: <Code size={32} />,
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
    features: [
      { icon: <Zap />, title: 'High Performance', description: 'Optimized for speed and efficiency' },
      { icon: <Smartphone />, title: 'Responsive Design', description: 'Flawless experience across all devices' },
      { icon: <Database />, title: 'Scalable Architecture', description: 'Grows with your business needs' },
      { icon: <Lock />, title: 'Secure by Design', description: 'Enterprise-grade security practices' },
      { icon: <Server />, title: 'Cloud Ready', description: 'Deployment on any cloud platform' },
      { icon: <Globe />, title: 'SEO Friendly', description: 'Optimized for search engines' }
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker'],
    process: [
      { step: 1, title: 'Discovery', description: 'Understanding your requirements and goals' },
      { step: 2, title: 'Planning', description: 'Creating detailed project roadmap and architecture' },
      { step: 3, title: 'Design', description: 'UI/UX design and prototyping' },
      { step: 4, title: 'Development', description: 'Agile development with regular demos' },
      { step: 5, title: 'Testing', description: 'Comprehensive QA and user testing' },
      { step: 6, title: 'Deployment', description: 'Production deployment and monitoring setup' }
    ],
    pricing: [
      { plan: 'Starter', price: '$15,000', features: ['Single Page Application', 'Basic CMS Integration', '6 Month Support', '3 Revisions'], recommended: false },
      { plan: 'Business', price: '$35,000', features: ['Full Stack Application', 'Advanced Features', '1 Year Support', 'Unlimited Revisions', 'Priority Support'], recommended: true },
      { plan: 'Enterprise', price: 'Custom', features: ['Multiple Applications', 'Custom Integrations', '24/7 Support', 'Dedicated Team', 'SLA Guarantee'], recommended: false }
    ],
    testimonials: [
      { name: 'Alex Johnson', role: 'CTO, TechCorp', content: 'Their custom web app transformed our internal processes, increasing efficiency by 40%.', rating: 5 },
      { name: 'Maria Garcia', role: 'CEO, StartupXYZ', content: 'The team delivered exactly what we needed, on time and within budget.', rating: 5 }
    ],
    faqs: [
      { question: 'How long does a custom web app take to build?', answer: 'Typically 3-6 months depending on complexity, but we deliver MVP in 6-8 weeks.' },
      { question: 'What technologies do you use?', answer: 'We primarily use React, Next.js, Node.js, and modern cloud technologies.' },
      { question: 'Do you provide ongoing maintenance?', answer: 'Yes, we offer comprehensive maintenance and support packages.' }
    ]
  },
  
  'performance-optimization': {
    id: 2,
    title: 'Performance Optimization',
    subtitle: 'Lightning-fast, SEO-friendly applications that convert',
    description: 'We optimize your existing web applications for maximum speed, better search engine rankings, and improved user experience. Our optimization strategies can significantly reduce load times and increase conversion rates.',
    longDescription: `Website performance directly impacts user experience, conversion rates, and search engine rankings. Our performance optimization service takes your existing application and transforms it into a lightning-fast, efficient platform.

We conduct comprehensive audits of your current application, identifying bottlenecks and areas for improvement. Using advanced techniques like code splitting, lazy loading, image optimization, and caching strategies, we ensure your application loads in under 3 seconds and provides a smooth user experience.`,
    icon: <Zap size={32} />,
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    features: [
      { icon: <Zap />, title: 'Speed Optimization', description: 'Load times under 3 seconds' },
      { icon: <BarChart />, title: 'SEO Improvement', description: 'Higher search engine rankings' },
      { icon: <Users />, title: 'Better UX', description: 'Reduced bounce rates' },
      { icon: <Globe />, title: 'Core Web Vitals', description: 'Perfect scores on all metrics' },
      { icon: <Smartphone />, title: 'Mobile Optimization', description: 'Excellent mobile performance' },
      { icon: <Database />, title: 'Database Optimization', description: 'Faster query responses' }
    ],
    technologies: ['Webpack', 'Lighthouse', 'Core Web Vitals', 'CDN', 'Redis', 'NGINX', 'Web Vitals', 'GTmetrix'],
    process: [
      { step: 1, title: 'Audit', description: 'Comprehensive performance analysis' },
      { step: 2, title: 'Analysis', description: 'Identifying bottlenecks and issues' },
      { step: 3, title: 'Optimization', description: 'Implementing performance improvements' },
      { step: 4, title: 'Testing', description: 'Verifying improvements' },
      { step: 5, title: 'Monitoring', description: 'Setting up ongoing monitoring' },
      { step: 6, title: 'Reporting', description: 'Detailed performance reports' }
    ],
    pricing: [
      { plan: 'Basic Audit', price: '$2,500', features: ['Performance Audit', 'Recommendations Report', 'Basic Fixes', '1 Month Monitoring'], recommended: false },
      { plan: 'Complete Optimization', price: '$8,000', features: ['Full Optimization', 'Code Improvements', '3 Months Monitoring', 'Training Session'], recommended: true },
      { plan: 'Enterprise Suite', price: '$15,000', features: ['Full Optimization', 'Ongoing Monitoring', 'Priority Support', 'Quarterly Audits'], recommended: false }
    ],
    testimonials: [
      { name: 'Robert Kim', role: 'Product Manager, EcomStore', content: 'Our conversion rate increased by 28% after their optimization work.', rating: 5 },
      { name: 'Sarah Miller', role: 'Marketing Director, BrandCo', content: 'Page load times reduced from 8s to 1.5s. Amazing results!', rating: 5 }
    ],
    faqs: [
      { question: 'How much can you improve performance?', answer: 'Typically 60-80% improvement in load times and Core Web Vitals scores.' },
      { question: 'Will optimization break my existing features?', answer: 'No, we ensure all existing functionality remains intact.' },
      { question: 'How long does optimization take?', answer: 'Usually 2-4 weeks depending on application complexity.' }
    ]
  },
  
  'maintenance-support': {
    id: 3,
    title: 'Maintenance & Support',
    subtitle: 'Ongoing updates and security monitoring for peace of mind',
    description: 'Keep your web applications running smoothly with our comprehensive maintenance and support services. We handle updates, security patches, and performance monitoring so you can focus on your business.',
    longDescription: `Building a great application is just the beginning. Ongoing maintenance and support are crucial for long-term success. Our maintenance service ensures your application remains secure, up-to-date, and performs optimally at all times.

We provide 24/7 monitoring, regular security updates, performance optimization, and immediate support for any issues that arise. With our service, you get peace of mind knowing your digital assets are in expert hands.`,
    icon: <Shield size={32} />,
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    features: [
      { icon: <Shield />, title: 'Security Updates', description: 'Regular security patches and updates' },
      { icon: <Clock />, title: '24/7 Monitoring', description: 'Round-the-clock system monitoring' },
      { icon: <Zap />, title: 'Performance Checks', description: 'Regular performance optimization' },
      { icon: <Server />, title: 'Backup Management', description: 'Automated backups and recovery' },
      { icon: <Database />, title: 'Database Maintenance', description: 'Regular database optimization' },
      { icon: <Users />, title: 'Technical Support', description: 'Expert support when you need it' }
    ],
    technologies: ['Monitoring Tools', 'Security Scanners', 'Backup Systems', 'CI/CD', 'Docker', 'Kubernetes', 'Cloud Watch'],
    process: [
      { step: 1, title: 'Assessment', description: 'Current system evaluation' },
      { step: 2, title: 'Monitoring Setup', description: 'Install monitoring tools' },
      { step: 3, title: 'Maintenance Plan', description: 'Create customized schedule' },
      { step: 4, title: 'Regular Updates', description: 'Scheduled maintenance' },
      { step: 5, title: 'Security Scans', description: 'Regular security checks' },
      { step: 6, title: 'Reporting', description: 'Monthly performance reports' }
    ],
    pricing: [
      { plan: 'Basic', price: '$500/mo', features: ['Security Updates', 'Monthly Reports', 'Email Support', 'Basic Monitoring'], recommended: false },
      { plan: 'Professional', price: '$1,200/mo', features: ['Priority Support', '24/7 Monitoring', 'Performance Optimization', 'Weekly Backups'], recommended: true },
      { plan: 'Enterprise', price: '$2,500/mo', features: ['Dedicated Engineer', 'Hourly Backups', 'SLA Guarantee', 'Custom Features'], recommended: false }
    ],
    testimonials: [
      { name: 'David Wilson', role: 'Operations Manager, LogisticsCo', content: 'Their maintenance service saved us from multiple potential outages.', rating: 5 },
      { name: 'Lisa Thompson', role: 'IT Director, Healthcare Inc', content: 'Peace of mind knowing our applications are always secure and up-to-date.', rating: 5 }
    ],
    faqs: [
      { question: 'What response time can we expect?', answer: 'Under 2 hours for critical issues, 24 hours for minor issues.' },
      { question: 'Do you provide emergency support?', answer: 'Yes, 24/7 emergency support is available on all plans.' },
      { question: 'Can we cancel anytime?', answer: 'Yes, 30-day notice for cancellation on monthly plans.' }
    ]
  },
  
  'team-augmentation': {
    id: 4,
    title: 'Team Augmentation',
    subtitle: 'Expert React developers on demand for your projects',
    description: 'Need additional React expertise for your projects? Our team augmentation service provides you with skilled developers who integrate seamlessly with your existing team and workflow.',
    longDescription: `Finding and hiring skilled React developers can be challenging and time-consuming. Our team augmentation service provides you with experienced React professionals who work as an extension of your team. Whether you need additional capacity for a specific project or specialized expertise, we have the right developers for you.

Our developers are vetted, trained, and ready to contribute from day one. They work using your tools and processes, ensuring seamless integration with your existing team.`,
    icon: <Users size={32} />,
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    features: [
      { icon: <Users />, title: 'Expert Developers', description: 'Vetted React specialists' },
      { icon: <Clock />, title: 'Flexible Engagement', description: 'Hourly, monthly, or project-based' },
      { icon: <Zap />, title: 'Quick Onboarding', description: 'Ready to work in days, not months' },
      { icon: <Smartphone />, title: 'Seamless Integration', description: 'Work with your existing team' },
      { icon: <Server />, title: 'Multiple Timezones', description: 'Coverage across time zones' },
      { icon: <Database />, title: 'No Hiring Hassle', description: 'We handle all HR overhead' }
    ],
    technologies: ['React', 'TypeScript', 'Next.js', 'GraphQL', 'Testing', 'CI/CD', 'Agile', 'Scrum'],
    process: [
      { step: 1, title: 'Requirements', description: 'Define your needs and skills required' },
      { step: 2, title: 'Matching', description: 'We match you with perfect developers' },
      { step: 3, title: 'Interview', description: 'Meet and interview candidates' },
      { step: 4, title: 'Onboarding', description: 'Smooth integration with your team' },
      { step: 5, title: 'Collaboration', description: 'Regular sync-ups and progress reports' },
      { step: 6, title: 'Scaling', description: 'Adjust team size as needed' }
    ],
    pricing: [
      { plan: 'Junior Developer', price: '$60/hr', features: ['1-3 Years Experience', 'Basic React Skills', 'Weekly Updates', '8-Hour Time Difference'], recommended: false },
      { plan: 'Senior Developer', price: '$90/hr', features: ['3-5 Years Experience', 'Advanced React Skills', 'Daily Standups', '4-Hour Time Difference'], recommended: true },
      { plan: 'Lead Developer', price: '$120/hr', features: ['5+ Years Experience', 'Architecture Skills', 'Direct Communication', 'Same Timezone'], recommended: false }
    ],
    testimonials: [
      { name: 'Michael Brown', role: 'Engineering Lead, FinTech Startup', content: 'The developers they provided were excellent and integrated perfectly with our team.', rating: 5 },
      { name: 'Jennifer Lee', role: 'CTO, Media Company', content: 'Saved us months of hiring time and got our project back on track.', rating: 5 }
    ],
    faqs: [
      { question: 'How quickly can developers start?', answer: 'Typically within 1-2 weeks of requirements finalization.' },
      { question: 'What if a developer is not a good fit?', answer: 'We offer a replacement guarantee within the first 30 days.' },
      { question: 'Do you provide project management?', answer: 'We provide technical leadership but work under your existing PM structure.' }
    ]
  },
  
  'ecommerce-solutions': {
    id: 5,
    title: 'E-commerce Solutions',
    subtitle: 'Complete online stores with secure payment integration and inventory management',
    description: 'We build robust e-commerce platforms that provide seamless shopping experiences and drive sales.',
    longDescription: `Our e-commerce solutions are designed to convert visitors into customers. We create online stores that are not only visually appealing but also optimized for performance and user experience.

We integrate secure payment gateways, inventory management systems, and customer relationship management tools to ensure your e-commerce platform runs smoothly and efficiently. From product catalog management to order fulfillment, we handle every aspect of your online store.`,
    icon: <ShoppingCart size={32} />,
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    features: [
      { icon: <ShoppingCart />, title: 'Secure Payments', description: 'Multiple payment gateway integration' },
      { icon: <Database />, title: 'Inventory Management', description: 'Real-time stock tracking' },
      { icon: <Smartphone />, title: 'Mobile Optimized', description: 'Seamless mobile shopping experience' },
      { icon: <Zap />, title: 'Fast Loading', description: 'Optimized for speed and performance' },
      { icon: <Globe />, title: 'Multi-channel', description: 'Sell across multiple platforms' },
      { icon: <Users />, title: 'Customer Management', description: 'CRM and customer support integration' }
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Stripe', 'PayPal', 'Shopify API', 'AWS'],
    process: [
      { step: 1, title: 'Requirements', description: 'Understanding your products and business model' },
      { step: 2, title: 'Design', description: 'Creating intuitive shopping experience' },
      { step: 3, title: 'Development', description: 'Building the store with all features' },
      { step: 4, title: 'Payment Integration', description: 'Setting up secure payment gateways' },
      { step: 5, title: 'Testing', description: 'Thorough testing of all functionalities' },
      { step: 6, title: 'Launch', description: 'Going live and post-launch support' }
    ],
    pricing: [
      { plan: 'Basic Store', price: '$5,999', features: ['Up to 100 products', 'Basic Design', 'Standard Payment Gateways', '6 Months Support'], recommended: false },
      { plan: 'Advanced Store', price: '$9,999', features: ['Unlimited products', 'Custom Design', 'Multiple Payment Gateways', '1 Year Support', 'Inventory Management'], recommended: true },
      { plan: 'Enterprise', price: 'Custom', features: ['Custom Features', 'Multi-vendor Support', 'Advanced Analytics', 'Priority Support', 'Custom Integrations'], recommended: false }
    ],
    testimonials: [
      { name: 'John Smith', role: 'Owner, FashionStore', content: 'Our online sales increased by 200% after launching the new store.', rating: 5 },
      { name: 'Lisa Wong', role: 'CEO, GadgetHub', content: 'The platform handles thousands of transactions smoothly. Highly recommended!', rating: 5 }
    ],
    faqs: [
      { question: 'Which payment gateways do you support?', answer: 'We support Stripe, PayPal, Square, and custom payment gateways.' },
      { question: 'Can you migrate my existing store?', answer: 'Yes, we can migrate your existing store from platforms like Shopify, WooCommerce, etc.' },
      { question: 'Do you provide inventory management?', answer: 'Yes, we build custom inventory management systems or integrate with existing ones.' }
    ]
  },

  'mobile-first-web-apps': {
    id: 6,
    title: 'Mobile-First Web Apps',
    subtitle: 'Progressive Web Apps (PWAs) that work seamlessly across all devices',
    description: 'We build mobile-first web applications that provide app-like experiences without requiring app store downloads.',
    longDescription: `Mobile devices account for over 50% of web traffic. Our mobile-first web apps are designed to provide the best possible experience on smartphones and tablets while maintaining full functionality on desktop.

We build Progressive Web Apps (PWAs) that can be installed on mobile devices, work offline, and send push notifications. This approach combines the reach of the web with the engagement of native apps.`,
    icon: <Smartphone size={32} />,
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    features: [
      { icon: <Smartphone />, title: 'PWA Capabilities', description: 'Installable on mobile devices' },
      { icon: <Zap />, title: 'Offline Functionality', description: 'Works without internet connection' },
      { icon: <Bell />, title: 'Push Notifications', description: 'Engage users with notifications' },
      { icon: <Shield />, title: 'Secure', description: 'HTTPS and modern security practices' },
      { icon: <Globe />, title: 'Cross-platform', description: 'Works on all devices and browsers' },
      { icon: <TrendingUp />, title: 'Better Engagement', description: 'Higher user retention rates' }
    ],
    technologies: ['React', 'PWA', 'Service Workers', 'Web App Manifest', 'IndexedDB', 'Push API'],
    process: [
      { step: 1, title: 'Analysis', description: 'Assessing mobile requirements' },
      { step: 2, title: 'Design', description: 'Mobile-first UI/UX design' },
      { step: 3, title: 'Development', description: 'Building PWA features' },
      { step: 4, title: 'Testing', description: 'Cross-device and offline testing' },
      { step: 5, title: 'Optimization', description: 'Performance optimization' },
      { step: 6, title: 'Deployment', description: 'Deploying with PWA features' }
    ],
    pricing: [
      { plan: 'Basic PWA', price: '$4,500', features: ['Basic PWA Features', 'Responsive Design', 'Offline Support', '6 Months Support'], recommended: false },
      { plan: 'Advanced PWA', price: '$7,500', features: ['Full PWA Features', 'Push Notifications', 'Advanced Caching', '1 Year Support', 'Performance Monitoring'], recommended: true },
      { plan: 'Enterprise PWA', price: 'Custom', features: ['Custom PWA Features', 'Multi-language Support', 'Advanced Analytics', 'Priority Support', 'Custom Integrations'], recommended: false }
    ],
    testimonials: [
      { name: 'Mark Thompson', role: 'Product Manager, RetailApp', content: 'User engagement increased by 40% after converting to a PWA.', rating: 5 },
      { name: 'Sophie Davis', role: 'CEO, ServicePlatform', content: 'Our PWA performs better than our native app in many aspects.', rating: 5 }
    ],
    faqs: [
      { question: 'What is a PWA?', answer: 'A Progressive Web App is a web application that uses modern web capabilities to deliver an app-like experience.' },
      { question: 'Can PWAs work offline?', answer: 'Yes, PWAs can work offline or with poor network connections.' },
      { question: 'Do PWAs replace native apps?', answer: 'For many use cases, yes. They provide similar functionality without app store requirements.' }
    ]
  },

  'backend-development': {
    id: 7,
    title: 'Backend Development',
    subtitle: 'Robust server-side solutions with Node.js, Express, and modern databases',
    description: 'We build scalable and secure backend systems that power your web and mobile applications.',
    longDescription: `The backend is the engine that powers your application. We build robust, scalable, and secure server-side systems using modern technologies like Node.js, Express, and various databases.

Our backend solutions include API development, database design, authentication systems, and integration with third-party services. We focus on performance, security, and maintainability.`,
    icon: <Database size={32} />,
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    features: [
      { icon: <Server />, title: 'API Development', description: 'RESTful and GraphQL APIs' },
      { icon: <Database />, title: 'Database Design', description: 'Optimized database architecture' },
      { icon: <Shield />, title: 'Security', description: 'Enterprise-grade security' },
      { icon: <Zap />, title: 'Performance', description: 'High-performance backend systems' },
      { icon: <Cloud />, title: 'Cloud Ready', description: 'Deployment on any cloud platform' },
      { icon: <Settings />, title: 'Maintenance', description: 'Easy to maintain and scale' }
    ],
    technologies: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'GraphQL', 'Redis', 'Docker', 'AWS'],
    process: [
      { step: 1, title: 'Architecture', description: 'Designing system architecture' },
      { step: 2, title: 'Database Design', description: 'Creating optimized database schema' },
      { step: 3, title: 'API Development', description: 'Building RESTful/GraphQL APIs' },
      { step: 4, title: 'Authentication', description: 'Implementing secure authentication' },
      { step: 5, title: 'Testing', description: 'Unit and integration testing' },
      { step: 6, title: 'Deployment', description: 'Deploying to production' }
    ],
    pricing: [
      { plan: 'Basic Backend', price: '$4,200', features: ['Basic API Development', 'Single Database', 'Standard Security', '6 Months Support'], recommended: false },
      { plan: 'Advanced Backend', price: '$8,500', features: ['Advanced APIs', 'Multiple Databases', 'Enhanced Security', '1 Year Support', 'Cloud Deployment'], recommended: true },
      { plan: 'Enterprise Backend', price: 'Custom', features: ['Microservices Architecture', 'Advanced Scaling', '24/7 Monitoring', 'Dedicated Support', 'Custom Features'], recommended: false }
    ],
    testimonials: [
      { name: 'Robert Kim', role: 'CTO, DataPlatform', content: 'Their backend architecture handles millions of requests daily without issues.', rating: 5 },
      { name: 'Jennifer Lee', role: 'Tech Lead, StartupXYZ', content: 'The APIs are well-documented and perform exceptionally well.', rating: 5 }
    ],
    faqs: [
      { question: 'Which databases do you use?', answer: 'We use MongoDB, PostgreSQL, MySQL, and Redis based on project requirements.' },
      { question: 'Do you build REST or GraphQL APIs?', answer: 'We build both, depending on what best suits your project needs.' },
      { question: 'How do you ensure security?', answer: 'We follow security best practices including encryption, secure authentication, and regular security audits.' }
    ]
  },

  'security-audits': {
    id: 8,
    title: 'Security Audits',
    subtitle: 'Comprehensive security analysis and protection for your web applications',
    description: 'We identify vulnerabilities and implement security measures to protect your applications from threats.',
    longDescription: `Security is crucial for any web application. Our security audit service identifies vulnerabilities in your code, infrastructure, and configuration before attackers can exploit them.

We perform comprehensive security assessments, including code reviews, penetration testing, and security scanning. We then provide detailed reports and help you fix identified issues.`,
    icon: <Shield size={32} />,
    color: '#ef4444',
    gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
    features: [
      { icon: <Shield />, title: 'Vulnerability Testing', description: 'Identifying security weaknesses' },
      { icon: <Lock />, title: 'Penetration Testing', description: 'Simulating real-world attacks' },
      { icon: <FileText />, title: 'Detailed Reports', description: 'Comprehensive security reports' },
      { icon: <Settings />, title: 'Remediation', description: 'Guidance on fixing issues' },
      { icon: <Bell />, title: 'Monitoring', description: 'Ongoing security monitoring' },
      { icon: <Users />, title: 'Training', description: 'Security awareness training' }
    ],
    technologies: ['Security Scanners', 'Penetration Testing Tools', 'Code Analysis', 'Network Scanners', 'Vulnerability Databases'],
    process: [
      { step: 1, title: 'Discovery', description: 'Understanding your application and infrastructure' },
      { step: 2, title: 'Testing', description: 'Performing security tests and scans' },
      { step: 3, title: 'Analysis', description: 'Analyzing test results and identifying issues' },
      { step: 4, title: 'Reporting', description: 'Creating detailed security report' },
      { step: 5, title: 'Remediation', description: 'Helping fix identified issues' },
      { step: 6, title: 'Follow-up', description: 'Verifying fixes and retesting' }
    ],
    pricing: [
      { plan: 'Basic Audit', price: '$1,500', features: ['Basic Security Scan', 'Vulnerability Report', 'Initial Consultation', '1 Month Support'], recommended: false },
      { plan: 'Comprehensive Audit', price: '$3,500', features: ['Full Security Audit', 'Penetration Testing', 'Detailed Remediation Plan', '3 Months Support'], recommended: true },
      { plan: 'Enterprise Security', price: 'Custom', features: ['Continuous Monitoring', 'Regular Audits', 'Priority Support', 'Security Training', 'Custom Solutions'], recommended: false }
    ],
    testimonials: [
      { name: 'David Wilson', role: 'Security Officer, FinanceCorp', content: 'Their audit identified critical vulnerabilities we had missed for months.', rating: 5 },
      { name: 'Sarah Miller', role: 'IT Director, HealthCare Inc', content: 'The security improvements helped us achieve compliance with industry standards.', rating: 5 }
    ],
    faqs: [
      { question: 'How long does a security audit take?', answer: 'Typically 1-3 weeks depending on the complexity of your application.' },
      { question: 'Will the audit disrupt our services?', answer: 'No, we perform audits in a non-disruptive manner.' },
      { question: 'Do you fix the vulnerabilities you find?', answer: 'We identify vulnerabilities and provide guidance, and can also help fix them if needed.' }
    ]
  }
};

const ServiceDetail = () => {
  const { serviceSlug } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [relatedServices, setRelatedServices] = useState([]);
  const [relatedProjects, setRelatedProjects] = useState([]);

  // Sample related projects
  const allProjects = [
    { id: 1, title: 'E-commerce Platform', service: 'custom-web-apps', slug: 'ecommerce-platform' },
    { id: 2, title: 'SaaS Dashboard', service: 'custom-web-apps', slug: 'saas-dashboard' },
    { id: 3, title: 'Real Estate Portal', service: 'custom-web-apps', slug: 'real-estate-portal' },
    { id: 4, title: 'Hotel Booking System', service: 'performance-optimization', slug: 'hotel-booking' },
    { id: 5, title: 'News Portal', service: 'performance-optimization', slug: 'news-portal' },
    { id: 6, title: 'Banking App', service: 'maintenance-support', slug: 'banking-app' },
    { id: 7, title: 'Healthcare Platform', service: 'team-augmentation', slug: 'healthcare-platform' },
  ];

  useEffect(() => {
    // Find the current service - Now it will find ALL services
    const currentService = servicesData[serviceSlug];
    setService(currentService);

    // Find related services (excluding current)
    const otherServices = Object.keys(servicesData)
      .filter(slug => slug !== serviceSlug)
      .map(slug => servicesData[slug])
      .slice(0, 3);
    setRelatedServices(otherServices);

    // Find related projects
    const related = allProjects.filter(project => project.service === serviceSlug);
    setRelatedProjects(related);
  }, [serviceSlug]);

  const handleContact = () => {
    navigate('/contact', { 
      state: { 
        service: service?.title,
        message: `I'm interested in learning more about ${service?.title}` 
      } 
    });
  };

  const handleBack = () => {
    navigate(-1);
  };

  if (!service) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Loading service details...</p>
      </div>
    );
  }

  return (
    <div className={styles.serviceDetail}>
      {/* Hero Section */}
      <section 
        className={styles.hero}
        style={{ background: service.gradient }}
      >
        <div className={styles.heroContent}>
          <button className={styles.backButton} onClick={handleBack}>
            <ArrowLeft size={20} />
            Back to Services
          </button>
          
          <div className={styles.serviceHeader}>
            <div className={styles.serviceIconLarge}>
              {service.icon}
            </div>
            <h1 className={styles.serviceTitle}>{service.title}</h1>
            <p className={styles.serviceSubtitle}>{service.subtitle}</p>
            <p className={styles.serviceDescription}>{service.description}</p>
            
            <div className={styles.heroActions}>
              <button className={styles.ctaButton} onClick={handleContact}>
                Get Started Today
                <ChevronRight size={20} />
              </button>
              <button className={styles.secondaryCtaButton} onClick={() => navigate('/contact?type=consultation')}>
                <Calendar size={20} />
                Book Consultation
              </button>
            </div>
          </div>
        </div>
        
        <div className={styles.heroStats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>98%</span>
            <span className={styles.statLabel}>Client Satisfaction</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>50+</span>
            <span className={styles.statLabel}>Projects Delivered</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>24/7</span>
            <span className={styles.statLabel}>Support Available</span>
          </div>
        </div>
      </section>

      {/* Detailed Description */}
      <section className={styles.detailedDescription}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>About This Service</h2>
          <div className={styles.descriptionContent}>
            <p className={styles.longDescription}>{service.longDescription}</p>
            
            <div className={styles.technologies}>
              <h3>Technologies We Use</h3>
              <div className={styles.techTags}>
                {service.technologies.map((tech, index) => (
                  <span key={index} className={styles.techTag}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={styles.features}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Key Features</h2>
          <p className={styles.sectionSubtitle}>What makes our {service.title} service stand out</p>
          
          <div className={styles.featuresGrid}>
            {service.features.map((feature, index) => (
              <div key={index} className={styles.featureCard}>
                <div className={styles.featureIcon} style={{ color: service.color }}>
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className={styles.process}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Process</h2>
          <p className={styles.sectionSubtitle}>How we deliver {service.title} services</p>
          
          <div className={styles.processSteps}>
            {service.process.map((step, index) => (
              <div key={index} className={styles.processStep}>
                <div className={styles.stepNumber} style={{ background: service.gradient }}>
                  {step.step}
                </div>
                <div className={styles.stepContent}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                {index < service.process.length - 1 && (
                  <div className={styles.stepConnector}></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className={styles.pricing}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Pricing Plans</h2>
          <p className={styles.sectionSubtitle}>Choose the plan that fits your needs</p>
          
          <div className={styles.pricingGrid}>
            {service.pricing.map((plan, index) => (
              <div 
                key={index} 
                className={`${styles.pricingCard} ${plan.recommended ? styles.recommended : ''}`}
              >
                {plan.recommended && (
                  <div className={styles.recommendedBadge}>Most Popular</div>
                )}
                <h3>{plan.plan}</h3>
                <div className={styles.price}>
                  {plan.price}
                  {plan.price !== 'Custom' && <span>/project</span>}
                </div>
                <ul className={styles.featureList}>
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>
                      <CheckCircle size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  className={styles.pricingButton}
                  onClick={handleContact}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
          
          <div className={styles.customPlan}>
            <h3>Need a Custom Solution?</h3>
            <p>Contact us for a personalized quote tailored to your specific requirements.</p>
            <button 
              className={styles.customButton}
              onClick={() => navigate('/contact?type=custom-quote')}
            >
              Request Custom Quote
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {service.testimonials && service.testimonials.length > 0 && (
        <section className={styles.testimonials}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Client Testimonials</h2>
            <p className={styles.sectionSubtitle}>What our clients say about our {service.title} service</p>
            
            <div className={styles.testimonialsGrid}>
              {service.testimonials.map((testimonial, index) => (
                <div key={index} className={styles.testimonialCard}>
                  <div className={styles.quote}>"</div>
                  <p>{testimonial.content}</p>
                  <div className={styles.clientInfo}>
                    <div>
                      <strong>{testimonial.name}</strong>
                      <span>{testimonial.role}</span>
                    </div>
                    <div className={styles.rating}>
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} fill="#fbbf24" color="#fbbf24" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className={styles.faq}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          
          <div className={styles.faqGrid}>
            {service.faqs.map((faq, index) => (
              <div key={index} className={styles.faqItem}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
          
          <div className={styles.moreQuestions}>
            <p>Have more questions?</p>
            <button 
              className={styles.questionButton}
              onClick={() => navigate('/contact?type=question')}
            >
              Ask a Question
            </button>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className={styles.relatedProjects}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Related Projects</h2>
            <p className={styles.sectionSubtitle}>See our work in {service.title}</p>
            
            <div className={styles.projectsGrid}>
              {relatedProjects.map(project => (
                <div 
                  key={project.id} 
                  className={styles.projectCard}
                  onClick={() => navigate(`/portfolio/${project.slug}`)}
                >
                  <h3>{project.title}</h3>
                  <button className={styles.viewProjectButton}>
                    View Project
                    <ChevronRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      <section className={styles.relatedServices}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Other Services</h2>
          <p className={styles.sectionSubtitle}>Explore our other React development services</p>
          
          <div className={styles.servicesGrid}>
            {relatedServices.map(relatedService => (
              <div 
                key={relatedService.id} 
                className={styles.serviceCard}
                onClick={() => navigate(`/services/${Object.keys(servicesData).find(key => servicesData[key].id === relatedService.id)}`)}
              >
                <div className={styles.serviceIcon} style={{ color: relatedService.color }}>
                  {relatedService.icon}
                </div>
                <h3>{relatedService.title}</h3>
                <p>{relatedService.description}</p>
                <button className={styles.serviceLink}>
                  Learn More
                  <ChevronRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className={styles.finalCta}>
        <div className={styles.container}>
          <h2>Ready to Get Started?</h2>
          <p>Let's discuss how our {service.title} service can help achieve your business goals.</p>
          
          <div className={styles.ctaButtons}>
            <button className={styles.primaryCtaButton} onClick={handleContact}>
              Start Your Project
            </button>
            <button 
              className={styles.secondaryCtaButton}
              onClick={() => navigate('/contact?type=consultation')}
            >
              Schedule Free Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;