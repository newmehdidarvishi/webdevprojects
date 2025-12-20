import React from 'react';
import { Link } from 'react-router-dom';
import styles from './SiteMap.module.css';

function Sitemap() {
  const siteStructure = {
    "Main Pages": [
      { name: "Home", path: "/", description: "Welcome to our store" },
      { name: "About Us", path: "/about", description: "Learn about our company" },
      { name: "Contact", path: "/contact", description: "Get in touch with us" },
    ],
    "Shopping": [
      { name: "Shop All", path: "/shop", description: "Browse all products" },
      { name: "New Arrivals", path: "/shop/new", description: "Latest products" },
      { name: "Best Sellers", path: "/shop/bestsellers", description: "Popular items" },
      { name: "On Sale", path: "/shop/sale", description: "Discounted products" },
      { name: "Product Categories", path: "/categories", description: "Shop by category" },
    ],
    "Categories": [
      { name: "Electronics", path: "/category/electronics", description: "Phones, laptops, gadgets" },
      { name: "Clothing", path: "/category/clothing", description: "Men, women, kids fashion" },
      { name: "Home & Garden", path: "/category/home-garden", description: "Furniture, decor, tools" },
      { name: "Sports", path: "/category/sports", description: "Equipment, apparel, accessories" },
      { name: "Books", path: "/category/books", description: "Fiction, non-fiction, educational" },
      { name: "Beauty", path: "/category/beauty", description: "Skincare, makeup, haircare" },
    ],
    "User Account": [
      { name: "Login", path: "/login", description: "Sign in to your account" },
      { name: "Register", path: "/register", description: "Create new account" },
      { name: "My Profile", path: "/profile", description: "Manage your account" },
      { name: "Order History", path: "/orders", description: "View past orders" },
      { name: "Wishlist", path: "/wishlist", description: "Saved items" },
      { name: "Address Book", path: "/addresses", description: "Manage addresses" },
    ],
    "Help & Support": [
      { name: "FAQ", path: "/faq", description: "Frequently asked questions" },
      { name: "Shipping Info", path: "/shipping", description: "Delivery options and times" },
      { name: "Returns & Refunds", path: "/returns", description: "Return policy and process" },
      { name: "Size Guide", path: "/size-guide", description: "Product sizing information" },
      { name: "Track Order", path: "/track-order", description: "Check order status" },
      { name: "Customer Service", path: "/customer-service", description: "Get help and support" },
    ],
    "Legal": [
      { name: "Terms of Service", path: "/terms", description: "Website terms and conditions" },
      { name: "Privacy Policy", path: "/privacy", description: "Data protection and privacy" },
      { name: "Cookie Policy", path: "/cookies", description: "Cookie usage information" },
      { name: "Return Policy", path: "/return-policy", description: "Returns and exchanges" },
      { name: "Shipping Policy", path: "/shipping-policy", description: "Shipping terms" },
    ],
    "Company": [
      { name: "Our Story", path: "/about", description: "Company history and mission" },
      { name: "Careers", path: "/careers", description: "Job opportunities" },
      { name: "Press", path: "/press", description: "News and media" },
      { name: "Affiliate Program", path: "/affiliate", description: "Partnership opportunities" },
      { name: "Wholesale", path: "/wholesale", description: "Bulk purchasing" },
    ]
  };

  return (
    <div className={styles.sitemapPage}>
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.headerContent}>
            <h1 className={styles.title}>Site Map</h1>
            <p className={styles.subtitle}>
              Explore all pages and sections of our website in one place
            </p>
            <div className={styles.searchBox}>
              <input 
                type="text" 
                placeholder="Search for a page..."
                className={styles.searchInput}
              />
              <button className={styles.searchButton}>Search</button>
            </div>
          </div>
        </header>

        {/* Quick Stats */}
        <div className={styles.quickStats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>{Object.values(siteStructure).flat().length}</span>
            <span className={styles.statLabel}>Total Pages</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>{Object.keys(siteStructure).length}</span>
            <span className={styles.statLabel}>Categories</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>24/7</span>
            <span className={styles.statLabel}>Available</span>
          </div>
        </div>

        {/* Main Sitemap Content */}
        <div className={styles.sitemapContent}>
          {Object.entries(siteStructure).map(([category, pages]) => (
            <section key={category} className={styles.categorySection}>
              <div className={styles.categoryHeader}>
                <h2 className={styles.categoryTitle}>{category}</h2>
                <span className={styles.pageCount}>{pages.length} pages</span>
              </div>
              
              <div className={styles.pagesGrid}>
                {pages.map((page, index) => (
                  <Link 
                    key={index} 
                    to={page.path} 
                    className={styles.pageCard}
                  >
                    <div className={styles.pageIcon}>
                      {getPageIcon(page.name)}
                    </div>
                    <div className={styles.pageInfo}>
                      <h3 className={styles.pageName}>{page.name}</h3>
                      <p className={styles.pageDescription}>{page.description}</p>
                    </div>
                    <div className={styles.pageArrow}>→</div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* SEO Information */}
        <div className={styles.seoSection}>
          <div className={styles.seoContent}>
            <h3 className={styles.seoTitle}>Search Engine Optimization</h3>
            <p className={styles.seoText}>
              This sitemap helps search engines better understand the structure of our website 
              and index all important pages. Our website is regularly updated to ensure all 
              links are current and relevant.
            </p>
            <div className={styles.seoFeatures}>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>🔍</span>
                <span>SEO Optimized</span>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>⚡</span>
                <span>Fast Loading</span>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>📱</span>
                <span>Mobile Friendly</span>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>🔒</span>
                <span>Secure Browsing</span>
              </div>
            </div>
          </div>
        </div>

        {/* Last Updated */}
        <div className={styles.lastUpdated}>
          <p>Last updated: {new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</p>
        </div>
      </div>
    </div>
  );
}

// Helper function to get icons for different page types
function getPageIcon(pageName) {
  const icons = {
    'Home': '🏠',
    'About Us': '🏢',
    'Contact': '📞',
    'Shop': '🛍️',
    'Categories': '📂',
    'Electronics': '📱',
    'Clothing': '👕',
    'Home & Garden': '🏡',
    'Sports': '⚽',
    'Books': '📚',
    'Beauty': '💄',
    'Login': '🔐',
    'Register': '📝',
    'Profile': '👤',
    'Orders': '📦',
    'Wishlist': '❤️',
    'FAQ': '❓',
    'Shipping': '🚚',
    'Returns': '🔄',
    'Size Guide': '📏',
    'Track Order': '📍',
    'Customer Service': '💬',
    'Terms': '📄',
    'Privacy': '🔒',
    'Cookies': '🍪',
    'Careers': '💼',
    'Press': '📰',
    'Affiliate': '🤝',
    'Wholesale': '📦'
  };

  return icons[pageName] || '📄';
}


export default Sitemap;
