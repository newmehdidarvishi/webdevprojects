import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Blog.module.css';
import { 
  FaSearch,
  FaFilter,
  FaCalendarAlt,
  FaUser,
  FaClock,
  FaTag,
  FaChevronRight,
  FaBookOpen,
  FaChartLine,
  FaCode,
  FaStar,
  FaComment,
  FaShareAlt,
  FaBookmark,
  FaEye,
  FaThumbsUp,
  FaArrowRight,
  FaBars,
  FaTimes,
  FaChevronDown,
  FaTimesCircle,
  FaHeart,
  FaPrint,
  FaCopy,
  FaExternalLinkAlt
} from 'react-icons/fa';

const Blog = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [sortBy, setSortBy] = useState('latest');
  const [selectedPost, setSelectedPost] = useState(null);
  const [isReading, setIsReading] = useState(false);
  const [savedPosts, setSavedPosts] = useState([]);
  const [likedPosts, setLikedPosts] = useState([]);
  const [showMorePosts, setShowMorePosts] = useState(false);
  const [visiblePosts, setVisiblePosts] = useState(4);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const searchInputRef = useRef(null);

  // Data arrays with CORRECTED IMAGE PATHS
  const featuredPosts = [
    {
      id: 1,
      title: 'Mastering React Performance Optimization in 2024',
      excerpt: 'Advanced techniques to improve your React application performance and reduce bundle size by up to 60%.',
      author: 'Alex Johnson',
      date: 'Mar 15, 2024',
      readTime: '12 min read',
      category: 'performance',
      tags: ['React', 'Performance', 'Optimization'],
      image: '/images/Mastering React Performance Optimization in 2024.webp', // FIXED PATH
      views: '2.5K',
      likes: '245',
      featured: true
    },
    {
      id: 2,
      title: 'Building Scalable Next.js Applications: A Complete Guide',
      excerpt: 'Learn how to architect and scale Next.js applications for enterprise-level projects with best practices.',
      author: 'Sarah Chen',
      date: 'Mar 10, 2024',
      readTime: '15 min read',
      category: 'nextjs',
      tags: ['Next.js', 'Architecture', 'Enterprise'],
      image: '/images/Building Scalable Next.js Applications.webp', // FIXED PATH
      views: '1.8K',
      likes: '189',
      featured: true
    }
  ];

  const blogPosts = [
    {
      id: 3,
      title: 'React Server Components: A Game Changer for Web Development',
      excerpt: 'Deep dive into React Server Components and how they revolutionize server-side rendering.',
      author: 'Michael Rodriguez',
      date: 'Mar 5, 2024',
      readTime: '8 min read',
      category: 'react',
      tags: ['React', 'Server Components', 'SSR'],
      image: '/images/React Server Components.webp', // FIXED PATH
      views: '3.2K',
      likes: '312'
    },
    {
      id: 4,
      title: 'Top 10 Web Development Trends for 2024',
      excerpt: 'Stay ahead of the curve with these emerging trends in web development and React ecosystem.',
      author: 'Emma Wilson',
      date: 'Feb 28, 2024',
      readTime: '10 min read',
      category: 'industry',
      tags: ['Trends', '2024', 'Web Dev'],
      image: '/images/web development trends.jpg', // FIXED PATH
      views: '4.1K',
      likes: '420'
    },
    {
      id: 5,
      title: 'TypeScript with React: Advanced Patterns You Should Know',
      excerpt: 'Advanced TypeScript patterns and techniques for building robust React applications.',
      author: 'David Kim',
      date: 'Feb 20, 2024',
      readTime: '14 min read',
      category: 'best-practices',
      tags: ['TypeScript', 'React', 'Patterns'],
      image: '/images/typescript+react.jpg', // FIXED PATH
      views: '2.9K',
      likes: '278'
    },
    {
      id: 6,
      title: 'E-commerce Performance: How We Achieved 95+ Lighthouse Score',
      excerpt: 'Case study on optimizing a large e-commerce platform built with Next.js and React.',
      author: 'Lisa Morgan',
      date: 'Feb 15, 2024',
      readTime: '18 min read',
      category: 'case-studies',
      tags: ['Case Study', 'E-commerce', 'Performance'],
      image: '/images/E-commerce Performance.png', // FIXED PATH
      views: '5.3K',
      likes: '543'
    },
    {
      id: 7,
      title: 'Building Accessible React Components: A Complete Guide',
      excerpt: 'Learn how to create fully accessible React components that work for everyone.',
      author: 'Alex Johnson',
      date: 'Feb 10, 2024',
      readTime: '11 min read',
      category: 'best-practices',
      tags: ['Accessibility', 'React', 'Components'],
      image: '/images/building accessible web applications.png', // FIXED PATH
      views: '2.1K',
      likes: '198'
    },
    {
      id: 8,
      title: 'State Management in 2024: Redux vs Context vs Zustand',
      excerpt: 'Comprehensive comparison of state management solutions for modern React applications.',
      author: 'Sarah Chen',
      date: 'Feb 5, 2024',
      readTime: '16 min read',
      category: 'react',
      tags: ['State Management', 'Redux', 'Zustand'],
      image: '/images/State Management in 2024.jpg', // FIXED PATH
      views: '3.8K',
      likes: '376'
    },
    {
      id: 9,
      title: 'Serverless Functions with Next.js: Best Practices',
      excerpt: 'How to effectively use serverless functions in Next.js applications with real-world examples.',
      author: 'Michael Rodriguez',
      date: 'Jan 28, 2024',
      readTime: '9 min read',
      category: 'nextjs',
      tags: ['Serverless', 'Next.js', 'API Routes'],
      image: '/images/Serverless Functions with Next.js.png', // FIXED PATH
      views: '2.7K',
      likes: '254'
    },
    {
      id: 10,
      title: 'React Animation Libraries: Choosing the Right One',
      excerpt: 'Comparison of popular React animation libraries and when to use each.',
      author: 'Emma Wilson',
      date: 'Jan 20, 2024',
      readTime: '7 min read',
      category: 'tutorials',
      tags: ['Animation', 'Libraries', 'UI/UX'],
      image: '/images/React Animation Libraries.jpg', // FIXED PATH
      views: '1.9K',
      likes: '187'
    }
  ];

  // Additional posts for "Load More" functionality
  const additionalPosts = [
    {
      id: 11,
      title: 'GraphQL vs REST: Choosing the Right API for Your Next Project',
      excerpt: 'A comprehensive comparison between GraphQL and REST APIs for modern web applications.',
      author: 'David Kim',
      date: 'Jan 15, 2024',
      readTime: '13 min read',
      category: 'tutorials',
      tags: ['GraphQL', 'REST', 'API'],
      image: '/images/GraphQL vs Rest.webp', // FIXED PATH
      views: '2.3K',
      likes: '210'
    },
    {
      id: 12,
      title: 'Web Security Best Practices Every Developer Should Know',
      excerpt: 'Essential security practices to protect your web applications from common vulnerabilities.',
      author: 'Lisa Morgan',
      date: 'Jan 10, 2024',
      readTime: '10 min read',
      category: 'best-practices',
      tags: ['Security', 'Web Development', 'Best Practices'],
      image: '/images/Web Security Best Practices Every Developer Should Know.jpg', // FIXED PATH
      views: '3.1K',
      likes: '298'
    },
    {
      id: 13,
      title: 'Mobile-First Design: Principles and Implementation',
      excerpt: 'How to adopt a mobile-first approach in your web development workflow.',
      author: 'Alex Johnson',
      date: 'Jan 5, 2024',
      readTime: '9 min read',
      category: 'tutorials',
      tags: ['Mobile', 'Design', 'Responsive'],
      image: '/images/Mobile-First Design.png', // FIXED PATH
      views: '2.7K',
      likes: '245'
    },
    {
      id: 14,
      title: 'CI/CD Pipeline Setup for React Applications',
      excerpt: 'Step-by-step guide to setting up Continuous Integration and Deployment for React apps.',
      author: 'Sarah Chen',
      date: 'Dec 28, 2023',
      readTime: '14 min read',
      category: 'tutorials',
      tags: ['CI/CD', 'DevOps', 'React'],
      image: '/images/CICD Pipeline Setup for React Applications.png', // FIXED PATH
      views: '2.9K',
      likes: '267'
    }
  ];

  // Combine all posts
  const allPosts = [...featuredPosts, ...blogPosts];
  const allPostsWithLoadMore = [...featuredPosts, ...blogPosts, ...additionalPosts];

  // Enhanced search function
  const performSearch = (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const lowercaseQuery = query.toLowerCase().trim();
    
    const results = allPostsWithLoadMore.filter(post => {
      const inTitle = post.title.toLowerCase().includes(lowercaseQuery);
      const inExcerpt = post.excerpt.toLowerCase().includes(lowercaseQuery);
      const inAuthor = post.author.toLowerCase().includes(lowercaseQuery);
      const inCategory = post.category.toLowerCase().includes(lowercaseQuery);
      const inTags = post.tags && post.tags.some(tag => 
        tag.toLowerCase().includes(lowercaseQuery)
      );
      
      return inTitle || inExcerpt || inAuthor || inCategory || inTags;
    });

    setSearchResults(results);
    
    // Auto-scroll to search results
    setTimeout(() => {
      const resultsElement = document.querySelector(`.${styles.searchResults}`);
      if (resultsElement) {
        resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  // Debounced search function
  useEffect(() => {
    const timer = setTimeout(() => {
      performSearch(searchQuery);
    }, 300); // 300ms debounce

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Handle Enter key in search
  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      performSearch(searchQuery);
      if (window.innerWidth < 768) {
        setShowMobileMenu(false);
      }
    }
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setIsSearching(false);
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  // Focus search input when mobile menu opens
  useEffect(() => {
    if (showMobileMenu && searchInputRef.current && window.innerWidth < 768) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  }, [showMobileMenu]);

  // Calculate counts for each category
  const calculateCategoryCounts = () => {
    const counts = {
      'all': allPostsWithLoadMore.length,
      'react': allPostsWithLoadMore.filter(post => post.category === 'react').length,
      'nextjs': allPostsWithLoadMore.filter(post => post.category === 'nextjs').length,
      'performance': allPostsWithLoadMore.filter(post => post.category === 'performance').length,
      'best-practices': allPostsWithLoadMore.filter(post => post.category === 'best-practices').length,
      'tutorials': allPostsWithLoadMore.filter(post => post.category === 'tutorials').length,
      'industry': allPostsWithLoadMore.filter(post => post.category === 'industry').length,
      'case-studies': allPostsWithLoadMore.filter(post => post.category === 'case-studies').length
    };
    
    return counts;
  };

  const categoryCounts = calculateCategoryCounts();

  // Categories with accurate counts
  const categories = [
    { id: 'all', name: 'All Articles', count: categoryCounts.all },
    { id: 'react', name: 'React.js', count: categoryCounts.react },
    { id: 'nextjs', name: 'Next.js', count: categoryCounts.nextjs },
    { id: 'performance', name: 'Performance', count: categoryCounts.performance },
    { id: 'best-practices', name: 'Best Practices', count: categoryCounts['best-practices'] },
    { id: 'tutorials', name: 'Tutorials', count: categoryCounts.tutorials },
    { id: 'industry', name: 'Industry Trends', count: categoryCounts.industry },
    { id: 'case-studies', name: 'Case Studies', count: categoryCounts['case-studies'] }
  ];

  const popularTags = [
    'React', 'Next.js', 'TypeScript', 'Performance', 'Web Development',
    'Best Practices', 'Tutorial', 'Case Study', 'Frontend', 'Backend'
  ];

  // Author data with CORRECTED IMAGE PATHS
  const authors = [
    {
      name: 'Alex Johnson',
      role: 'Lead Developer',
      articles: allPostsWithLoadMore.filter(post => post.author === 'Alex Johnson').length,
      image: '/images/alex johnson.jpg', // FIXED PATH
    },
    {
      name: 'Sarah Chen',
      role: 'Frontend Architect',
      articles: allPostsWithLoadMore.filter(post => post.author === 'Sarah Chen').length,
      image: '/images/sarah chen.jpg', // FIXED PATH
    },
    {
      name: 'Michael Rodriguez',
      role: 'Senior Engineer',
      articles: allPostsWithLoadMore.filter(post => post.author === 'Michael Rodriguez').length,
      image: '/images/marcus rodriguez.jpg', // FIXED PATH
    },
    {
      name: 'Emma Wilson',
      role: 'Technical Writer',
      articles: allPostsWithLoadMore.filter(post => post.author === 'Emma Wilson').length,
      image: '/images/emma wilson.jpg', // FIXED PATH
    }
  ];

  // Add detailed content for each post
  const getPostContent = (postId) => {
    const content = {
      1: {
        fullContent: `
          <h1>Mastering React Performance Optimization in 2024</h1>
          <p>Performance optimization is crucial for delivering exceptional user experiences. In this comprehensive guide, we'll explore advanced techniques to significantly improve your React application's performance.</p>
          <h2>Code Splitting</h2>
          <p>Implementing code splitting can reduce your initial bundle size by up to 60%. Use React.lazy() and Suspense for component-level splitting:</p>
          <pre><code>import React, { Suspense, lazy } from 'react';
const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HeavyComponent />
    </Suspense>
  );
}</code></pre>
          <h2>Memoization Techniques</h2>
          <p>Proper use of React.memo, useMemo, and useCallback can prevent unnecessary re-renders.</p>
        `
      },
      2: {
        fullContent: `
          <h1>Building Scalable Next.js Applications: A Complete Guide</h1>
          <p>Next.js has become the go-to framework for building production-ready React applications. Let's explore best practices for creating scalable applications.</p>
          <h2>Architecture Patterns</h2>
          <p>Adopt a modular architecture with clear separation of concerns. Organize your codebase by features rather than file types.</p>
        `
      },
      3: {
        fullContent: `<h1>React Server Components: A Game Changer for Web Development</h1><p>React Server Components represent a fundamental shift in how we build React applications.</p>`
      },
      4: {
        fullContent: `<h1>Top 10 Web Development Trends for 2024</h1><p>Stay ahead with the latest trends shaping web development in 2024...</p>`
      },
      5: {
        fullContent: `<h1>TypeScript with React: Advanced Patterns</h1><p>Learn advanced TypeScript patterns for robust React applications...</p>`
      },
      6: {
        fullContent: `<h1>E-commerce Performance Case Study</h1><p>How we achieved 95+ Lighthouse score for a large e-commerce platform...</p>`
      },
      7: {
        fullContent: `<h1>Building Accessible React Components</h1><p>A complete guide to creating fully accessible React components...</p>`
      },
      8: {
        fullContent: `<h1>State Management in 2024</h1><p>Comparing Redux, Context, and Zustand for modern React apps...</p>`
      },
      9: {
        fullContent: `<h1>Serverless Functions with Next.js</h1><p>Best practices for using serverless functions in Next.js...</p>`
      },
      10: {
        fullContent: `<h1>React Animation Libraries</h1><p>Choosing the right animation library for your React project...</p>`
      }
    };
    
    return content[postId] || { fullContent: `<p>Full content for this article is coming soon...</p>` };
  };

  // Filter and sort logic
  const allPostsForFiltering = showMorePosts ? allPostsWithLoadMore : allPosts;
  
  const filteredPosts = allPostsForFiltering.filter(post => {
    // Filter out featured posts from regular list if they're already shown in featured section
    const isRegularPost = !post.featured;
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    const matchesSearch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (post.tags && post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())));
    return isRegularPost && matchesCategory && matchesSearch;
  });

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (sortBy === 'latest') {
      return new Date(b.date) - new Date(a.date);
    } else if (sortBy === 'popular') {
      return parseInt(b.views.replace('K', '000')) - parseInt(a.views.replace('K', '000'));
    } else if (sortBy === 'likes') {
      return parseInt(b.likes) - parseInt(a.likes);
    }
    return 0;
  });

  // Handle Save Post
  const handleSavePost = (postId) => {
    setSavedPosts(prev => {
      if (prev.includes(postId)) {
        return prev.filter(id => id !== postId);
      } else {
        return [...prev, postId];
      }
    });
  };

  // Handle Like Post
  const handleLikePost = (postId) => {
    setLikedPosts(prev => {
      if (prev.includes(postId)) {
        return prev.filter(id => id !== postId);
      } else {
        return [...prev, postId];
      }
    });
  };

  // Handle Share Post
  const handleSharePost = (post) => {
    const shareData = {
      title: post.title,
      text: post.excerpt,
      url: window.location.href + `?post=${post.id}`
    };
    
    if (navigator.share) {
      navigator.share(shareData).catch(console.error);
    } else {
      navigator.clipboard.writeText(shareData.url)
        .then(() => alert('Link copied to clipboard!'))
        .catch(err => console.error('Failed to copy link:', err));
    }
  };

  // Handle Print Article
  const handlePrintArticle = () => {
    window.print();
  };

  // Handle Copy Link
  const handleCopyLink = () => {
    const url = window.location.href + `?post=${selectedPost?.id}`;
    navigator.clipboard.writeText(url)
      .then(() => alert('Link copied to clipboard!'))
      .catch(err => console.error('Failed to copy link:', err));
  };

  // Handle Load More
  const handleLoadMore = () => {
    setShowMorePosts(true);
    setVisiblePosts(prev => Math.min(prev + 4, sortedPosts.length));
  };

  // Handle Author Click
  const handleAuthorClick = (authorName) => {
    setSearchQuery(authorName);
    setShowMobileMenu(false);
  };

  // Handle CTA Button Click
  const handleCTAButton = (action) => {
    if (action === 'write') {
      navigate('/contact');
    } else if (action === 'guidelines') {
      navigate('/terms');
    }
  };

  const handleReadPost = (post) => {
    setSelectedPost({
      ...post,
      ...getPostContent(post.id)
    });
    setIsReading(true);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseReading = () => {
    setIsReading(false);
    setSelectedPost(null);
    document.body.style.overflow = 'auto';
  };

  // Close modal on ESC key
  useEffect(() => {
    const handleEscKey = (e) => {
      if (e.key === 'Escape') {
        handleCloseReading();
      }
    };

    if (isReading) {
      document.addEventListener('keydown', handleEscKey);
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey);
    };
  }, [isReading]);

  const newsletterSubscribe = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to our newsletter!');
  };

  // Display only visible posts
  const displayPosts = sortedPosts.slice(0, visiblePosts);

  return (
    <div className={styles.blogPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Web Development <span className={styles.highlight}>Insights</span> & Tutorials
          </h1>
          <p className={styles.heroSubtitle}>
            Expert articles, tutorials, and case studies about React.js, Next.js, 
            performance optimization, and modern web development practices.
          </p>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <FaBookOpen className={styles.statIcon} />
              <div>
                <span className={styles.statNumber}>{allPostsWithLoadMore.length}</span>
                <span className={styles.statLabel}>Articles</span>
              </div>
            </div>
            <div className={styles.stat}>
              <FaComment className={styles.statIcon} />
              <div>
                <span className={styles.statNumber}>2K+</span>
                <span className={styles.statLabel}>Comments</span>
              </div>
            </div>
            <div className={styles.stat}>
              <FaEye className={styles.statIcon} />
              <div>
                <span className={styles.statNumber}>50K+</span>
                <span className={styles.statLabel}>Monthly Views</span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.heroImage}>
          <div className={styles.floatingElement}>
            <FaCode className={styles.floatingIcon} />
            <span>React</span>
          </div>
          <div className={styles.floatingElement}>
            <FaStar className={styles.floatingIcon} />
            <span>Next.js</span>
          </div>
        </div>
      </section>

      {/* Mobile Menu Button */}
      <button 
        className={styles.mobileMenuButton}
        onClick={() => setShowMobileMenu(!showMobileMenu)}
      >
        {showMobileMenu ? <FaTimes size={24} /> : <FaBars size={24} />}
        Filters
      </button>

      <div className={styles.mainLayout}>
        {/* Sidebar */}
        <aside className={`${styles.sidebar} ${showMobileMenu ? styles.mobileActive : ''}`}>
          <div className={`${styles.sidebarContent} ${showMobileMenu ? styles.sidebarContentMobile : ''}`}>
            {/* Search Section - Now properly positioned */}
            <div className={styles.searchSection}>
              <div className={styles.searchBox}>
                <FaSearch className={styles.searchIcon} />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search articles, authors, tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearchKeyDown}
                  className={styles.searchInput}
                />
                {searchQuery && (
                  <button 
                    className={styles.clearSearchButton}
                    onClick={clearSearch}
                    title="Clear search"
                  >
                    <FaTimes size={16} />
                  </button>
                )}
              </div>
              
              {/* Search Results Preview */}
              {isSearching && searchResults.length > 0 && (
                <div className={styles.searchResultsPreview}>
                  <div className={styles.searchResultsHeader}>
                    <FaSearch size={14} />
                    <span>{searchResults.length} results for "{searchQuery}"</span>
                  </div>
                  <div className={styles.searchResultsList}>
                    {searchResults.slice(0, 3).map(post => (
                      <div 
                        key={post.id} 
                        className={styles.searchResultItem}
                        onClick={() => {
                          handleReadPost(post);
                          setShowMobileMenu(false);
                        }}
                      >
                        <div className={styles.searchResultContent}>
                          <h4>{post.title}</h4>
                          <p>{post.excerpt.substring(0, 60)}...</p>
                          <div className={styles.searchResultMeta}>
                            <span className={styles.searchResultCategory}>{post.category}</span>
                            <span className={styles.searchResultAuthor}>By {post.author}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                    {searchResults.length > 3 && (
                      <div className={styles.searchResultMore}>
                        View all {searchResults.length} results
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Categories */}
            <div className={styles.categoriesSection}>
              <h3>Categories</h3>
              <ul className={styles.categoriesList}>
                {categories.map(category => (
                  <li key={category.id}>
                    <button
                      className={`${styles.categoryButton} ${activeCategory === category.id ? styles.active : ''}`}
                      onClick={() => setActiveCategory(category.id)}
                    >
                      <span className={styles.categoryName}>{category.name}</span>
                      <span className={styles.categoryCount}>{category.count}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sort Options */}
            <div className={styles.sortSection}>
              <h3>Sort By</h3>
              <div className={styles.sortOptions}>
                {['latest', 'popular', 'likes'].map(option => (
                  <button
                    key={option}
                    className={`${styles.sortButton} ${sortBy === option ? styles.active : ''}`}
                    onClick={() => setSortBy(option)}
                  >
                    {option.charAt(0).toUpperCase() + option.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Popular Tags */}
            <div className={styles.tagsSection}>
              <h3>Popular Tags</h3>
              <div className={styles.tagsList}>
                {popularTags.map(tag => (
                  <button
                    key={tag}
                    className={styles.tagButton}
                    onClick={() => {
                      setSearchQuery(tag);
                      setShowMobileMenu(false);
                    }}
                  >
                    <FaTag size={14} />
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className={styles.newsletterSection}>
              <h3>Stay Updated</h3>
              <p>Get the latest articles and tutorials delivered to your inbox.</p>
              <form onSubmit={newsletterSubscribe} className={styles.newsletterForm}>
                <input
                  type="email"
                  placeholder="Your email address"
                  required
                  className={styles.newsletterInput}
                />
                <button type="submit" className={styles.newsletterButton}>
                  Subscribe
                </button>
              </form>
            </div>

            {/* Authors */}
            <div className={styles.authorsSection}>
              <h3>Our Authors</h3>
              <div className={styles.authorsList}>
                {authors.map(author => (
                  <div 
                    key={author.name} 
                    className={styles.authorCard}
                    onClick={() => handleAuthorClick(author.name)}
                    style={{ cursor: 'pointer' }}
                  >
                    <img src={author.image} alt={author.name} className={styles.authorImage} />
                    <div className={styles.authorInfo}>
                      <h4>{author.name}</h4>
                      <span className={styles.authorRole}>{author.role}</span>
                      <span className={styles.authorArticles}>{author.articles} articles</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className={styles.mainContent}>
          {/* Search Results Section */}
          {searchResults.length > 0 && (
            <section className={styles.searchResults}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>
                  <FaSearch className={styles.sectionIcon} />
                  Search Results for "{searchQuery}"
                  <span className={styles.postsCount}>{searchResults.length} articles</span>
                </h2>
                <button 
                  className={styles.clearResultsButton}
                  onClick={clearSearch}
                >
                  Clear Search
                </button>
              </div>
              <div className={styles.postsGrid}>
                {searchResults.map(post => (
                  <article key={post.id} className={styles.postCard}>
                    <div className={styles.postImage}>
                      <img src={post.image} alt={post.title} />
                      <div className={styles.categoryBadge}>{post.category}</div>
                    </div>
                    <div className={styles.postContent}>
                      <div className={styles.postMeta}>
                        <span className={styles.postDate}>
                          <FaCalendarAlt size={12} />
                          {post.date}
                        </span>
                        <span className={styles.readTime}>
                          <FaClock size={12} />
                          {post.readTime}
                        </span>
                      </div>
                      <h3>{post.title}</h3>
                      <p>{post.excerpt}</p>
                      <div className={styles.tagsList}>
                        {post.tags.map(tag => (
                          <span key={tag} className={styles.tag}>
                            <FaTag size={12} />
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className={styles.postFooter}>
                        <div className={styles.authorInfo}>
                          <FaUser size={14} />
                          <span>{post.author}</span>
                        </div>
                        <div className={styles.postActions}>
                          <button 
                            className={styles.readMoreButton}
                            onClick={() => handleReadPost(post)}
                          >
                            Read <FaChevronRight size={16} />
                          </button>
                          <div className={styles.stats}>
                            <button 
                              className={styles.iconButtonSmall}
                              onClick={() => handleLikePost(post.id)}
                              style={{ color: likedPosts.includes(post.id) ? '#ef4444' : 'inherit' }}
                            >
                              <FaThumbsUp size={12} fill={likedPosts.includes(post.id) ? '#ef4444' : 'none'} />
                              {post.likes}
                            </button>
                            <button 
                              className={styles.iconButtonSmall}
                              onClick={() => handleSavePost(post.id)}
                              style={{ color: savedPosts.includes(post.id) ? '#3b82f6' : 'inherit' }}
                            >
                              <FaBookmark size={12} fill={savedPosts.includes(post.id) ? '#3b82f6' : 'none'} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Featured Posts - Only show if no search or search has results */}
          {(!searchQuery || searchResults.length === 0) && (
            <section className={styles.featuredSection}>
              <h2 className={styles.sectionTitle}>
                <FaChartLine className={styles.sectionIcon} />
                Featured Articles
              </h2>
              <div className={styles.featuredGrid}>
                {featuredPosts.map(post => (
                  <article key={post.id} className={styles.featuredCard}>
                    <div className={styles.featuredImage}>
                      <img src={post.image} alt={post.title} />
                      <div className={styles.featuredBadge}>Featured</div>
                    </div>
                    <div className={styles.featuredContent}>
                      <div className={styles.postMeta}>
                        <span className={styles.postCategory}>{post.category}</span>
                        <span className={styles.postDate}>
                          <FaCalendarAlt size={14} />
                          {post.date}
                        </span>
                        <span className={styles.readTime}>
                          <FaClock size={14} />
                          {post.readTime}
                        </span>
                      </div>
                      <h3>{post.title}</h3>
                      <p>{post.excerpt}</p>
                      <div className={styles.postFooter}>
                        <div className={styles.authorInfo}>
                          <FaUser size={16} />
                          <span>{post.author}</span>
                        </div>
                        <div className={styles.postStats}>
                          <span>
                            <FaEye size={14} />
                            {post.views}
                          </span>
                          <span>
                            <FaThumbsUp size={14} />
                            {post.likes}
                          </span>
                        </div>
                      </div>
                      <div className={styles.postActions}>
                        <button 
                          className={styles.readButton}
                          onClick={() => handleReadPost(post)}
                        >
                          Read Article <FaArrowRight size={16} />
                        </button>
                        <div className={styles.actionButtons}>
                          <button 
                            className={styles.iconButton} 
                            title="Save"
                            onClick={() => handleSavePost(post.id)}
                            style={{ color: savedPosts.includes(post.id) ? '#3b82f6' : 'inherit' }}
                          >
                            <FaBookmark size={18} fill={savedPosts.includes(post.id) ? '#3b82f6' : 'none'} />
                          </button>
                          <button 
                            className={styles.iconButton} 
                            title="Share"
                            onClick={() => handleSharePost(post)}
                          >
                            <FaShareAlt size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* All Posts - Only show if no search results */}
          {(!searchQuery || searchResults.length === 0) && (
            <section className={styles.postsSection}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>
                  <FaBookOpen className={styles.sectionIcon} />
                  Latest Articles
                  <span className={styles.postsCount}>{sortedPosts.length} articles</span>
                </h2>
                <div className={styles.sortDropdown}>
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    className={styles.sortSelect}
                  >
                    <option value="latest">Latest</option>
                    <option value="popular">Most Popular</option>
                    <option value="likes">Most Liked</option>
                  </select>
                  <FaChevronDown className={styles.dropdownIcon} />
                </div>
              </div>

              {sortedPosts.length === 0 ? (
                <div className={styles.noResults}>
                  <FaSearch size={48} />
                  <h3>No articles found</h3>
                  <p>Try adjusting your search or filter criteria</p>
                  <button 
                    className={styles.resetButton}
                    onClick={() => {
                      setActiveCategory('all');
                      setSearchQuery('');
                      setShowMorePosts(false);
                      setVisiblePosts(4);
                    }}
                  >
                    Reset Filters
                  </button>
              </div>
              ) : (
                <>
                  <div className={styles.postsGrid}>
                    {displayPosts.map(post => (
                      <article key={post.id} className={styles.postCard}>
                        <div className={styles.postImage}>
                          <img src={post.image} alt={post.title} />
                          <div className={styles.categoryBadge}>{post.category}</div>
                        </div>
                        <div className={styles.postContent}>
                          <div className={styles.postMeta}>
                            <span className={styles.postDate}>
                              <FaCalendarAlt size={12} />
                              {post.date}
                            </span>
                            <span className={styles.readTime}>
                              <FaClock size={12} />
                              {post.readTime}
                            </span>
                          </div>
                          <h3>{post.title}</h3>
                          <p>{post.excerpt}</p>
                          <div className={styles.tagsList}>
                            {post.tags.map(tag => (
                              <span key={tag} className={styles.tag}>
                                <FaTag size={12} />
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className={styles.postFooter}>
                            <div className={styles.authorInfo}>
                              <FaUser size={14} />
                              <span>{post.author}</span>
                            </div>
                            <div className={styles.postActions}>
                              <button 
                                className={styles.readMoreButton}
                                onClick={() => handleReadPost(post)}
                              >
                                Read <FaChevronRight size={16} />
                              </button>
                              <div className={styles.stats}>
                                <button 
                                  className={styles.iconButtonSmall}
                                  onClick={() => handleLikePost(post.id)}
                                  style={{ color: likedPosts.includes(post.id) ? '#ef4444' : 'inherit' }}
                                >
                                  <FaThumbsUp size={12} fill={likedPosts.includes(post.id) ? '#ef4444' : 'none'} />
                                  {post.likes}
                                </button>
                                <button 
                                  className={styles.iconButtonSmall}
                                  onClick={() => handleSavePost(post.id)}
                                  style={{ color: savedPosts.includes(post.id) ? '#3b82f6' : 'inherit' }}
                                >
                                  <FaBookmark size={12} fill={savedPosts.includes(post.id) ? '#3b82f6' : 'none'} />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>

                  {/* Load More */}
                  {sortedPosts.length > 0 && visiblePosts < sortedPosts.length && (
                    <div className={styles.loadMoreSection}>
                      <button className={styles.loadMoreButton} onClick={handleLoadMore}>
                        Load More Articles
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>
          )}

          {/* CTA Section */}
          <section className={styles.ctaSection}>
            <div className={styles.ctaCard}>
              <div className={styles.ctaContent}>
                <h2>Want to Contribute?</h2>
                <p>
                  We're always looking for talented writers to share their knowledge 
                  about web development. Join our community of authors.
                </p>
                <div className={styles.ctaButtons}>
                  <button 
                    className={styles.primaryButton}
                    onClick={() => handleCTAButton('write')}
                  >
                    Write for Us
                  </button>
                  <button 
                    className={styles.secondaryButton}
                    onClick={() => handleCTAButton('guidelines')}
                  >
                    View Guidelines
                  </button>
                </div>
              </div>
              <div className={styles.ctaImage}>
                <div className={styles.writingIcon}>
                  <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
                    <path d="M12 19L19 12L22 15L15 22L12 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M18 13L16.5 5.5L2 2L5.5 16.5L13 18L18 13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 2L9.5 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Reading Modal */}
      {isReading && selectedPost && (
        <div className={styles.readingModal}>
          <div className={styles.modalOverlay} onClick={handleCloseReading}></div>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <button 
                className={styles.closeButton}
                onClick={handleCloseReading}
              >
                <FaTimesCircle size={24} />
              </button>
              <div className={styles.modalActions}>
                <button 
                  className={styles.iconButton} 
                  title="Print"
                  onClick={handlePrintArticle}
                >
                  <FaPrint size={20} />
                </button>
                <button 
                  className={styles.iconButton} 
                  title="Copy Link"
                  onClick={handleCopyLink}
                >
                  <FaCopy size={20} />
                </button>
                <button 
                  className={styles.iconButton} 
                  title="Save"
                  onClick={() => handleSavePost(selectedPost.id)}
                  style={{ color: savedPosts.includes(selectedPost.id) ? '#3b82f6' : 'inherit' }}
                >
                  <FaBookmark size={20} fill={savedPosts.includes(selectedPost.id) ? '#3b82f6' : 'none'} />
                </button>
                <button 
                  className={styles.iconButton} 
                  title="Like"
                  onClick={() => handleLikePost(selectedPost.id)}
                  style={{ color: likedPosts.includes(selectedPost.id) ? '#ef4444' : 'inherit' }}
                >
                  <FaHeart size={20} fill={likedPosts.includes(selectedPost.id) ? '#ef4444' : 'none'} />
                </button>
              </div>
            </div>
            
            <div className={styles.articleContainer}>
              <div className={styles.articleHeader}>
                <div className={styles.articleMeta}>
                  <span className={styles.articleCategory}>{selectedPost.category}</span>
                  <span className={styles.articleDate}>
                    <FaCalendarAlt size={16} />
                    {selectedPost.date}
                  </span>
                  <span className={styles.articleReadTime}>
                    <FaClock size={16} />
                    {selectedPost.readTime}
                  </span>
                </div>
                <h1 className={styles.articleTitle}>{selectedPost.title}</h1>
                <div className={styles.authorInfo}>
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
                    alt={selectedPost.author}
                    className={styles.authorImage}
                  />
                  <div className={styles.authorDetails}>
                    <h3>{selectedPost.author}</h3>
                    <p>Lead Developer • 5 min read</p>
                  </div>
                </div>
              </div>
              
              <div className={styles.articleImage}>
                <img src={selectedPost.image} alt={selectedPost.title} />
              </div>
              
              <div className={styles.articleContent}>
                <div 
                  className={styles.content}
                  dangerouslySetInnerHTML={{ __html: selectedPost.fullContent }}
                />
              </div>
              
              <div className={styles.articleFooter}>
                <div className={styles.tagsSection}>
                  <h4>Tags:</h4>
                  <div className={styles.tags}>
                    {selectedPost.tags.map(tag => (
                      <span key={tag} className={styles.tag}>
                        <FaTag size={14} />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className={styles.shareSection}>
                  <h4>Share this article:</h4>
                  <div className={styles.shareButtons}>
                    <button 
                      className={styles.shareButton}
                      onClick={() => {
                        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(selectedPost.title)}&url=${encodeURIComponent(window.location.href)}`, '_blank');
                      }}
                    >
                      <FaShareAlt size={18} />
                      Twitter
                    </button>
                    <button 
                      className={styles.shareButton}
                      onClick={() => {
                        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`, '_blank');
                      }}
                    >
                      <FaShareAlt size={18} />
                      LinkedIn
                    </button>
                    <button 
                      className={styles.shareButton}
                      onClick={handleCopyLink}
                    >
                      <FaShareAlt size={18} />
                      Copy Link
                    </button>
                  </div>
                </div>
              </div>
              
              <div className={styles.navigation}>
                <button className={styles.navButton} onClick={handleCloseReading}>
                  ← Back to Articles
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;