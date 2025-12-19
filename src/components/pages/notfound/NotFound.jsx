import React, { useState, useEffect } from 'react';
import styles from './NotFound.module.css';

// Icons (replace with your actual icon library)
const Icons = {
  Home: () => <span>🏠</span>,
  Search: () => <span>🔍</span>,
  ArrowLeft: () => <span>←</span>,
  Refresh: () => <span>🔄</span>,
  Help: () => <span>❓</span>,
  Bug: () => <span>🐛</span>,
  Rocket: () => <span>🚀</span>,
  Compass: () => <span>🧭</span>,
  Fire: () => <span>🔥</span>,
  Star: () => <span>⭐</span>,
  Clock: () => <span>⏰</span>,
  Users: () => <span>👥</span>,
  ChevronDown: () => <span>⌄</span>,
  ExternalLink: () => <span>↗</span>,
  Astronaut: () => <span>👨‍🚀</span>,
  Planet: () => <span>🪐</span>,
};

const NotFound = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [debugExpanded, setDebugExpanded] = useState(false);
  const [currentPath, setCurrentPath] = useState('');
  const [clickedMessage, setClickedMessage] = useState(null);

  useEffect(() => {
    // Get current path
    setCurrentPath(window.location.pathname);
    
    // Generate random funny message
    const messages = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
    setClickedMessage(messages);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // In a real app, you might redirect to search results
      alert(`Searching for: ${searchQuery}`);
      // Or redirect to search page
      // window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  const toggleDebug = () => {
    setDebugExpanded(!debugExpanded);
  };

  const handleGoBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = '/';
    }
  };

  const handleReportIssue = () => {
    const subject = `404 Error Report: ${currentPath}`;
    const body = `I encountered a 404 error on the following page:\n\nURL: ${window.location.href}\n\nTimestamp: ${new Date().toISOString()}\n\nBrowser: ${navigator.userAgent}\n\nAdditional details:`;
    window.location.href = `mailto:support@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const funnyMessages = [
    "The page went on a coffee break ☕",
    "This page is in another castle 🏰",
    "404: Page not found. It's not you, it's us. 😅",
    "We looked everywhere... even under the couch! 🛋️",
    "This page has left the building 🏢",
    "Lost in the digital wilderness 🌲",
    "Page not found. Did you check the fridge? 🧐",
    "This page is on vacation 🏖️",
    "404: Digital black hole detected ⚫",
    "The page you're looking for is shy 👻",
    "Page not found. Maybe try turning it off and on again? 🔌",
    "This page has been abducted by aliens 👽",
    "404: Page went out for pizza 🍕",
    "The page is hiding... and it's winning 🏆",
    "Page not found. It's probably playing hide and seek 🤫",
  ];

  const quickLinks = [
    {
      title: 'Home',
      description: 'Return to the main page',
      icon: <Icons.Home />,
      url: '/',
    },
    {
      title: 'Popular Content',
      description: 'Check out trending articles',
      icon: <Icons.Fire />,
      url: '/popular',
    },
    {
      title: 'Help Center',
      description: 'Get help and support',
      icon: <Icons.Help />,
      url: '/help',
    },
    {
      title: 'Contact Us',
      description: 'Reach out to our team',
      icon: <Icons.Users />,
      url: '/contact',
    },
  ];

  const stats = [
    { number: '404', label: 'Pages Found (Just kidding!)' },
    { number: '99.9%', label: 'Uptime' },
    { number: '< 1s', label: 'Average Load Time' },
    { number: '∞', label: 'Possibilities' },
  ];

  return (
    <div className={styles.notFoundPage}>
      {/* Animated Background */}
      <div className={styles.animatedBackground}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={styles.floatingElement} />
        ))}
      </div>

      {/* Astronaut Illustrations */}
      <div className={styles.astronaut}>
        <Icons.Astronaut />
      </div>
      <div className={styles.astronaut}>
        <Icons.Planet />
      </div>

      <div className={styles.container}>
        {/* Error Code Display */}
        <div className={`${styles.errorDisplay} ${styles.fadeIn}`}>
          <h1 className={styles.errorCode}>
            <span>4</span>
            <span>0</span>
            <span>4</span>
          </h1>
        </div>

        {/* Main Message */}
        <div className={`${styles.messageSection} ${styles.fadeIn} ${styles['delay-1']}`}>
          <h2 className={styles.title}>Page Not Found</h2>
          <p className={styles.subtitle}>
            {clickedMessage || "The page you're looking for seems to have drifted off into digital space. Let's help you find your way back!"}
          </p>
        </div>

        {/* Search Bar */}
        <div className={`${styles.searchSection} ${styles.slideUp} ${styles['delay-1']}`}>
          <form onSubmit={handleSearch} className={styles.searchContainer}>
            <input
              type="text"
              className={styles.searchInput}
              placeholder="What are you looking for?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className={styles.searchButton}>
              <Icons.Search />
              Search
            </button>
          </form>
        </div>

        {/* Quick Links */}
        <div className={`${styles.quickLinksSection} ${styles.slideUp} ${styles['delay-2']}`}>
          <h3 className={styles.sectionTitle}>
            <Icons.Compass />
            Quick Navigation
          </h3>
          <div className={styles.linksGrid}>
            {quickLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                className={styles.linkCard}
                onClick={(e) => {
                  if (link.url === '/popular') {
                    e.preventDefault();
                    alert('Popular content would load here!');
                  }
                }}
              >
                <div className={styles.linkIcon}>{link.icon}</div>
                <div className={styles.linkContent}>
                  <h4 className={styles.linkTitle}>{link.title}</h4>
                  <p className={styles.linkDescription}>{link.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className={`${styles.actionButtons} ${styles.slideUp} ${styles['delay-2']}`}>
          <button onClick={handleGoBack} className={styles.primaryButton}>
            <Icons.ArrowLeft />
            Go Back
          </button>
          <a href="/" className={styles.secondaryButton}>
            <Icons.Home />
            Go Home
          </a>
          <button onClick={handleReportIssue} className={styles.secondaryButton}>
            <Icons.Bug />
            Report Issue
          </button>
        </div>

        {/* Stats Section */}
        <div className={`${styles.statsSection} ${styles.fadeIn} ${styles['delay-3']}`}>
          <h3 className={styles.statsTitle}>Site Statistics</h3>
          <div className={styles.statsGrid}>
            {stats.map((stat, index) => (
              <div key={index} className={styles.statItem}>
                <h4 className={styles.statNumber}>{stat.number}</h4>
                <p className={styles.statLabel}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Debug Info */}
        <div className={`${styles.debugInfo} ${debugExpanded ? styles.expanded : ''} ${styles.fadeIn}`}>
          <div className={styles.debugHeader} onClick={toggleDebug}>
            <h3>
              <Icons.Bug />
              Technical Details
            </h3>
            <span className={styles.debugIcon}>
              <Icons.ChevronDown />
            </span>
          </div>
          <div className={styles.debugContent}>
            <div className={styles.debugItem}>
              <strong>URL:</strong> {window.location.href}
            </div>
            <div className={styles.debugItem}>
              <strong>Path:</strong> {currentPath}
            </div>
            <div className={styles.debugItem}>
              <strong>Timestamp:</strong> {new Date().toISOString()}
            </div>
            <div className={styles.debugItem}>
              <strong>Browser:</strong> {navigator.userAgent.substring(0, 50)}...
            </div>
            <div className={styles.debugItem}>
              <strong>Status:</strong> 404 - Not Found
            </div>
          </div>
        </div>

        {/* Funny Messages */}
        <div className={`${styles.funnyMessages} ${styles.fadeIn}`}>
          {funnyMessages.slice(0, 5).map((message, index) => (
            <button
              key={index}
              className={styles.funnyMessage}
              onClick={() => setClickedMessage(message)}
            >
              {message}
            </button>
          ))}
        </div>

        {/* Footer */}
        <footer className={styles.footer}>
          <div className={styles.footerLinks}>
            <a href="/privacy" className={styles.footerLink}>Privacy Policy</a>
            <span className={styles.separator}>•</span>
            <a href="/terms" className={styles.footerLink}>Terms of Service</a>
            <span className={styles.separator}>•</span>
            <a href="/contact" className={styles.footerLink}>Contact</a>
          </div>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Your Company. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default NotFound;